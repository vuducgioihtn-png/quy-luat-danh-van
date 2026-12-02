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
  B108_DOUBLE_VS_SINGLE_R,
  B108_MINDMAP,
  B108_PRACTICE_WORDS,
  B109_MINDMAP,
  B109_PRACTICE_WORDS,
  B110_AR_BRANCHES,
  B110_CONSONANT_T_BRANCHES,
  B110_MINDMAP,
  B110_PRACTICE_WORDS,
  B111_MINDMAP,
  B111_PRACTICE_WORDS,
  B112_MINDMAP,
  B112_PRACTICE_WORDS,
  B113_MINDMAP,
  B113_PRACTICE_WORDS,
  B114_CON_EXCEPTIONS,
  B114_ER_BRANCHES,
  B114_MINDMAP,
  B114_NOUN_VERB_SHIFTS,
  BranchItem363,
  MindmapNode363,
  P363_383_RAPID_QUIZ,
  PracticeWord363,
} from '../data/pages363To383Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages363To383ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages384To410?: () => void;
}

type Chapter363Id =
  | 'p363_364'
  | 'p365_367'
  | 'p368_371'
  | 'p372_374'
  | 'p375_377'
  | 'p378_380'
  | 'p381_383';

const CHAPTERS_363_383: {
  id: Chapter363Id;
  pages: string;
  shortTitle: string;
  subtitle: string;
  partLabel: string;
}[] = [
  {
    id: 'p363_364',
    pages: 'Trang 363 – 364',
    shortTitle: 'Bài 108 · parking – paring',
    subtitle: '[ar]+PA → /ɑː/ vs [ar]+NA → /eə/ · Gấp đôi [rr] & 40 từ',
    partLabel: 'Phần VIII · Bài 108',
  },
  {
    id: 'p365_367',
    pages: 'Trang 365 – 367',
    shortTitle: 'Bài 109 · various – capacious',
    subtitle: '[ar]+NA (/eə/) vs [a]+PA+[io] (/eɪ/) · 40 từ [are/ario]',
    partLabel: 'Phần VIII · Bài 109',
  },
  {
    id: 'p368_371',
    pages: 'Trang 368 – 371',
    shortTitle: 'Bài 110 · departure – signature',
    subtitle: 'Đuôi [ture], Sơ đồ [AR] & [t] · 3 bảng thực hành (64 từ)',
    partLabel: 'Phần VIII · Bài 110',
  },
  {
    id: 'p372_374',
    pages: 'Trang 372 – 374',
    shortTitle: 'Bài 111 · remote – resolve',
    subtitle: 'Tiền tố [re] & [re]+NA+[ing] nhấn âm 2 · 3 bảng (56 từ)',
    partLabel: 'Phần VIII · Bài 111',
  },
  {
    id: 'p375_377',
    pages: 'Trang 375 – 377',
    shortTitle: 'Bài 112 · repairable – reclaimable',
    subtitle: '[ai]+[r] (/eə/) vs [ai]+PA (/eɪ/) & đuôi [able] · 39 từ',
    partLabel: 'Phần VIII · Bài 112',
  },
  {
    id: 'p378_380',
    pages: 'Trang 378 – 380',
    shortTitle: 'Bài 113 · librarian – Canadian',
    subtitle: '[i]+[br]→/aɪ/, chốt Phần VIII [ar] & 9 từ siêu dài (37 từ)',
    partLabel: 'Chốt Phần VIII · Bài 113',
  },
  {
    id: 'p381_383',
    pages: 'Trang 381 – 383',
    shortTitle: 'Phần IX · Bài 114 [er] & Quiz 8 câu',
    subtitle: 'converse – convene, 3 nhánh [er], 6 cặp Danh/Động từ [con] & Tổng ôn',
    partLabel: 'Mở Khóa Phần IX [er]',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

function ContrastPairBox363({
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

function MindmapPanel363({
  centerWord,
  centerIpa,
  nodes,
  accent,
}: {
  centerWord: string;
  centerIpa: string;
  nodes: MindmapNode363[];
  accent: Accent;
}) {
  const colorMap: Record<MindmapNode363['color'], string> = {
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

function BranchExplorer363({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchItem363[];
  accent: Accent;
}) {
  const [activeId, setActiveId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === activeId) ?? branches[0];

  const toneActive: Record<BranchItem363['tone'], string> = {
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
        <p className="text-sm font-bold text-slate-900">
          Đọc thành <span className="font-mono text-base text-blue-700">{current.phoneme}</span>{' '}
          khi: {current.rule}
        </p>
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

function InteractiveWordPracticeGrid363({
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
  words: PracticeWord363[];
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

  const canEnableDrill = Boolean(drillChoices && drillChoices.length >= 2);
  const drillEligible = drillChoices ? filtered.filter((w) => drillChoices.includes(w.sound)) : [];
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

          {canEnableDrill && (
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
          )}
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

        {drillMode && drillChoices && (
          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-slate-700">
              {drillPrompt || 'Phản xạ:'}{' '}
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
          const canDrill = Boolean(drillMode && drillChoices && drillChoices.includes(item.sound));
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

              {canDrill && drillChoices ? (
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

export default function Pages363To383View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages384To410,
}: Pages363To383ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter363Id>('p363_364');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});
  const [nvMode, setNvMode] = useState<'both' | 'verb' | 'noun'>('both');

  const chapterIdx = CHAPTERS_363_383.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_363_383[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P363_383_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const goChapter = (id: Chapter363Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 7-Chapter Navigation Grid (4 on row 1, 3 balanced on row 2 with milestone span) */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CHAPTERS_363_383.map((ch, idx) => {
          const active = ch.id === activeChapter;
          const done = completedChapters.includes(ch.id);
          const isMilestone = idx === CHAPTERS_363_383.length - 1;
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

      {/* Chapter Header Bar */}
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
      {/* CHẶNG 1 · TRANG 363–364 · BÀI 108 TIẾP & THỰC HÀNH                */}
      {/* ================================================================= */}
      {activeChapter === 'p363_364' && (
        <div className="space-y-6">
          <ContrastPairBox363
            left={{
              word: 'parking',
              ipa: '/ˈpɑː.kɪŋ/',
              stepLabel: 'Trường hợp (1) · [ar] + phụ âm',
              soundLabel: '[ar] → /ɑː/',
              rule: 'Cả 2 chữ [ar] gộp thành 1 âm dài /ɑː/ (khi sau [ar] là phụ âm như k, m, t, d, ch, hoặc chính phụ âm r thứ hai).',
              tone: 'rose',
            }}
            right={{
              word: 'paring',
              ipa: '/ˈpeə.rɪŋ/',
              stepLabel: 'Trường hợp (2) · [ar] + nguyên âm',
              soundLabel: '[a] → /eə/ · giữ [r]',
              rule: 'Chỉ 1 chữ [a] đọc thành /eə/, còn phụ âm [r] giữ nguyên và kéo sang âm tiết phía sau: /ˈpeə.rɪŋ/ (khác packing /ˈpæ.kɪŋ/).',
              tone: 'indigo',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Interactive Minimal Pair Box: Double RR vs Single R */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 sm:p-6">
            <p className="text-xs font-bold text-amber-900">
              Mẹo vàng dễ nhớ nhất Trang 364: Phân biệt 2 chữ [rr] vs 1 chữ [r]
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              Khi gấp đôi <strong>[rr]</strong>, chữ [r] thứ hai chính là <strong>phụ âm</strong>{' '}
              đứng sau [ar] nên đọc <strong className="font-mono">/ɑː/</strong>! Bấm nghe so sánh 4
              cặp dễ nhầm nhất:
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {B108_DOUBLE_VS_SINGLE_R.map((pair) => (
                <div
                  key={pair.doubleR.word}
                  className="rounded-xl border border-amber-200 bg-white p-3 space-y-2"
                >
                  <button
                    type="button"
                    onClick={() => speakEnglish(pair.doubleR.word, { accent })}
                    className="flex w-full items-center justify-between gap-2 rounded-lg bg-rose-50/70 px-2.5 py-2 text-left hover:bg-rose-100/70"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900">
                        {pair.doubleR.word}
                      </p>
                      <p className="font-mono text-xs font-bold text-rose-700">
                        {pair.doubleR.ipa}
                      </p>
                      <p className="text-[10px] text-slate-600">{pair.doubleR.meaning}</p>
                    </div>
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-rose-700" />
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(pair.singleR.word, { accent })}
                    className="flex w-full items-center justify-between gap-2 rounded-lg bg-indigo-50/70 px-2.5 py-2 text-left hover:bg-indigo-100/70"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900">
                        {pair.singleR.word}
                      </p>
                      <p className="font-mono text-xs font-bold text-indigo-700">
                        {pair.singleR.ipa}
                      </p>
                      <p className="text-[10px] text-slate-600">{pair.singleR.meaning}</p>
                    </div>
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-indigo-700" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <MindmapPanel363
            centerWord="PARING"
            centerIpa="/ˈpeə.rɪŋ/"
            nodes={B108_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid363
            title="Thực hành Bài 108 · 40 từ [ar] + phụ âm → /ɑː/ (Trang 364)"
            subtitle="Che phiên âm để luyện đọc trôi chảy cả 2 bảng — chú ý 8 từ gấp đôi [rr] (barring, charring, jarring, marring, sparring, starring, tarring, scarring)."
            words={B108_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 365–367 · BÀI 109 (various – capacious)           */}
      {/* ================================================================= */}
      {activeChapter === 'p365_367' && (
        <div className="space-y-6">
          <ContrastPairBox363
            left={{
              word: 'various',
              ipa: '/ˈveə.rɪ.əs/',
              stepLabel: 'Mẫu 1 · Sau [a] là phụ âm [r] + [i]',
              soundLabel: '[a] → /eə/ · [iou] → /i.ə/',
              rule: 'Trọng âm rơi ngay trước [io] ở [va]. Vì sau [a] là [r]+[i] (nguyên âm) nên [a] đọc /eə/; [iou] không sau [s, g, c, t] → /i.ə/.',
              tone: 'indigo',
            }}
            right={{
              word: 'capacious',
              ipa: '/kəˈpeɪ.ʃəs/',
              stepLabel: 'Mẫu 2 · Sau [a] KHÔNG phải [r]',
              soundLabel: '[a] → /eɪ/ · [cious] → /ʃəs/',
              rule: 'Trọng âm rơi ngay trước [io] ở [pa]. Vì [a]+1 PA (trừ R)+[io] nên [a] đọc /eɪ/; [iou] đứng sau [c] đọc /ə/ ⇒ /ʃəs/.',
              tone: 'emerald',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <MindmapPanel363
            centerWord="VARIOUS"
            centerIpa="/ˈveə.rɪ.əs/"
            nodes={B109_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid363
            title="Thực hành Bài 109 · 40 từ [ar] + nguyên âm → /eə/ (Trang 367)"
            subtitle="Trọn bộ 3 nhóm điển hình của /eə/: [ar]+[ing] (baring, caring, sharing), đuôi [are] (care, declare, aware) và [ario/arius/arium] (hilarious, scenario, aquarium)."
            words={B109_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 368–371 · BÀI 110 (departure – signature)         */}
      {/* ================================================================= */}
      {activeChapter === 'p368_371' && (
        <div className="space-y-6">
          <ContrastPairBox363
            left={{
              word: 'departure',
              ipa: '/dɪˈpɑː.tʃə/',
              stepLabel: 'Mẫu 1 · Trước [ture] là PHỤ ÂM [r]',
              soundLabel: 'Nhấn [par] (/ɑː/) · [ture] → /tʃə/',
              rule: 'Trước [ture] là phụ âm → trọng âm rơi ngay trước [ture] là [par]. [ar]+[t] đọc /ɑː/, [de]→/dɪ/, [ture] không nhấn đọc /tʃə/.',
              tone: 'rose',
            }}
            right={{
              word: 'signature',
              ipa: '/ˈsɪɡ.nə.tʃə/',
              stepLabel: 'Mẫu 2 · Trước [ture] là NGUYÊN ÂM [a]',
              soundLabel: 'Cách 1 âm [sig] · ngoại lệ [ign]',
              rule: 'Trước [ture] là nguyên âm [a] → trọng âm cách [ture] 1 âm về [sig]. Đây là từ ngoại lệ của [ign] (đọc đủ /ɪɡ/ chứ không câm g).',
              tone: 'amber',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Interactive 3-Branch [AR] Explorer */}
          <BranchExplorer363
            title="Sơ đồ 3 cách đọc đầy đủ của Âm [AR] (Trang 369)"
            subtitle="Bấm từng nhánh để thuộc nằm lòng cả 3 âm /ɑː/ · /eə/ · /ɔː/ (đặc biệt nhánh [w]+[ar]+PA → /ɔː/)."
            branches={B110_AR_BRANCHES}
            accent={accent}
          />

          {/* Interactive 3-Branch Consonant [t] Explorer */}
          <BranchExplorer363
            title="Sơ đồ 3 cách đọc Phụ âm [t] (Trang 369)"
            subtitle="Giải thích rõ vì sao [t] trong departure/signature đọc /tʃ/ còn trong partial/arbitration đọc /ʃ/."
            branches={B110_CONSONANT_T_BRANCHES}
            accent={accent}
          />

          <MindmapPanel363
            centerWord="DEPARTURE"
            centerIpa="/dɪˈpɑː.tʃə/"
            nodes={B110_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid363
            title="Thực hành Bài 110 · 64 từ [ar] → /ɑː/ qua 3 bảng (Trang 370 – 371)"
            subtitle="Bảng ①: từ 1–2 âm tiết · Bảng ②: từ dài 3–4 âm tiết (arbitration, artificial) · Bảng ③: tiền tố [de, em, en, dis] + [ar]."
            words={B110_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 372–374 · BÀI 111 (remote – resolve)              */}
      {/* ================================================================= */}
      {activeChapter === 'p372_374' && (
        <div className="space-y-6">
          <ContrastPairBox363
            left={{
              word: 'remote',
              ipa: '/rɪˈməʊt/',
              stepLabel: 'Mẫu 1 · [re] + [o] + 1 phụ âm + [e]',
              soundLabel: 'Nhấn âm 2 · [o] → /əʊ/',
              rule: 'Từ 2 âm tiết bắt đầu bằng [re] → nhấn âm tiết 2 [mote]. Vì [o]+1 PA (trừ R)+[e] nên đọc /əʊ/.',
              tone: 'indigo',
            }}
            right={{
              word: 'resolve',
              ipa: '/rɪˈzɒlv/',
              stepLabel: 'Mẫu 2 · [re] + [o] + 2 phụ âm + [e]',
              soundLabel: 'Nhấn âm 2 · [o] → /ɒ/',
              rule: 'Từ 2 âm tiết bắt đầu bằng [re] → nhấn âm tiết 2 [solve]. Giữa [o] và [e] có 2 PA [lv] nên [o] đọc /ɒ/ ([s] giữa 2 NA → /z/).',
              tone: 'amber',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5">
            <p className="text-xs font-bold text-blue-800">
              Quy luật kép tiền tố [re] (Trang 372)
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              Dù là từ 2 âm tiết bắt đầu bằng <strong className="font-mono">[re]</strong> (
              <em>remote, resolve, relax</em>) hay thêm đuôi{' '}
              <strong className="font-mono">[ing]</strong> thành 3 âm tiết (
              <em>revoking, resolving, relating, relaxing</em>), trọng âm <strong>luôn giữ chắc ở âm tiết thứ 2</strong>!
            </p>
          </div>

          <MindmapPanel363
            centerWord="REMOTE"
            centerIpa="/rɪˈməʊt/"
            nodes={B111_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid363
            title="Thực hành Bài 111 · 56 từ tiền tố [re] qua 3 bảng (Trang 373 – 374)"
            subtitle="Bấm Luyện phản xạ để tự phân biệt nhanh 4 nguyên âm nhấn /əʊ/ · /ɒ/ · /eɪ/ · /æ/ sau tiền tố [re]!"
            words={B111_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/əʊ/', '/ɒ/', '/eɪ/', '/æ/']}
            drillPrompt="Chọn nguyên âm nhấn sau [re]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 375–377 · BÀI 112 (repairable – reclaimable)      */}
      {/* ================================================================= */}
      {activeChapter === 'p375_377' && (
        <div className="space-y-6">
          <ContrastPairBox363
            left={{
              word: 'repairable',
              ipa: '/rɪˈpeə.rə.bəl/',
              stepLabel: 'Mẫu 1 · [ai] + phụ âm [r]',
              soundLabel: '[ai] → /eə/ · [able] → /ə.bəl/',
              rule: 'Trọng âm rơi thẳng vào [ai]. Vì ngay sau [ai] là [r] nên [ai] đổi thành /eə/, kết hợp [able]→/ə.bəl/ và [re]→/rɪ/.',
              tone: 'rose',
            }}
            right={{
              word: 'reclaimable',
              ipa: '/rɪˈkleɪ.mə.bəl/',
              stepLabel: 'Mẫu 2 · [ai] + phụ âm KHÁC [r] ([m])',
              soundLabel: '[ai] → /eɪ/ · [able] → /ə.bəl/',
              rule: 'Trọng âm rơi thẳng vào [ai]. Vì sau [ai] là [m] (khác [r]) nên [ai] giữ nguyên cách đọc /eɪ/ → /rɪˈkleɪ.mə.bəl/.',
              tone: 'emerald',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-blue-700">Nguyên tắc ưu tiên trọng âm (Trang 375)</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                Có 2 dấu hiệu trọng âm → Ưu tiên từ SAU ra TRƯỚC
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Ví dụ trong <em>repairable, millionaire, questionnaire</em>, hãy nhìn từ cuối từ
                ngược về trước để bắt dấu hiệu mạnh nhất ([ai] / [aire] ở phía sau).
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-emerald-700">Công thức đuôi [able] (Trang 376)</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                [able] không nhấn → /ə.bəl/ (hoặc /ə.bl/)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Tách 2 nhịp nhẹ thêm dấu huyền: <strong className="font-mono">[a] → /ə/</strong> và{' '}
                <strong className="font-mono">[ble] → /bəl/</strong> (từ điển cũng viết gọn{' '}
                <span className="font-mono">/bl/</span>).
              </p>
            </div>
          </div>

          <MindmapPanel363
            centerWord="REPAIRABLE"
            centerIpa="/rɪˈpeə.rə.bəl/"
            nodes={B112_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid363
            title="Thực hành Bài 112 · 39 từ [air] (/eə/) & [ar]+PA (/ɑː/) (Trang 377)"
            subtitle="Bảng ①: 19 từ cụm [air] đọc /eə/ · Bảng ②: luyện trộn [ar]+PA (/ɑː/) và [aire/air] (/eə/) để tăng tốc phản xạ!"
            words={B112_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/eə/', '/ɑː/']}
            drillPrompt="Chọn âm nhấn:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 378–380 · BÀI 113 (librarian – Canadian)          */}
      {/* ================================================================= */}
      {activeChapter === 'p378_380' && (
        <div className="space-y-6">
          <ContrastPairBox363
            left={{
              word: 'librarian',
              ipa: '/laɪˈbreə.rɪ.ən/',
              stepLabel: 'Mẫu 1 · [ar] + [ia] & [i] + [br]',
              soundLabel: '[bra] → /ˈbreə/ · [li] → /laɪ/',
              rule: 'Trọng âm ngay trước [ia] là [bra] ([ar]+NA → /eə/). Đặc biệt: [i] không nhấn đứng trước [br] đọc /aɪ/ (thêm huyền)!',
              tone: 'indigo',
            }}
            right={{
              word: 'Canadian',
              ipa: '/kəˈneɪ.di.ən/',
              stepLabel: 'Mẫu 2 · [a] + 1 PA (trừ R) + [ia]',
              soundLabel: '[na] → /ˈneɪ/ · [ca] → /kə/',
              rule: 'Trọng âm ngay trước [ia] là [na]. Vì sau [a] là [d] (không phải R) + [ia] nên [a] đọc /eɪ/, [ia] đọc /i.ə/.',
              tone: 'emerald',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Special [i] + br/pr/dr/fr reminder */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
            <p className="text-xs font-bold text-amber-900">
              Bí kíp Trang 379: Tại sao "librarian" không đọc /lɪˈbreə.rɪ.ən/?
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              Thông thường <strong className="font-mono">[i]</strong> không nhấn đọc /ɪ/ hoặc /ə/.
              Nhưng khi <strong className="font-mono">[i] + [br, pr, dr, fr]</strong> (như{' '}
              <em>li<strong>br</strong>arian, li<strong>br</strong>ary, hy<strong>dr</strong>ate,
              vi<strong>br</strong>ate</em>), <strong className="font-mono">[i]</strong> luôn đọc
              là <strong className="font-mono text-amber-900">/aɪ/</strong> — và vì không nhấn nên
              chỉ cần <strong>thêm dấu huyền</strong> vào /laɪ/!
            </p>
          </div>

          <MindmapPanel363
            centerWord="LIBRARIAN"
            centerIpa="/laɪˈbreə.rɪ.ən/"
            nodes={B113_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid363
            title="Thực hành Bài 113 · 37 từ chốt Phần VIII (Trang 380)"
            subtitle="Bảng ①: 28 từ luyện trộn /ɑː/ vs /eə/ · Bảng ②: chinh phục 9 từ học thuật siêu dài 4–6 âm tiết (egalitarian, vegetarian, variability)!"
            words={B113_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ɑː/', '/eə/']}
            drillPrompt="Phân biệt [ar]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 381–383 · MỞ KHÓA PHẦN IX [er] · BÀI 114 & QUIZ   */}
      {/* ================================================================= */}
      {activeChapter === 'p381_383' && (
        <div className="space-y-6">
          {/* Part IX Cover Banner */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white">
            <p className="text-xs font-semibold text-blue-300">
              Trang 381 – 383 · Chúc mừng hoàn tất Phần VIII [ar]!
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight">
              PHẦN IX · QUY LUẬT NHẬN DẠNG CÁCH ĐỌC [er]
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
              Mở đầu Phần IX với Bài 114 (<span className="font-mono text-amber-300">converse – convene</span>):
              nắm trọn 3 trường hợp đọc <strong className="text-white">[er]</strong> (/ɜː/ vs /ɪə/),
              quy luật tiền tố <strong className="text-white">[con]</strong> và 6 cặp từ Danh từ /
              Động từ kinh điển đổi trọng âm!
            </p>
          </div>

          <ContrastPairBox363
            left={{
              word: 'converse',
              ipa: '/kənˈvɜːs/',
              stepLabel: 'Mẫu 1 · [con] + [er] + phụ âm [s]',
              soundLabel: '[er] → /ɜː/',
              rule: '2 âm tiết bắt đầu bằng [con] → nhấn âm 2 [ver]. Vì [er] + phụ âm (trừ R) nên cả 2 chữ [er] gộp thành /ɜː/.',
              tone: 'rose',
            }}
            right={{
              word: 'convene',
              ipa: '/kənˈviːn/',
              stepLabel: 'Mẫu 2 · [con] + [e] + 1 PA (trừ R) + [e]',
              soundLabel: '[e] → /iː/',
              rule: '2 âm tiết bắt đầu bằng [con] → nhấn âm 2 [vene]. Vì sau [e] không phải [r] mà là [n]+[e] nên [e] đọc /iː/.',
              tone: 'emerald',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <BranchExplorer363
            title="Sơ đồ 3 trường hợp đọc Nguyên âm [er] nhấn trọng âm (Trang 382)"
            subtitle="Nhớ gọn: đi với phụ âm hoặc đứng cuối từ → /ɜː/; đi với [ia, ie, io, iu, e] → /ɪə/."
            branches={B114_ER_BRANCHES}
            accent={accent}
          />

          <MindmapPanel363
            centerWord="CONVERSE"
            centerIpa="/kənˈvɜːs/"
            nodes={B114_MINDMAP}
            accent={accent}
          />

          {/* Interactive 6 Noun / Verb Stress-Shift Pairs (Page 383) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-blue-700">
                  Bảng tương tác Trang 383 · Cực kỳ hay gặp trong giao tiếp & thi cử
                </p>
                <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                  6 cặp từ [con] đổi trọng âm giữa Động từ [v] và Danh từ [n]
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Động từ [v] nhấn <strong>âm 2</strong> (<span className="font-mono">/kənˈ.../</span>) ·
                  Danh từ [n] nhấn <strong>âm 1</strong> (<span className="font-mono">/ˈkɒn.../</span>).
                </p>
              </div>

              <div className="inline-flex rounded-lg bg-slate-100 p-1 self-start">
                {(
                  [
                    { id: 'both', label: 'So sánh cả 2' },
                    { id: 'verb', label: 'Chỉ Động từ [v]' },
                    { id: 'noun', label: 'Chỉ Danh từ [n]' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setNvMode(tab.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                      nvMode === tab.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {B114_NOUN_VERB_SHIFTS.map((pair) => (
                <div
                  key={pair.word}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-extrabold text-slate-900">
                      {pair.word}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(pair.word, { accent })}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-300"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Nghe
                    </button>
                  </div>

                  {(nvMode === 'both' || nvMode === 'verb') && (
                    <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 px-3 py-2">
                      <p className="text-[11px] font-bold text-indigo-800">
                        Động từ [v] · Nhấn âm 2:{' '}
                        <span className="font-mono text-xs">{pair.verbIpa}</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600">{pair.verbMeaning}</p>
                    </div>
                  )}

                  {(nvMode === 'both' || nvMode === 'noun') && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50/60 px-3 py-2">
                      <p className="text-[11px] font-bold text-amber-900">
                        Danh từ [n] · Nhấn âm 1:{' '}
                        <span className="font-mono text-xs">{pair.nounIpa}</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600">{pair.nounMeaning}</p>
                    </div>
                  )}

                  {pair.note && (
                    <p className="text-[11px] font-semibold text-rose-700">{pair.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 4 Exceptions of [con] (Page 383) */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
            <p className="text-xs font-bold text-amber-900">
              4 từ ngoại lệ [con] luôn nhấn âm tiết 1 (Trang 383)
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {B114_CON_EXCEPTIONS.map((ex) => (
                <button
                  key={ex.word}
                  type="button"
                  onClick={() => speakEnglish(ex.word, { accent })}
                  className="flex items-start justify-between gap-2 rounded-xl border border-amber-200 bg-white p-3 text-left hover:border-amber-400"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">{ex.word}</p>
                    <p className="font-mono text-xs font-bold text-amber-900">{ex.ipa}</p>
                    <p className="mt-1 text-[11px] text-slate-600">{ex.note}</p>
                  </div>
                  <Volume2 className="h-4 w-4 shrink-0 text-amber-700" />
                </button>
              ))}
            </div>
          </div>

          {/* 15-Second Cheat Sheet */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold text-blue-700">Bảng tóm tắt nhanh 15 giây</p>
            <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
              Trọn bộ quy luật Trang 363 – 383 trong một cái nhìn
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 pr-3 font-semibold">Bài / Trang</th>
                    <th className="py-2.5 pr-3 font-semibold">Dấu hiệu</th>
                    <th className="py-2.5 pr-3 font-semibold">Quy luật cốt lõi</th>
                    <th className="py-2.5 font-semibold">Từ nhớ nhanh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 108 · Tr.363</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ar]+PA vs [ar]+NA</td>
                    <td className="py-2.5 pr-3">[ar]+PA (gồm [rr]) → /ɑː/; [ar]+NA → /eə/ (giữ [r])</td>
                    <td className="py-2.5 font-mono">parking · paring · barring</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 109 · Tr.365</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ar]+[io] vs [a]+[io]</td>
                    <td className="py-2.5 pr-3">[ar]+NA → /eə/ · [a]+1 PA (trừ R)+[io] → /eɪ/</td>
                    <td className="py-2.5 font-mono">various · capacious</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 110 · Tr.368</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ture] & 3 nhánh [AR]</td>
                    <td className="py-2.5 pr-3">[ture]→/tʃə/; [w]+[ar]+PA → /ɔː/; trước [ture] PA→ngay trước, NA→cách 1 âm</td>
                    <td className="py-2.5 font-mono">departure · signature · warm</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 111 · Tr.372</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[re] & [re]+NA+[ing]</td>
                    <td className="py-2.5 pr-3">Luôn nhấn âm 2; phân biệt [o]+1 PA+[e] (/əʊ/) vs 2 PA (/ɒ/)</td>
                    <td className="py-2.5 font-mono">remote · resolve · revoking</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 112 · Tr.375</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ai]+[r] & [able]</td>
                    <td className="py-2.5 pr-3">[ai]+[r] → /eə/; [ai]+PA khác → /eɪ/; [able] → /ə.bəl/</td>
                    <td className="py-2.5 font-mono">repairable · reclaimable</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 113 · Tr.378</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[i]+[br/pr/dr/fr]</td>
                    <td className="py-2.5 pr-3">[i] không nhấn trước [br, pr, dr, fr] đọc /aɪ/ (thêm huyền)</td>
                    <td className="py-2.5 font-mono">librarian · Canadian</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">Bài 114 · Tr.382</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">Phần IX [er] & [con]</td>
                    <td className="py-2.5 pr-3">[er]+PA / cuối nhấn → /ɜː/; [er]+[ia/ie/io/iu/e] → /ɪə/; 6 cặp N/V [con]</td>
                    <td className="py-2.5 font-mono">converse · convene · contract</td>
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
                  8 câu tổng ôn Trang 363 – 383
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                  Điểm: {rapidScore}/{P363_383_RAPID_QUIZ.length}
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
              {P363_383_RAPID_QUIZ.map((q, idx) => {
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_363_383[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        {chapterIdx < CHAPTERS_363_383.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_363_383[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_363_383[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages384To410
                ? onOpenPages384To410()
                : onNavigate('curriculum', 'l-p9-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages384To410
              ? 'Sang tiếp Trang 384 – 410 (TH Bài 114 – Bài 123)'
              : 'Luyện tiếp Phần IX trong Lộ trình 13 Phần'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
