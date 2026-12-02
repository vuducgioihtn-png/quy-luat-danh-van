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
  B101_PRACTICE_WORDS,
  B102_EXCEPTIONS,
  B102_GU_BRANCHES,
  B102_MINDMAP,
  B102_PRACTICE_WORDS,
  B103_MINDMAP,
  B103_PRACTICE_WORDS,
  B104_MINDMAP,
  B104_PRACTICE_WORDS,
  B105_CONSONANT_N_BRANCHES,
  B105_MINDMAP,
  B105_PRACTICE_WORDS,
  B106_MINDMAP,
  B106_PRACTICE_WORDS,
  B107_MINDMAP,
  B107_PRACTICE_WORDS,
  B108_INTRO_TRIPLETS,
  ConsonantBranch342,
  MindmapNode342,
  P342_362_RAPID_QUIZ,
  PracticeWord342,
} from '../data/pages342To362Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages342To362ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages363To383?: () => void;
}

type Chapter342Id =
  | 'p342'
  | 'p343_345'
  | 'p346_348'
  | 'p349_351'
  | 'p352_354'
  | 'p355_357'
  | 'p358_360'
  | 'p361_362';

const CHAPTERS_342_362: {
  id: Chapter342Id;
  pages: string;
  shortTitle: string;
  subtitle: string;
  partLabel: string;
}[] = [
  {
    id: 'p342',
    pages: 'Trang 342',
    shortTitle: 'TH Bài 101 · [u]+1 PA+[e]',
    subtitle: '40 từ 2 âm tiết nhấn âm 2 (/juː/ vs /uː/)',
    partLabel: 'Phần VII · Tiếp theo',
  },
  {
    id: 'p343_345',
    pages: 'Trang 343 – 345',
    shortTitle: 'Bài 102 · luggage – language',
    subtitle: 'Đuôi [ge]/[age] (/ɪdʒ/ vs /ɑːʒ/) & cụm [gu] (/ɡw/ vs /ɡ/)',
    partLabel: 'Phần VII · Bài 102',
  },
  {
    id: 'p346_348',
    pages: 'Trang 346 – 348',
    shortTitle: 'Bài 103 · execute – attitude',
    subtitle: 'Đuôi [ute, ude] cách 1 âm & [u] không nhấn thêm huyền',
    partLabel: 'Phần VII · Bài 103',
  },
  {
    id: 'p349_351',
    pages: 'Trang 349 – 351',
    shortTitle: 'Bài 104 · solution – production',
    subtitle: 'Dấu hiệu [io] nhấn ngay trước & 3 bảng thực hành (64 từ)',
    partLabel: 'Phần VII · Bài 104',
  },
  {
    id: 'p352_354',
    pages: 'Trang 352 – 354',
    shortTitle: 'Bài 105 · Columbus – ranunculus',
    subtitle: 'Đếm phụ âm trước [us] & Sơ đồ 3 nhánh phụ âm [n]',
    partLabel: 'Phần VII · Bài 105',
  },
  {
    id: 'p355_357',
    pages: 'Trang 355 – 357',
    shortTitle: 'Bài 106 · redundant – lubricant',
    subtitle: 'Đếm phụ âm trước [ant] & 3 bảng ôn tập (64 từ)',
    partLabel: 'Phần VII · Bài 106',
  },
  {
    id: 'p358_360',
    pages: 'Trang 358 – 360',
    shortTitle: 'Bài 107 · unafraid – unconscious',
    subtitle: 'Tiền tố [un] ngang [ân] vs huyền [ần] & Chốt Phần VII',
    partLabel: 'Phần VII · Bài 107',
  },
  {
    id: 'p361_362',
    pages: 'Trang 361 – 362',
    shortTitle: 'Phần VIII · Bài 108 [ar] & Quiz',
    subtitle: 'Mở khóa [ar] (parking – paring – packing) & Kiểm tra 8 câu',
    partLabel: 'Mở Khóa Phần VIII',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

function ContrastPairBox342({
  left,
  right,
  accent,
  onDecodeWord,
}: {
  left: {
    word: string;
    ipa: string;
    stepLabel: string;
    soundLabel: string;
    rule: string;
    tone: 'indigo' | 'emerald' | 'amber' | 'rose';
  };
  right: {
    word: string;
    ipa: string;
    stepLabel: string;
    soundLabel: string;
    rule: string;
    tone: 'indigo' | 'emerald' | 'amber' | 'rose';
  };
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const toneMap = {
    indigo: {
      card: 'border-indigo-200 bg-indigo-50/40',
      sound: 'text-indigo-700',
      btn: 'bg-indigo-700 hover:bg-indigo-800 text-white',
    },
    emerald: {
      card: 'border-emerald-200 bg-emerald-50/40',
      sound: 'text-emerald-700',
      btn: 'bg-emerald-700 hover:bg-emerald-800 text-white',
    },
    amber: {
      card: 'border-amber-200 bg-amber-50/50',
      sound: 'text-amber-800',
      btn: 'bg-amber-700 hover:bg-amber-800 text-white',
    },
    rose: {
      card: 'border-rose-200 bg-rose-50/40',
      sound: 'text-rose-700',
      btn: 'bg-rose-700 hover:bg-rose-800 text-white',
    },
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[left, right].map((item) => {
        const s = toneMap[item.tone];
        return (
          <div key={item.word} className={`rounded-2xl border p-5 ${s.card}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">{item.stepLabel}</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                  <span className="font-display text-2xl font-extrabold text-slate-900">
                    {item.word}
                  </span>
                  <span className="font-mono text-base font-bold text-slate-700">{item.ipa}</span>
                </div>
              </div>
              <span className={`font-mono text-base font-extrabold whitespace-nowrap ${s.sound}`}>
                {item.soundLabel}
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{item.rule}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => speakEnglish(item.word, { accent })}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${s.btn}`}
              >
                <Volume2 className="h-3.5 w-3.5" />
                Nghe chuẩn
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(item.word, { accent, slow: true })}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                Nghe chậm
              </button>
              <button
                type="button"
                onClick={() => onDecodeWord(item.word)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap"
              >
                <Wand2 className="h-3.5 w-3.5" />
                Giải mã
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MindmapPanel342({
  centerWord,
  centerIpa,
  nodes,
  accent,
}: {
  centerWord: string;
  centerIpa: string;
  nodes: MindmapNode342[];
  accent: Accent;
}) {
  const colorMap: Record<MindmapNode342['color'], string> = {
    rose: 'border-rose-200 bg-rose-50/50 text-rose-800',
    amber: 'border-amber-200 bg-amber-50/50 text-amber-900',
    emerald: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
    indigo: 'border-indigo-200 bg-indigo-50/50 text-indigo-900',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <GitBranch className="h-4 w-4 text-blue-700" />
          <div>
            <p className="text-xs font-semibold text-blue-700">Sơ đồ tư duy 4 bước đánh vần</p>
            <h3 className="font-display text-lg font-bold text-slate-900">
              {centerWord}{' '}
              <span className="font-mono text-base font-semibold text-slate-500">{centerIpa}</span>
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={() => speakEnglish(centerWord.toLowerCase(), { accent })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
        >
          <Volume2 className="h-3.5 w-3.5" />
          Nghe từ mẫu
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node) => (
          <div key={node.step} className={`rounded-xl border p-4 ${colorMap[node.color]}`}>
            <p className="text-xs font-bold opacity-80">{node.step}</p>
            <p className="mt-1 font-display text-sm font-extrabold text-slate-900">{node.label}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{node.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BranchExplorer342({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: ConsonantBranch342[];
  accent: Accent;
}) {
  const [activeId, setActiveId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === activeId) ?? branches[0];

  const toneActive: Record<ConsonantBranch342['tone'], string> = {
    rose: 'bg-rose-700 text-white border-rose-700',
    amber: 'bg-amber-700 text-white border-amber-700',
    emerald: 'bg-emerald-700 text-white border-emerald-700',
    indigo: 'bg-indigo-700 text-white border-indigo-700',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="mb-4">
        <p className="text-xs font-semibold text-blue-700">Sơ đồ phân nhánh tương tác</p>
        <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {branches.map((branch, idx) => {
          const isActive = branch.id === current.id;
          return (
            <button
              key={branch.id}
              type="button"
              onClick={() => setActiveId(branch.id)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                isActive
                  ? toneActive[branch.tone]
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Nhánh {idx + 1}: {branch.phoneme}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-bold text-slate-900">
            Đọc thành <span className="font-mono text-base text-blue-700">{current.phoneme}</span>{' '}
            khi: {current.rule}
          </p>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{current.tip}</p>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {current.examples.map((ex) => (
            <button
              key={ex.word}
              type="button"
              onClick={() => speakEnglish(ex.word, { accent })}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left transition-colors hover:border-blue-300"
            >
              <div>
                <p className="font-display text-sm font-bold text-slate-900">{ex.word}</p>
                <p className="font-mono text-xs text-slate-600">{ex.ipa}</p>
                <p className="mt-0.5 text-[11px] font-medium text-blue-700">{ex.highlight}</p>
              </div>
              <Volume2 className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function InteractiveWordPracticeGrid342({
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
  words: PracticeWord342[];
  accent: Accent;
  drillChoices: string[];
  drillPrompt: string;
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

  const drillEligible = filtered.filter((w) => drillChoices.includes(w.sound));
  const answeredCount = drillEligible.filter((w) => answers[w.word]).length;
  const correctCount = drillEligible.filter((w) => answers[w.word] === w.sound).length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Bảng từ thực hành theo sách · {words.length} từ có âm thanh UK/US
          </p>
          <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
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
            {hideIpa ? 'Hiện phiên âm' : 'Che phiên âm'}
          </button>

          <button
            type="button"
            onClick={() => {
              setDrillMode((prev) => !prev);
              setAnswers({});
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
        </div>
      </div>

      {/* Filters */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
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

          {uniqueSounds.length > 1 && (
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
                <RotateCcw className="h-3.5 w-3.5" />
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
          const canDrill = drillMode && drillChoices.includes(item.sound);
          const isCorrect = picked === item.sound;

          return (
            <div
              key={`${item.table}-${item.word}`}
              className={`rounded-xl border p-3.5 transition-colors ${
                item.highlightNote
                  ? 'border-amber-300 bg-amber-50/40'
                  : canDrill && picked
                  ? isCorrect
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-rose-300 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50/40 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-base font-bold text-slate-900">
                      {item.word}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">B{item.table}</span>
                  </div>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-blue-700">
                    {hideIpa && !picked ? '••• (nhấn loa để nghe)' : item.ipa}
                  </p>
                </div>

                <div className="flex items-center gap-1">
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
                <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{item.stressHint}</p>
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

export default function Pages342To362View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages363To383,
}: Pages342To362ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter342Id>('p342');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_342_362.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_342_362[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P342_362_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const goChapter = (id: Chapter342Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 2x4 Chapter Strip */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CHAPTERS_342_362.map((ch, idx) => {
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
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span className={active ? 'text-blue-300' : 'text-blue-700'}>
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
              <p className="mt-1.5 font-display text-sm font-bold leading-snug">{ch.shortTitle}</p>
              <p
                className={`mt-1 line-clamp-2 text-[11px] leading-relaxed ${
                  active ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {ch.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Chapter Top Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold text-slate-500">
            {currentChapter.partLabel} · {currentChapter.pages}
          </p>
          <h2 className="mt-0.5 font-display text-xl font-extrabold text-slate-900">
            {currentChapter.shortTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{currentChapter.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex items-center gap-2 self-start rounded-xl border px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap sm:self-center ${
            isDone
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          {isDone ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Circle className="h-4 w-4" />}
          {isDone ? 'Đã nắm vững chặng này' : 'Đánh dấu đã nắm vững'}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1 · TRANG 342 · THỰC HÀNH BÀI 101                           */}
      {/* ================================================================= */}
      {activeChapter === 'p342' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold text-blue-700">
              Ôn nhanh công thức Bài 101 trước khi đọc 40 từ Trang 342
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
              Từ 2 âm tiết tận cùng [u] + 1 phụ âm + [e] → Luôn nhấn âm tiết 2!
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4">
                <p className="font-mono text-sm font-extrabold text-indigo-800">
                  Nhóm 1: [u] đọc /juː/ (phần lớn phụ âm)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  Khi đứng sau [b, c, d, f, m, n, p, s, t, th, z] → thêm âm đệm /j/ đọc rõ{' '}
                  <strong className="font-mono">/juː/</strong>: abuse, accuse, compute, confuse,
                  dispute, immune, permute...
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
                <p className="font-mono text-sm font-extrabold text-emerald-800">
                  Nhóm 2: [u] đọc /uː/ (sau [r, l, tr, ch, j])
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  Chỉ cần thấy 5 phụ âm đặc biệt <strong className="font-mono">[r, l, tr, ch, j]</strong>{' '}
                  đứng ngay trước [u] → bỏ /j/, đọc thẳng <strong className="font-mono">/uː/</strong>:
                  allude, conclude, delude, exclude, extrude, intrude, jejune, obtrude.
                </p>
              </div>
            </div>
          </div>

          <InteractiveWordPracticeGrid342
            title="Thực hành Bài 101 · 40 từ [u] + 1 phụ âm + [e] (Trang 342)"
            subtitle="Bấm Luyện phản xạ để tự phân loại nhanh /juː/ vs /uː/ theo 5 phụ âm [r, l, tr, ch, j]."
            words={B101_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/juː/', '/uː/']}
            drillPrompt="Chọn âm [u]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 343–345 · BÀI 102 (luggage – language)            */}
      {/* ================================================================= */}
      {activeChapter === 'p343_345' && (
        <div className="space-y-6">
          <ContrastPairBox342
            left={{
              word: 'luggage',
              ipa: '/ˈlʌ.ɡɪdʒ/',
              stepLabel: 'Mẫu 1 · [u] + 2 phụ âm + [age]',
              soundLabel: '[u] → /ʌ/ · [age] → /ɪdʒ/',
              rule: 'Từ 2 âm tiết tận cùng [ge] → trọng âm rơi vào âm 1 [lu]. Vì [u] + 2 PA [gg] nên đọc /ʌ/, đuôi [age] không nhấn đọc /ɪdʒ/ (thêm huyền).',
              tone: 'amber',
            }}
            right={{
              word: 'language',
              ipa: '/ˈlæŋ.ɡwɪdʒ/',
              stepLabel: 'Mẫu 2 · [n]+[g] → /ŋ/ & [gu] → /ɡw/',
              soundLabel: '[gu] → /ɡw/ · [age] → /ɪdʒ/',
              rule: 'Trọng âm rơi vào âm 1 [lan] (/æ/). [n] đứng trước [g] biến thành /ŋ/; [gu] + nguyên âm ở âm không nhấn đọc /ɡw/ → /ˈlæŋ.ɡwɪdʒ/.',
              tone: 'indigo',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* 3-rule breakdown */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-rose-700">Quy luật 1 · Trọng âm [ge]</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                2 âm tiết có [ge] cuối → Nhấn âm 1
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Áp dụng cho hàng loạt từ đuôi <strong className="font-mono">[age]</strong>: baggage,
                damage, image, village, package, message...
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-emerald-700">Quy luật 2 · Đuôi [age]</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                [age] không nhấn → /ɪdʒ/ (huyền)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Không đọc là /eɪdʒ/! Luôn hạ giọng thêm dấu huyền thành{' '}
                <strong className="font-mono">/ɪdʒ/</strong>. Riêng từ gốc Pháp (
                <strong>massage, garage</strong>) đọc <strong className="font-mono">/ɑːʒ/</strong>.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-indigo-700">Quy luật 3 · Cụm [gu]</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                Không nhấn → /ɡw/ · Nhấn → /ɡ/
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Nhìn xem [gu]+NA có mang trọng âm không: không nhấn đọc /ɡw/ (language), nhấn trọng
                âm đọc /ɡ/ (guess, guide, guitar).
              </p>
            </div>
          </div>

          <BranchExplorer342
            title="Phân biệt 2 cách đọc của cụm [gu] + nguyên âm (Trang 344)"
            subtitle="Bấm từng nhánh để so sánh sự khác biệt giữa [gu] không nhấn và [gu] nhấn trọng âm."
            branches={B102_GU_BRANCHES}
            accent={accent}
          />

          <MindmapPanel342
            centerWord="LANGUAGE"
            centerIpa="/ˈlæŋ.ɡwɪdʒ/"
            nodes={B102_MINDMAP}
            accent={accent}
          />

          {/* 4 Exceptions on page 344 */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
            <p className="text-xs font-bold text-amber-800">4 từ ngoại lệ nhấn âm 2 (Trang 344)</p>
            <p className="mt-1 text-xs text-slate-700">
              Khi [age] mang trọng âm (thường có tiền tố [en-], [a-]), [age] đọc đủ{' '}
              <strong className="font-mono">/eɪdʒ/</strong> thay vì /ɪdʒ/:
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {B102_EXCEPTIONS.map((ex) => (
                <button
                  key={ex.word}
                  type="button"
                  onClick={() => speakEnglish(ex.word, { accent })}
                  className="flex items-start justify-between gap-2 rounded-xl border border-amber-200 bg-white p-3 text-left hover:border-amber-400"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">{ex.word}</p>
                    <p className="font-mono text-xs font-bold text-amber-800">{ex.ipa}</p>
                    <p className="mt-1 text-[11px] text-slate-600">{ex.note}</p>
                  </div>
                  <Volume2 className="h-4 w-4 shrink-0 text-amber-700" />
                </button>
              ))}
            </div>
          </div>

          <InteractiveWordPracticeGrid342
            title="Thực hành Bài 102 · 40 từ đuôi [age] (Trang 345)"
            subtitle="Chú ý 2 từ gốc tiếng Pháp đọc /ɑːʒ/ (massage, garage) được làm nổi bật màu hổ phách."
            words={B102_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ɪdʒ/', '/ɑːʒ/']}
            drillPrompt="Chọn đuôi [age]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 346–348 · BÀI 103 (execute – attitude)            */}
      {/* ================================================================= */}
      {activeChapter === 'p346_348' && (
        <div className="space-y-6">
          <ContrastPairBox342
            left={{
              word: 'execute',
              ipa: '/ˈek.sɪ.kjuːt/',
              stepLabel: 'Mẫu 1 · Đuôi [ute] kéo trọng âm cách 1 âm',
              soundLabel: '[e] → /e/ · [ute] → /juːt/',
              rule: 'Cách [ute] 1 âm rơi vào [e] đầu tiên (/e/). [x] → /ks/, âm giữa [e] không nhấn → /ɪ/, đuôi [ute] đọc /juːt/ thêm dấu huyền.',
              tone: 'indigo',
            }}
            right={{
              word: 'attitude',
              ipa: '/ˈæ.tɪ.tjuːd/',
              stepLabel: 'Mẫu 2 · Đuôi [ude] kéo trọng âm cách 1 âm',
              soundLabel: '[a] → /æ/ · [ude] → /juːd/',
              rule: 'Cách [ude] 1 âm rơi vào [a] (/æ/). Âm giữa [ti] không nhấn → /tɪ/, đuôi [ude] thuộc TH(3) đọc /tjuːd/ thêm dấu huyền.',
              tone: 'emerald',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Key rule box: unstressed [u] in [ute]/[ude] */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold text-blue-700">
              Bí quyết Trang 347 · Nhận dạng [u] không nhấn trong [ute, ude]
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
              Giống hệt 3 trường hợp của [u] nhấn trọng âm — chỉ cần THÊM DẤU HUYỀN!
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
                <p className="font-mono text-xs font-bold text-amber-800">Trường hợp (1) → /ʌ/</p>
                <p className="mt-1 text-xs text-slate-700">
                  [u] + 2 phụ âm trở lên (thường nằm ở âm đầu như{' '}
                  <strong>substitute, multitude, pulchritude</strong>).
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
                <p className="font-mono text-xs font-bold text-emerald-800">
                  Trường hợp (2) → /uː/ (huyền)
                </p>
                <p className="mt-1 text-xs text-slate-700">
                  [u] sau <strong>[r, l, tr, ch, j]</strong>: absolute, dissolute, resolute,
                  interlude, involute, parachute, irresolute.
                </p>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4">
                <p className="font-mono text-xs font-bold text-indigo-800">
                  Trường hợp (3) → /juː/ (huyền)
                </p>
                <p className="mt-1 text-xs text-slate-700">
                  Tất cả các trường hợp còn lại: execute, attitude, altitude, gratitude, institute,
                  magnitude, solicitude...
                </p>
              </div>
            </div>
          </div>

          <MindmapPanel342
            centerWord="EXECUTE"
            centerIpa="/ˈek.sɪ.kjuːt/"
            nodes={B103_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid342
            title="Thực hành Bài 103 · 38 từ đuôi [ute, ude] (Trang 348)"
            subtitle="Thử che phiên âm và kiểm tra phản xạ: đặt trọng âm cách [ute/ude] 1 âm, rồi chọn /uː/ hay /juː/."
            words={B103_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/uː/', '/juː/']}
            drillPrompt="Chọn âm đuôi [ute/ude]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 349–351 · BÀI 104 (solution – production)         */}
      {/* ================================================================= */}
      {activeChapter === 'p349_351' && (
        <div className="space-y-6">
          <ContrastPairBox342
            left={{
              word: 'solution',
              ipa: '/səˈluː.ʃən/',
              stepLabel: 'Mẫu 1 · Trước [io] + sau [l] → /uː/',
              soundLabel: '[lu] → /ˈluː/',
              rule: 'Từ có [io] → trọng âm ở ngay trước nó là [lu]. Vì [u] đứng sau phụ âm [l] (TH 2) nên đọc /uː/, [tion] đọc /ʃən/.',
              tone: 'emerald',
            }}
            right={{
              word: 'production',
              ipa: '/prəˈdʌk.ʃən/',
              stepLabel: 'Mẫu 2 · Trước [io] + 2 phụ âm → /ʌ/',
              soundLabel: '[duc] → /ˈdʌk/',
              rule: 'Từ có [io] → trọng âm ở ngay trước nó là [duc]. Vì [u] + 2 PA [ct] (TH 1) nên đọc /ʌ/, [pro] không nhấn → /prə/.',
              tone: 'amber',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <MindmapPanel342
            centerWord="PRODUCTION"
            centerIpa="/prəˈdʌk.ʃən/"
            nodes={B104_MINDMAP}
            accent={accent}
          />

          {/* Quick highlight of deluxe trap in Table 3 */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
            <p className="text-xs font-bold text-amber-900">
              Điểm sáng dễ nhớ ở Bảng ③ (Trang 351): Tại sao "deluxe" đọc /dɪˈlʌks/?
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              Nhìn mặt chữ tưởng [u] chỉ có 1 phụ âm [x] trước [e], nhưng thực chất chữ{' '}
              <strong className="font-mono">[x] = /ks/</strong> gồm <strong>2 phụ âm</strong>! Vì
              vậy [u] + 2 PA rơi vào TH(1) → đọc <strong className="font-mono">/ʌ/</strong> thay vì
              /uː/.
            </p>
          </div>

          <InteractiveWordPracticeGrid342
            title="Thực hành Bài 104 · 64 từ qua 3 bảng (Trang 350 – 351)"
            subtitle="Bảng ① & ② luyện từ có [io/iu]; Bảng ③ ôn tập 24 từ [u]+1 PA+[e] nhấn âm 2. Chọn đúng /ʌ/, /uː/ hay /juː/!"
            words={B104_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ʌ/', '/uː/', '/juː/']}
            drillPrompt="Chọn âm [u]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 352–354 · BÀI 105 (Columbus – ranunculus)         */}
      {/* ================================================================= */}
      {activeChapter === 'p352_354' && (
        <div className="space-y-6">
          <ContrastPairBox342
            left={{
              word: 'Columbus',
              ipa: '/kəˈlʌm.bəs/',
              stepLabel: 'Mẫu 1 · Trước [us] có 2 phụ âm [mb]',
              soundLabel: 'Nhấn ngay trước [us]',
              rule: 'Đếm phụ âm ngay trước [us]: có 2 PA [mb] → trọng âm rơi ngay trước [us] ở [lum]. Vì [u]+2 PA nên đọc /ʌ/.',
              tone: 'rose',
            }}
            right={{
              word: 'ranunculus',
              ipa: '/rəˈnʌŋ.kjʊ.ləs/',
              stepLabel: 'Mẫu 2 · Trước [us] có 1 phụ âm [l]',
              soundLabel: 'Cách [us] 1 âm · [n]→/ŋ/',
              rule: 'Trước [us] chỉ có 1 PA [l] → trọng âm cách [us] 1 âm tại [nun]. Vì [c] sau [n] đọc /k/ nên [n] biến thành /ŋ/!',
              tone: 'indigo',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Rule comparison for [us] */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-indigo-200 bg-white p-5">
              <p className="text-xs font-bold text-indigo-700">Trường hợp 1 · Trước [us] có 1 phụ âm</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                Trọng âm (') CÁCH [us] 1 âm tiết
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Ví dụ: a<strong>ba</strong>cus → <strong>ˈæ</strong>.bə.kəs, cal<strong>cu</strong>
                lus → <strong>ˈkæl</strong>.kjʊ.ləs, oc<strong>to</strong>pus →{' '}
                <strong>ˈɒk</strong>.tə.pəs, hippopo<strong>ta</strong>mus → ˌhɪ.pə<strong>ˈpɒ</strong>
                .tə.məs.
              </p>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-white p-5">
              <p className="text-xs font-bold text-rose-700">Trường hợp 2 · Trước [us] có 2 phụ âm</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                Trọng âm (') ở NGAY TRƯỚC [us]
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Ví dụ: a<strong>lum</strong>nus ([mn]), hi<strong>bis</strong>cus ([sc]), con
                <strong>sen</strong>sus ([ns]), O<strong>lym</strong>pus ([mp]), hippo
                <strong>cam</strong>pus ([mp]), eu<strong>ca</strong>lyptus → /ˌjuː.kə
                <strong>ˈlɪp</strong>.təs/ ([pt]).
              </p>
            </div>
          </div>

          <BranchExplorer342
            title="Sơ đồ nhận dạng phụ âm [n] (Trang 353 · 3 nhánh)"
            subtitle="Mấu chốt: nếu [c] đứng sau [n] đọc là /k/ thì [n] biến thành /ŋ/; còn nếu [c] đọc /s/ hoặc /ʃ/ thì [n] giữ nguyên /n/."
            branches={B105_CONSONANT_N_BRANCHES}
            accent={accent}
          />

          <MindmapPanel342
            centerWord="COLUMBUS"
            centerIpa="/kəˈlʌm.bəs/"
            nodes={B105_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid342
            title="Thực hành Bài 105 · 33 từ đuôi [us] (Trang 354)"
            subtitle="Thử tự đếm 1 PA hay 2 PA ngay trước [us] để đoán vị trí trọng âm cho cả 24 từ Bảng ① & 9 từ siêu dài Bảng ②!"
            words={B105_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['Cách 1 âm', 'Ngay trước']}
            drillPrompt="Trọng âm so với [us]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 355–357 · BÀI 106 (redundant – lubricant)         */}
      {/* ================================================================= */}
      {activeChapter === 'p355_357' && (
        <div className="space-y-6">
          <ContrastPairBox342
            left={{
              word: 'redundant',
              ipa: '/rɪˈdʌn.dənt/',
              stepLabel: 'Mẫu 1 · Trước [ant] có 2 phụ âm [nd]',
              soundLabel: 'Nhấn [dun] · [u] → /ʌ/',
              rule: 'Trước [ant] có 2 PA [nd] → trọng âm rơi ngay trước [ant] ở [dun]. Vì [u]+2 PA nên đọc /ʌ/, [re]→/rɪ/, [ant]→/ənt/.',
              tone: 'amber',
            }}
            right={{
              word: 'lubricant',
              ipa: '/ˈluː.brɪ.kənt/',
              stepLabel: 'Mẫu 2 · Trước [ant] có 1 phụ âm [c]',
              soundLabel: 'Cách 1 âm [lu] · [u] → /uː/',
              rule: 'Trước [ant] chỉ có 1 PA [c] → trọng âm cách [ant] 1 âm về [lu]. Vì [u] đứng sau phụ âm [l] nên đọc /uː/.',
              tone: 'emerald',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Compact memory hook linking [us] & [ant] */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5">
            <p className="text-xs font-bold text-blue-800">
              Mẹo ghép đôi siêu nhớ (Bài 105 + Bài 106)
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              Hai đuôi <strong className="font-mono">[us]</strong> và{' '}
              <strong className="font-mono">[ant]</strong> dùng <strong>chung một phép đếm</strong>
              : đếm số phụ âm đứng ngay trước đuôi — <strong>1 phụ âm (hoặc NA) → lùi cách 1 âm</strong>
              , <strong>2 phụ âm → nhấn ngay trước đuôi</strong>! (Lưu ý duy nhất{' '}
              <strong>pollutant /pəˈluː.tənt/</strong> giữ trọng âm theo động từ gốc{' '}
              <em>pollute</em>).
            </p>
          </div>

          <MindmapPanel342
            centerWord="REDUNDANT"
            centerIpa="/rɪˈdʌn.dənt/"
            nodes={B106_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid342
            title="Thực hành Bài 106 · 64 từ qua 3 bảng (Trang 356 – 357)"
            subtitle="Bảng ① luyện 16 từ đuôi [ant]; Bảng ② ôn 24 từ [io] + [ant]; Bảng ③ ôn 24 từ 1 âm tiết [o]/[i]+1 PA+[e] vs [i]+2 PA."
            words={B106_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['Cách 1 âm', 'Ngay trước']}
            drillPrompt="Với từ [ant], trọng âm ở đâu:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 358–360 · BÀI 107 (unafraid – unconscious)        */}
      {/* ================================================================= */}
      {activeChapter === 'p358_360' && (
        <div className="space-y-6">
          <ContrastPairBox342
            left={{
              word: 'unafraid',
              ipa: '/ˌʌ.nəˈfreɪd/',
              stepLabel: 'Mẫu 1 · [un] cách trọng âm chính 1 âm',
              soundLabel: 'Trọng âm phụ /ˌʌn/ → [ân] ngang',
              rule: 'Trọng âm chính rơi vào [ai] (/ˈfreɪd/) nên [un] đứng cách 1 âm → mang trọng âm phụ (,), đọc NGANG giọng [ân], không thêm dấu huyền.',
              tone: 'indigo',
            }}
            right={{
              word: 'unconscious',
              ipa: '/ʌnˈkɒn.ʃəs/',
              stepLabel: 'Mẫu 2 · [un] đứng liền kề trọng âm chính',
              soundLabel: 'Không nhấn /ʌn/ → [ần] huyền',
              rule: 'Trọng âm chính rơi ngay trước [io] là [con] (/ˈkɒn/), nên [un] liền trước trở thành KHÔNG nhấn → đọc thêm DẤU HUYỀN [ần].',
              tone: 'rose',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Interactive tone contrast + [ious] reminder */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-blue-700">
                Ngữ điệu tiền tố [un] (Trang 358)
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                Cùng đọc /ʌn/, khác nhau dấu NGANG vs dấu HUYỀN
              </h3>
              <div className="mt-3 space-y-2.5 text-xs text-slate-700">
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3">
                  <p className="font-bold text-indigo-800">
                    1. Trọng âm phụ (,) → /ˌʌn/ — đọc ngang [ ân ]
                  </p>
                  <p className="mt-1">
                    Khi giữa [un] và trọng âm chính có ít nhất 1 âm đệm: unbelief, unexcited,
                    unofficial, unacceptable, unbelievable, unavailable...
                  </p>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3">
                  <p className="font-bold text-rose-800">
                    2. Không nhấn trọng âm → /ʌn/ — thêm huyền [ ần ]
                  </p>
                  <p className="mt-1">
                    Khi trọng âm chính rơi NGAY sau [un]: unable, unpack, unblock, unequal, unfold,
                    unhappy, unlock, unlucky...
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-emerald-700">
                Quy luật đuôi [ious] (Trang 359)
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                [iou] đọc giống hệt quy luật [io]
              </h3>
              <div className="mt-3 space-y-2.5 text-xs text-slate-700">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
                  <p className="font-bold text-emerald-800">
                    Đứng sau [s, g, c, t] → [iou] đọc /ə/
                  </p>
                  <p className="mt-1">
                    Ví dụ: uncon<strong>scious</strong> → [cious] đọc /ʃəs/; bumptious → /ʃəs/;
                    luscious → /ʃəs/.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="font-bold text-slate-800">
                    KHÔNG đứng sau [s, g, c, t] → [iou] đọc /i.ə/
                  </p>
                  <p className="mt-1">
                    Ví dụ: du<strong>bious</strong> /ˈdjuː.bi.əs/, illust<strong>rious</strong>{' '}
                    /ɪˈlʌs.trɪ.əs/, indust<strong>rious</strong> /ɪnˈdʌs.trɪ.əs/.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <MindmapPanel342
            centerWord="UNAFRAID"
            centerIpa="/ˌʌ.nəˈfreɪd/"
            nodes={B107_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid342
            title="Thực hành Bài 107 · 38 từ chốt Phần VII (Trang 360)"
            subtitle="Bảng ①: phân biệt nhanh 26 từ tiền tố [un] đọc ngang [ân] vs huyền [ần]. Bảng ②: 12 từ tổng ôn Phần VII."
            words={B107_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ˌʌn/ (ngang)', '/ʌn/ (huyền)']}
            drillPrompt="Chọn ngữ điệu [un]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 8 · TRANG 361–362 · MỞ KHÓA PHẦN VIII [ar] & QUIZ 8 CÂU     */}
      {/* ================================================================= */}
      {activeChapter === 'p361_362' && (
        <div className="space-y-6">
          {/* Part VIII Cover Banner */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white">
            <p className="text-xs font-semibold text-blue-300">
              Trang 361 – 362 · Khởi đầu chương mới
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight">
              PHẦN VIII · QUY LUẬT NHẬN DẠNG CÁCH ĐỌC [ar]
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
              Bạn đã hoàn tất toàn bộ 5 nguyên âm đơn [a, e, i, o, u] khi đi với phụ âm thường! Từ
              Trang 361 trở đi, ta bước sang thế giới của nguyên âm đi cùng{' '}
              <strong className="text-white">phụ âm đặc biệt [R]</strong> — khởi đầu với Bài 108:{' '}
              <span className="font-mono text-amber-300">parking – paring – packing</span>.
            </p>
          </div>

          {/* Core Mindset from page 362 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold text-blue-700">
              Tư duy cốt lõi · Bài 108 (Trang 362)
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
              Phụ âm tiếng Anh chia làm 2 nhánh lớn: Phụ âm [R] và Các phụ âm còn lại
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Đó là lý do xuyên suốt từ Phần III đến Phần VII, các công thức đều ghi{' '}
              <em>"+ phụ âm (trừ phụ âm R)"</em>. Từ nay, trước khi đọc bất kỳ nguyên âm{' '}
              <strong className="font-mono">[a, e, i, o, u]</strong> nào, câu hỏi ĐẦU TIÊN cần đặt
              ra là: <strong>Ngay sau nguyên âm là phụ âm [R] hay phụ âm khác?</strong>
            </p>

            {/* 3-way comparison: parking – paring – packing */}
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {B108_INTRO_TRIPLETS.map((item) => {
                const toneClasses = {
                  rose: 'border-rose-200 bg-rose-50/40',
                  indigo: 'border-indigo-200 bg-indigo-50/40',
                  emerald: 'border-emerald-200 bg-emerald-50/40',
                }[item.tone];
                const soundColor = {
                  rose: 'text-rose-700',
                  indigo: 'text-indigo-700',
                  emerald: 'text-emerald-700',
                }[item.tone];

                return (
                  <div key={item.word} className={`rounded-xl border p-4 ${toneClasses}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">{item.pattern}</p>
                        <p className="mt-0.5 font-display text-xl font-extrabold text-slate-900">
                          {item.word}
                        </p>
                        <p className="font-mono text-sm font-bold text-slate-700">{item.ipa}</p>
                      </div>
                      <span className={`font-mono text-lg font-extrabold ${soundColor}`}>
                        {item.sound}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                      {item.explanation}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Nghe
                      </button>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent, slow: true })}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                      >
                        Chậm
                      </button>
                      <button
                        type="button"
                        onClick={() => onDecodeWord(item.word)}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap"
                      >
                        Giải mã
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 15-Second Cheat Sheet */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold text-blue-700">Bảng tóm tắt nhanh 15 giây</p>
            <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
              Trọn bộ quy luật Trang 342 – 362 trong một cái nhìn
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 pr-3 font-semibold">Bài / Trang</th>
                    <th className="py-2.5 pr-3 font-semibold">Dấu hiệu</th>
                    <th className="py-2.5 pr-3 font-semibold">Quy luật trọng âm & âm đọc</th>
                    <th className="py-2.5 font-semibold">Từ nhớ nhanh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">TH 101 · Tr.342</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[u]+1 PA+[e]</td>
                    <td className="py-2.5 pr-3">2 âm tiết nhấn âm 2 · sau [r, l, tr, ch, j] → /uː/, còn lại → /juː/</td>
                    <td className="py-2.5 font-mono">compute · conclude</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 102 · Tr.343</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ge], [age], [gu]</td>
                    <td className="py-2.5 pr-3">2 âm tiết [ge] nhấn âm 1; [age]→/ɪdʒ/ (Pháp /ɑːʒ/); [gu] nhẹ→/ɡw/, nhấn→/ɡ/</td>
                    <td className="py-2.5 font-mono">luggage · language · massage</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 103 · Tr.346</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ute], [ude]</td>
                    <td className="py-2.5 pr-3">Trọng âm cách [ute/ude] 1 âm; [u] không nhấn theo 3 TH nhưng thêm huyền</td>
                    <td className="py-2.5 font-mono">execute · attitude · absolute</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 104 · Tr.349</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[io] + [u]</td>
                    <td className="py-2.5 pr-3">Nhấn ngay trước [io]; chia 3 TH /ʌ/ · /uː/ · /juː/ (nhớ deluxe [x]=/ks/→/ʌ/)</td>
                    <td className="py-2.5 font-mono">solution · production · deluxe</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 105 · Tr.352</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[us] & [n]</td>
                    <td className="py-2.5 pr-3">1 PA→cách 1 âm, 2 PA→ngay trước; [n] trước [k] hoặc /ɡ, k/→/ŋ/</td>
                    <td className="py-2.5 font-mono">Columbus · ranunculus</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 106 · Tr.355</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ant]</td>
                    <td className="py-2.5 pr-3">1 PA/NA→cách 1 âm, 2 PA→ngay trước (ngoại lệ gốc pollute: pollutant)</td>
                    <td className="py-2.5 font-mono">redundant · lubricant</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 107 · Tr.358</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[un] & [ious]</td>
                    <td className="py-2.5 pr-3">[un] trọng âm phụ→/ˌʌn/ ngang [ân]; không nhấn→/ʌn/ huyền [ần]</td>
                    <td className="py-2.5 font-mono">unafraid · unconscious</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 108 · Tr.362</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">Phần VIII [ar]</td>
                    <td className="py-2.5 pr-3">Luôn hỏi trước: sau nguyên âm là [R] hay phụ âm khác?</td>
                    <td className="py-2.5 font-mono">parking · paring · packing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8-Question Rapid Quiz */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Kiểm tra phản xạ nhanh</p>
                <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                  8 câu tổng ôn Trang 342 – 362
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                  Điểm: {rapidScore}/{P342_362_RAPID_QUIZ.length}
                </span>
                {rapidAnswered > 0 && (
                  <button
                    type="button"
                    onClick={() => setRapidPicks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {P342_362_RAPID_QUIZ.map((q, idx) => {
                const picked = rapidPicks[q.word];
                const isRight = picked === q.correct;

                return (
                  <div
                    key={q.word}
                    className={`rounded-xl border p-4 ${
                      picked
                        ? isRight
                          ? 'border-emerald-200 bg-emerald-50/40'
                          : 'border-rose-200 bg-rose-50/40'
                        : 'border-slate-200 bg-slate-50/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-bold text-slate-500">
                          Câu {idx + 1} ·{' '}
                          <span className="font-display text-sm text-slate-900">{q.word}</span>{' '}
                          {picked && <span className="font-mono text-blue-700">{q.ipa}</span>}
                        </p>
                        <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-800">
                          {q.question}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Nghe ${q.word}`}
                        onClick={() => speakEnglish(q.word, { accent })}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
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
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_342_362[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        {chapterIdx < CHAPTERS_342_362.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_342_362[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_342_362[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages363To383
                ? onOpenPages363To383()
                : onNavigate('curriculum', 'l-p8-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages363To383
              ? 'Sang tiếp Trang 363 – 383 (Bài 108 – Bài 114)'
              : 'Luyện tiếp Phần VIII trong Lộ trình 13 Phần'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
