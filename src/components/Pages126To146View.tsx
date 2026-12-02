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
  B30_MINDMAP,
  B30_TABLE1_DE,
  B30_TABLE2_AI,
  B31_EXCEPTIONS,
  B31_MINDMAP,
  B31_STRESS_QUIZ,
  B31_TABLE1_AY,
  B31_TABLE2_AI,
  B32_MINDMAP,
  B32_TABLE1_EN,
  B32_TABLE2_AI,
  B33_MINDMAP,
  B33_PRACTICE_WORDS,
  B34_MINDMAP,
  B34_PRACTICE_WORDS,
  B35_G_QUIZ,
  B35_MINDMAP,
  B35_TABLE1_IC,
  B35_TABLE2_IC,
  B36_PRACTICE_WORDS,
  MindmapBranch126,
  PracticeWord126,
  SimpleWord126,
} from '../data/pages126To146Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages126To146ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages147To167?: () => void;
}

type Chapter126Id =
  | 'p126_128'
  | 'p129_131'
  | 'p132_134'
  | 'p135_137'
  | 'p138_141'
  | 'p142_144'
  | 'p145_146';

const CHAPTERS_126_146: {
  id: Chapter126Id;
  pages: string;
  partLabel: string;
  shortTitle: string;
  fullTitle: string;
}[] = [
  {
    id: 'p126_128',
    pages: 'Trang 126 – 128',
    partLabel: 'Phần III · Bài 30',
    shortTitle: 'Bài 30 · debate–detach',
    fullTitle: 'Bài học 30: Từ 2 âm tiết có tiền tố [de] & Phụ âm [b, ch] (debate – detach)',
  },
  {
    id: 'p129_131',
    pages: 'Trang 129 – 131',
    partLabel: 'Phần III · Bài 31',
    shortTitle: 'Bài 31 · Malaysia–delay',
    fullTitle: 'Bài học 31: Trọng âm & cách đọc Nguyên âm đôi [ay] (Malaysia – delay)',
  },
  {
    id: 'p132_134',
    pages: 'Trang 132 – 134',
    partLabel: 'Phần III · Bài 32',
    shortTitle: 'Bài 32 · engage–enhance',
    fullTitle: 'Bài học 32: Tiền tố [e] / [en] & Phụ âm [c, g] (engage – enhance)',
  },
  {
    id: 'p135_137',
    pages: 'Trang 135 – 137',
    partLabel: 'Phần III · Bài 33',
    shortTitle: 'Bài 33 · emaciate–eradicate',
    fullTitle: 'Bài học 33: Đuôi [ate] & Phụ âm [c] (/ʃ/ vs /k/) (emaciate – eradicate)',
  },
  {
    id: 'p138_141',
    pages: 'Trang 138 – 141',
    partLabel: 'Phần III · Bài 34',
    shortTitle: "Bài 34 · Trọng âm (') & (,)",
    fullTitle: "Bài học 34: Trọng âm chính (') & Trọng âm phụ (,) trong từ dài (aviation – acclamation)",
  },
  {
    id: 'p142_144',
    pages: 'Trang 142 – 144',
    partLabel: 'Phần III · Bài 35',
    shortTitle: 'Bài 35 · gymnastic–ic',
    fullTitle: 'Bài học 35: Đuôi [ic] & Phụ âm [g] (/dʒ/ vs /ɡ/) (gymnastic – grammatical)',
  },
  {
    id: 'p145_146',
    pages: 'Trang 145 – 146',
    partLabel: 'Phần III · Bài 36',
    shortTitle: 'Bài 36 · [al] → /ɔːl/',
    fullTitle: 'Bài học 36: Quy luật [al] đọc là /ɔːl/ (Dấu sắc vs Dấu huyền)',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

interface ContrastSide126 {
  kicker: string;
  word: string;
  ipa: string;
  formula: string;
  reason: string;
  steps: string[];
  vietGuide: string;
  tone: 'blue' | 'red' | 'emerald';
}

function ContrastPairBox({
  pages,
  stressSummary,
  left,
  right,
  bottomNote,
  accent,
}: {
  pages: string;
  stressSummary: string;
  left: ContrastSide126;
  right: ContrastSide126;
  bottomNote?: { title: string; text: string };
  accent: Accent;
}) {
  const renderSide = (side: ContrastSide126) => {
    const toneBox =
      side.tone === 'blue'
        ? 'border-blue-200 bg-blue-50/40'
        : side.tone === 'emerald'
        ? 'border-emerald-200 bg-emerald-50/40'
        : 'border-red-200 bg-red-50/40';
    const toneText =
      side.tone === 'blue'
        ? 'text-blue-700'
        : side.tone === 'emerald'
        ? 'text-emerald-700'
        : 'text-red-700';
    const toneBtn =
      side.tone === 'blue'
        ? 'bg-blue-700 hover:bg-blue-800'
        : side.tone === 'emerald'
        ? 'bg-emerald-700 hover:bg-emerald-800'
        : 'bg-red-700 hover:bg-red-800';
    const toneSlow =
      side.tone === 'blue'
        ? 'border-blue-200 text-blue-800 hover:bg-blue-50'
        : side.tone === 'emerald'
        ? 'border-emerald-200 text-emerald-800 hover:bg-emerald-50'
        : 'border-red-200 text-red-800 hover:bg-red-50';

    return (
      <div className={`rounded-xl border p-4 ${toneBox}`}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className={`text-xs font-bold ${toneText}`}>{side.kicker}</div>
            <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
              <span className="font-display text-3xl font-extrabold text-slate-900">
                {side.word}
              </span>
              <span className={`font-ipa text-lg font-bold ${toneText}`}>{side.ipa}</span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => speakEnglish(side.word, { accent })}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-white transition-colors ${toneBtn}`}
              title={`Nghe ${side.word}`}
            >
              <Volume2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => speakEnglish(side.word, { accent, slow: true })}
              className={`rounded-lg border bg-white px-2 py-1 text-[11px] font-bold transition-colors ${toneSlow}`}
            >
              0.6x
            </button>
          </div>
        </div>

        <div className="mt-2 font-mono text-xs font-bold text-slate-900">{side.formula}</div>
        <p className="mt-1 text-xs leading-relaxed text-slate-700">{side.reason}</p>

        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 pt-2.5 text-xs">
          <span className="text-[11px] font-semibold text-slate-500">Ghép vần:</span>
          {side.steps.map((st, idx) => (
            <span key={st} className="inline-flex items-center gap-1.5">
              <span className="font-ipa font-bold text-slate-900">{st}</span>
              {idx < side.steps.length - 1 && (
                <span className="text-slate-400" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          ))}
        </div>

        <div className="mt-1.5 text-xs text-slate-600">
          Mẹo đọc: <strong className={toneText}>{side.vietGuide}</strong>
        </div>
      </div>
    );
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-3.5">
        <div className="text-xs font-semibold text-slate-500">
          <span className="font-bold text-blue-700">{pages}</span>
          <span className="mx-1.5 text-slate-300">·</span>
          <span>Cặp từ đối chiếu cốt lõi</span>
        </div>
        <p className="mt-1 text-xs font-medium leading-relaxed text-slate-700">{stressSummary}</p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {renderSide(left)}
        {renderSide(right)}
      </div>

      {bottomNote && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 px-4 py-3 text-xs leading-relaxed text-slate-700">
          <strong className="text-emerald-800">{bottomNote.title}:</strong> {bottomNote.text}
        </div>
      )}
    </section>
  );
}

function MindmapPanel126({
  centerWord,
  branches,
  rightSlot,
}: {
  centerWord: string;
  branches: MindmapBranch126[];
  rightSlot: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6">
        <div className="text-xs font-bold text-slate-500">
          Sơ đồ tư duy 4 bước chuẩn sách · Từ khóa {centerWord}
        </div>
        <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex shrink-0 items-center justify-center rounded-xl bg-slate-900 px-4 py-3 font-display text-sm font-extrabold tracking-wide text-white">
            {centerWord}
          </div>
          <div className="flex-1 space-y-2">
            {branches.map((br) => {
              const cardTone =
                br.tone === 'red'
                  ? 'border-red-200 bg-red-50/40'
                  : br.tone === 'amber'
                  ? 'border-amber-200 bg-amber-50/40'
                  : br.tone === 'emerald'
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-blue-200 bg-blue-50/40';
              const labelTone =
                br.tone === 'red'
                  ? 'text-red-700'
                  : br.tone === 'amber'
                  ? 'text-amber-800'
                  : br.tone === 'emerald'
                  ? 'text-emerald-800'
                  : 'text-blue-700';
              return (
                <div key={br.step} className={`rounded-xl border px-3.5 py-2 text-xs ${cardTone}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">{br.step}</span>
                    <span className={`font-ipa font-bold ${labelTone}`}>{br.label}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-slate-700">{br.rule}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6">
        {rightSlot}
      </div>
    </section>
  );
}

function ReflexGrid126({
  title,
  subtitle,
  promptLabel,
  words,
  tableLabels,
  accent,
  onDecodeWord,
}: {
  title: string;
  subtitle: string;
  promptLabel: string;
  words: PracticeWord126[];
  tableLabels: { id: 0 | 1 | 2 | 3; label: string }[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [activeTable, setActiveTable] = useState<0 | 1 | 2 | 3>(tableLabels[0].id);
  const [quizMode, setQuizMode] = useState(true);
  const [picks, setPicks] = useState<Record<string, '/eɪ/' | '/æ/'>>({});
  const [filterSound, setFilterSound] = useState<'all' | '/eɪ/' | '/æ/'>('all');

  const scopedWords = words.filter((w) => (activeTable === 0 ? true : w.table === activeTable));
  const visibleWords = quizMode
    ? scopedWords
    : scopedWords.filter((w) => (filterSound === 'all' ? true : w.sound === filterSound));

  const answeredInScope = scopedWords.filter((w) => Boolean(picks[w.word])).length;
  const correctInScope = scopedWords.filter((w) => picks[w.word] === w.sound).length;

  const handlePick = (word: string, sound: '/eɪ/' | '/æ/') => {
    setPicks((prev) => ({ ...prev, [word]: sound }));
    speakEnglish(word, { accent });
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-bold text-red-700">{title}</div>
          <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {quizMode && answeredInScope > 0 && (
            <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
              Đúng {correctInScope}/{scopedWords.length}
            </span>
          )}
          <button
            type="button"
            onClick={() => setQuizMode((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            {quizMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {quizMode ? 'Hiện toàn bộ IPA' : 'Ẩn IPA để tự đoán'}
          </button>
          {quizMode && answeredInScope > 0 && (
            <button
              type="button"
              onClick={() => setPicks({})}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
          )}
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
        {tableLabels.length > 1 ? (
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {tableLabels.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTable(t.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTable === t.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="text-xs font-semibold text-slate-500">
            Tổng cộng {scopedWords.length} từ thực hành
          </div>
        )}

        {!quizMode && (
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold">
            {(['all', '/eɪ/', '/æ/'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilterSound(f)}
                className={`rounded-md px-2.5 py-1 ${
                  filterSound === f ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                {f === 'all' ? 'Tất cả' : f}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {visibleWords.map((item) => {
          const chosen = picks[item.word];
          const isRight = chosen === item.sound;

          if (!quizMode) {
            return (
              <div
                key={`${item.table}-${item.word}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 transition-colors hover:border-blue-300 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent })}
                      className="text-left font-display text-sm font-extrabold text-slate-900 hover:text-blue-700"
                    >
                      {item.word}
                    </button>
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent })}
                      className="shrink-0 text-slate-400 hover:text-blue-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div
                    className={`mt-0.5 font-ipa text-xs font-bold ${
                      item.sound === '/eɪ/' ? 'text-blue-700' : 'text-red-700'
                    }`}
                  >
                    {item.ipa}
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between gap-1 border-t border-slate-200/60 pt-1.5 text-[10px]">
                  <span className="truncate font-mono text-slate-500">{item.cue}</span>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(item.word)}
                    className="shrink-0 font-bold text-blue-700 hover:underline"
                  >
                    Mở
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div
              key={`${item.table}-${item.word}`}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                chosen
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-red-200 bg-red-50/40'
                  : 'border-slate-200 bg-[#F8FAFC]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-display text-sm font-extrabold text-slate-900">
                  {item.word}
                </span>
                <button
                  type="button"
                  onClick={() => speakEnglish(item.word, { accent })}
                  className="text-slate-400 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {chosen ? (
                <div className="mt-1">
                  <div
                    className={`font-ipa text-xs font-bold ${
                      isRight ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {item.ipa}
                  </div>
                  <div className="font-mono text-[10px] text-slate-500">{item.cue}</div>
                </div>
              ) : (
                <div className="mt-1 text-[10px] text-slate-400">{promptLabel}</div>
              )}

              <div className="mt-2 grid grid-cols-2 gap-1">
                {(['/eɪ/', '/æ/'] as const).map((opt) => {
                  const selected = chosen === opt;
                  let cls = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                  if (selected && opt === item.sound) {
                    cls = 'border-emerald-600 bg-emerald-600 text-white';
                  } else if (selected && opt !== item.sound) {
                    cls = 'border-red-600 bg-red-600 text-white';
                  } else if (chosen && opt === item.sound) {
                    cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handlePick(item.word, opt)}
                      className={`rounded-md border py-1 font-ipa text-xs font-bold transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SimpleWordGrid({
  title,
  subtitle,
  words,
  ipaColor = 'text-blue-700',
  accent,
  onDecodeWord,
}: {
  title: string;
  subtitle: string;
  words: SimpleWord126[];
  ipaColor?: string;
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-3.5">
        <div className="text-xs font-bold text-blue-700">{title}</div>
        <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
        {words.map((item) => (
          <div
            key={item.word}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 transition-colors hover:border-blue-300 hover:bg-white"
          >
            <div>
              <div className="flex items-center justify-between gap-1">
                <button
                  type="button"
                  onClick={() => speakEnglish(item.word, { accent })}
                  className="text-left font-display text-sm font-extrabold text-slate-900 hover:text-blue-700"
                >
                  {item.word}
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish(item.word, { accent })}
                  className="shrink-0 text-slate-400 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className={`mt-0.5 font-ipa text-xs font-bold ${ipaColor}`}>{item.ipa}</div>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-1.5 text-[10px]">
              <span className="truncate font-mono text-slate-500">{item.cue}</span>
              <button
                type="button"
                onClick={() => onDecodeWord(item.word)}
                className="shrink-0 font-bold text-blue-700 hover:underline"
              >
                Mở
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =========================================================================
// MAIN VIEW: TRANG 126 – 146 (7 CHẶNG · BÀI 30 → BÀI 36)
// =========================================================================

export default function Pages126To146View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages147To167,
}: Pages126To146ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter126Id>('p126_128');

  // Bài 30 & 32 tab toggles
  const [b30Tab, setB30Tab] = useState<'de' | 'ai'>('de');
  const [b32Tab, setB32Tab] = useState<'en' | 'ai'>('en');

  // Bài 31 stress quiz + table tab
  const [b31QuizPicks, setB31QuizPicks] = useState<Record<string, number>>({});
  const [b31Tab, setB31Tab] = useState<'ay' | 'ai'>('ay');

  // Bài 35 [g] quiz + table tab
  const [b35GPicks, setB35GPicks] = useState<Record<string, string>>({});
  const [b35Tab, setB35Tab] = useState<1 | 2>(1);

  // Bài 36 [al] stress tone quiz (Sắc vs Huyền) + table tab
  const [b36Table, setB36Table] = useState<0 | 1 | 2>(1);
  const [b36QuizMode, setB36QuizMode] = useState(true);
  const [b36Picks, setB36Picks] = useState<Record<string, 'stressed' | 'unstressed'>>({});

  const chapterIdx = CHAPTERS_126_146.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_126_146[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter126Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const b31Score = B31_STRESS_QUIZ.filter((q) => b31QuizPicks[q.word] === q.correctIdx).length;
  const b35GScore = B35_G_QUIZ.filter((q) => b35GPicks[q.word] === q.correct).length;

  const b36Scoped = B36_PRACTICE_WORDS.filter((w) =>
    b36Table === 0 ? true : w.table === b36Table
  );
  const b36Answered = b36Scoped.filter((w) => Boolean(b36Picks[w.word])).length;
  const b36Correct = b36Scoped.filter((w) => b36Picks[w.word] === w.alTone).length;

  return (
    <div className="space-y-6">
      {/* 7-Stage Stepper (Trang 126 -> Trang 146) */}
      <nav
        aria-label="Chọn chặng từ Trang 126 đến Trang 146"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7"
      >
        {CHAPTERS_126_146.map((ch, idx) => {
          const active = ch.id === activeChapter;
          const done = completedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => goChapter(ch.id)}
              className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span
                  className={`font-mono text-[10px] font-bold ${
                    active ? 'text-blue-300' : 'text-blue-700'
                  }`}
                >
                  {ch.pages}
                </span>
                {done ? (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${active ? 'text-emerald-400' : 'text-emerald-600'}`}
                  />
                ) : (
                  <span className="font-mono text-[10px] font-semibold text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                )}
              </div>
              <div className="mt-1.5 font-display text-xs font-bold leading-snug">
                {ch.shortTitle}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Active Chapter Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4">
        <div>
          <div className="text-xs font-semibold text-slate-500">
            <span className="text-red-700">{currentChapter.pages}</span>
            <span className="mx-1.5 text-slate-300">·</span>
            <span>
              {currentChapter.partLabel} · Chặng {chapterIdx + 1} / 7
            </span>
          </div>
          <h2 className="mt-0.5 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
            {currentChapter.fullTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            isDone
              ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isDone ? 'Đã nắm chắc chặng này' : 'Đánh dấu đã hiểu'}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1 · TRANG 126 – 128: BÀI 30 · debate – detach ([de])        */}
      {/* ================================================================= */}
      {activeChapter === 'p126_128' && (
        <div className="space-y-6">
          <ContrastPairBox
            pages="Trang 126 – 127"
            stressSummary="Quy luật [de]: Từ 2 âm tiết có tiền tố [de] ở đầu → trọng âm (') rơi vào ÂM TIẾT THỨ HAI (debate → nhấn [ba], detach → nhấn [ta]). Tiền tố [de] không nhấn đọc /dɪ/ (thêm dấu huyền)."
            accent={accent}
            left={{
              kicker: 'Trường hợp (1) · [a] đọc là /eɪ/',
              word: 'debate',
              ipa: '/dɪˈbeɪt/',
              formula: '[a] + 1 phụ âm [t] + [e] → /eɪ/',
              reason:
                'Có [de] đầu nên nhấn âm 2. Ở âm 2, [a] + 1 phụ âm [t] + [e] câm cuối → [a] đọc /eɪ/. Phụ âm [b] giữ nguyên.',
              steps: ['/ˈbeɪt/', '/dɪˈbeɪt/'],
              vietGuide: 'đì-bết (thêm dấu huyền ở đì)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trường hợp (2) · [a] đọc là /æ/',
              word: 'detach',
              ipa: '/dɪˈtætʃ/',
              formula: '[a] + [ch] (không có [e]) → /æ/',
              reason:
                'Có [de] đầu nên nhấn âm 2. Không có đuôi [e] mở → [a] đọc /æ/. Phụ âm [ch] đa phần đọc là /tʃ/.',
              steps: ['/ˈtætʃ/', '/dɪˈtætʃ/'],
              vietGuide: 'đì-tát-ch (bật hơi nhẹ /tʃ/ ở cuối)',
              tone: 'red',
            }}
            bottomNote={{
              title: 'Ghi nhớ nhanh Phụ âm [ch] (Trang 127)',
              text: 'Phụ âm [ch] đa phần đọc là /tʃ/ (detach, despatch, chair). Chỉ một số ít từ gốc Hy Lạp thì [ch] đọc là /k/ (như mechanic, stochastic, school, chemistry).',
            }}
          />

          <MindmapPanel126
            centerWord="DEBATE"
            branches={B30_MINDMAP}
            rightSlot={
              <div>
                <div className="text-xs font-bold text-blue-700">
                  So sánh nhanh 2 kiểu đuôi của từ bắt đầu bằng [de]
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Chỉ cần liếc đuôi từ trong 1 giây là đọc chuẩn ngay không cần tra từ điển:
                </p>
                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3">
                    <div className="font-bold text-blue-800">Có [e] câm cuối (1 PA) → /eɪ/</div>
                    <div className="mt-1 text-slate-700">
                      deb<strong>a</strong>s<strong>e</strong> · dec<strong>a</strong>d
                      <strong>e</strong> · def<strong>a</strong>c<strong>e</strong> · defl
                      <strong>a</strong>t<strong>e</strong> · degr<strong>a</strong>d
                      <strong>e</strong> · desc<strong>a</strong>l<strong>e</strong>
                    </div>
                  </div>
                  <div className="rounded-xl border border-red-200 bg-red-50/40 p-3">
                    <div className="font-bold text-red-800">
                      Không có [e] câm (hoặc 2+ PA) → /æ/
                    </div>
                    <div className="mt-1 text-slate-700">
                      det<strong>a</strong>ch · detr<strong>a</strong>ct · dem<strong>a</strong>nd ·
                      dec<strong>a</strong>mp · dec<strong>a</strong>nt · deb<strong>a</strong>g ·
                      desp<strong>a</strong>tch
                    </div>
                  </div>
                </div>
              </div>
            }
          />

          <div className="space-y-4">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB30Tab('de')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b30Tab === 'de' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ① · Tiền tố [de] (20 từ · Tự đoán /eɪ/ vs /æ/)
              </button>
              <button
                type="button"
                onClick={() => setB30Tab('ai')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b30Tab === 'ai' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ② · Ôn tập [ai] → /eɪ/ (20 từ)
              </button>
            </div>

            {b30Tab === 'de' ? (
              <ReflexGrid126
                key="b30-de"
                title="Thực hành Trang 128 · Bảng từ ① (20 từ tiền tố [de])"
                subtitle="Chú ý từ derange (có cụm [ange] Bài 29 → /eɪndʒ/)! Hãy chọn nhanh [a] đọc /eɪ/ hay /æ/:"
                promptLabel="Chọn âm của [a]:"
                words={B30_TABLE1_DE}
                tableLabels={[{ id: 1, label: 'Bảng ① (20 từ)' }]}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            ) : (
              <SimpleWordGrid
                title="Thực hành Trang 128 · Bảng từ ② (20 từ ôn tập [ai] → /eɪ/)"
                subtitle="Tất cả đều chứa [ai] + phụ âm (trừ r) → trọng âm rơi thẳng vào [ai] và đọc /eɪ/."
                words={B30_TABLE2_AI}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 129 – 131: BÀI 31 · Malaysia – delay ([ay])       */}
      {/* ================================================================= */}
      {activeChapter === 'p129_131' && (
        <div className="space-y-6">
          <ContrastPairBox
            pages="Trang 129 – 130"
            stressSummary="Quy luật [ay]: Từ có [ay] → trọng âm (') rơi vào chính [ay], và [ay] LUÔN đọc là /eɪ/. Ngoại trừ: (1) Hậu tố [day] như Monday, Saturday... và (2) Từ 3 âm tiết có [ay] ở cuối từ."
            accent={accent}
            left={{
              kicker: '[ay] nhấn trọng âm → cao & kéo dài /ˈeɪ/',
              word: 'Malaysia',
              ipa: '/məˈleɪ.ʒə/',
              formula: 'Nhấn [lay] · [ma] nhẹ → /mə/',
              reason:
                'Có [ay] ở giữa từ → trọng âm rơi vào [lay] (/ˈleɪ/). Nguyên âm [a] đầu không nhấn đọc nhẹ /ə/ → /mə/.',
              steps: ['/ˈleɪ/', '/ˈleɪ.ʒə/', '/məˈleɪ.ʒə/'],
              vietGuide: 'mờ-lấy-giờ (nhấn sắc kéo dài ở lấy)',
              tone: 'blue',
            }}
            right={{
              kicker: '[ay] cuối từ 2 âm tiết → nhấn thẳng /ˈeɪ/',
              word: 'delay',
              ipa: '/dɪˈleɪ/',
              formula: 'Nhấn [lay] · [de] nhẹ → /dɪ/',
              reason:
                'Trọng âm rơi vào [lay] (/ˈleɪ/). Tiền tố [de] không nhấn trọng âm đọc nhẹ /dɪ/ (thêm dấu huyền vào /ɪ/).',
              steps: ['/ˈleɪ/', '/dɪˈleɪ/'],
              vietGuide: 'đì-lấy (nhấn rõ âm thứ 2)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Bí quyết đọc [ay] không nhấn trọng âm',
              text: 'Dù nhấn hay không nhấn, [ay] vẫn đọc là /eɪ/! Chỉ khác ngữ điệu: nếu nhấn thì đọc cao & kéo dài (/ˈeɪ/), còn không nhấn (như always, essay, Saturday) thì thêm DẤU HUYỀN hạ giọng nhẹ.',
            }}
          />

          <MindmapPanel126
            centerWord="MALAYSIA"
            branches={B31_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  3 Từ ngoại lệ Trang 130 (nhấn âm 1, KHÔNG nhấn [ay])
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Cả 3 từ này có [ay] ở âm 2 nhưng trọng âm lại rơi vào âm 1 → [ay] hạ giọng thêm
                  dấu huyền:
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {B31_EXCEPTIONS.map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="flex flex-col justify-between rounded-xl border border-amber-200 bg-amber-50/50 p-3 text-left hover:border-amber-400"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {ex.word}
                        </span>
                        <Volume2 className="h-3.5 w-3.5 text-amber-700" />
                      </div>
                      <div className="mt-0.5 font-ipa text-sm font-bold text-red-700">{ex.ipa}</div>
                      <div className="mt-1 text-[11px] text-slate-600">{ex.meaning}</div>
                    </button>
                  ))}
                </div>
              </div>
            }
          />

          {/* Interactive 8-word [ay] Stress Quiz */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700">
                  Thử phản xạ Trọng âm Bài 31 (Quy luật [ay] vs Loại trừ & Ngoại lệ)
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Chọn đúng âm tiết được nhấn trọng âm (') trong 8 từ sau:
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {b31Score}/{B31_STRESS_QUIZ.length}
                </span>
                {Object.keys(b31QuizPicks).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setB31QuizPicks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {B31_STRESS_QUIZ.map((q) => {
                const chosen = b31QuizPicks[q.word];
                const answered = chosen !== undefined;
                const isRight = chosen === q.correctIdx;
                return (
                  <div
                    key={q.word}
                    className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                      answered
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-red-200 bg-red-50/40'
                        : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {q.word}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakEnglish(q.word, { accent })}
                          className="text-slate-400 hover:text-blue-700"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-2.5 flex gap-1.5">
                        {q.syllables.map((syl, sIdx) => {
                          const selected = chosen === sIdx;
                          let cls = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                          if (selected && sIdx === q.correctIdx) {
                            cls = 'border-emerald-600 bg-emerald-600 text-white';
                          } else if (selected && sIdx !== q.correctIdx) {
                            cls = 'border-red-600 bg-red-600 text-white';
                          } else if (answered && sIdx === q.correctIdx) {
                            cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
                          }
                          return (
                            <button
                              key={`${q.word}-${sIdx}`}
                              type="button"
                              onClick={() => {
                                setB31QuizPicks((prev) => ({ ...prev, [q.word]: sIdx }));
                                speakEnglish(q.word, { accent });
                              }}
                              className={`flex-1 rounded-lg border px-2 py-1.5 font-mono text-xs font-bold transition-colors ${cls}`}
                            >
                              {syl}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="mt-2.5 border-t border-slate-200/70 pt-2 text-[11px] text-slate-600">
                      {answered ? (
                        <>
                          <span className="font-ipa font-bold text-blue-700">{q.ipa}</span> ·{' '}
                          {q.explain}
                        </>
                      ) : (
                        <span>Chọn âm tiết mang trọng âm</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="space-y-4">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB31Tab('ay')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b31Tab === 'ay' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ① · [ay] → /eɪ/ (24 từ)
              </button>
              <button
                type="button"
                onClick={() => setB31Tab('ai')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b31Tab === 'ai' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ② · Ôn tập [ai] → /eɪ/ (16 từ)
              </button>
            </div>

            {b31Tab === 'ay' ? (
              <SimpleWordGrid
                title="Thực hành Trang 131 · Bảng từ ① (24 từ chứa [ay])"
                subtitle="Bấm nghe từng từ để cảm nhận âm [ay] kéo dài /eɪ/ cực chuẩn!"
                words={B31_TABLE1_AY}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            ) : (
              <SimpleWordGrid
                title="Thực hành Trang 131 · Bảng từ ② (16 từ ôn [ai])"
                subtitle="Ôn lại quy luật [ai] + phụ âm (trừ r) → trọng âm rơi vào chính [ai] và đọc /eɪ/."
                words={B31_TABLE2_AI}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 132 – 134: BÀI 32 · engage – enhance ([e]/[en])   */}
      {/* ================================================================= */}
      {activeChapter === 'p132_134' && (
        <div className="space-y-6">
          <ContrastPairBox
            pages="Trang 132 – 133"
            stressSummary="QL 1: Từ 2 âm tiết có [e] ở đầu → trọng âm (') ở âm tiết thứ 2. · QL 2: Từ 3 âm tiết có [e] + nguyên âm + [ing] → trọng âm (') vẫn ở âm tiết thứ 2 (engaging, enhancing)."
            accent={accent}
            left={{
              kicker: 'Trường hợp (1) · [a] đọc là /eɪ/',
              word: 'engage',
              ipa: '/ɪnˈɡeɪdʒ/',
              formula: '[a] + 1 PA [g] + [e] (hoặc [ing]) → /eɪ/',
              reason:
                'Có [e] ở đầu nên nhấn âm 2. Ở âm 2 có [a] + 1 phụ âm [g] + [e] → /eɪ/. Còn [g]+[e] → /dʒ/, [en] nhẹ → /ɪn/.',
              steps: ['/ˈɡeɪ/', '/ˈɡeɪdʒ/', '/ɪnˈɡeɪdʒ/'],
              vietGuide: 'ìn-gây-ch (g đầu là /ɡ/, g cuối + e thành /dʒ/)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trường hợp (3) · [a] đọc là /æ/',
              word: 'enhance',
              ipa: '/ɪnˈhæns/',
              formula: '[a] + 2 PA [nc] + [e] → /æ/',
              reason:
                'Có 2 phụ âm [n, c] giữa [a] và [e] nên [a] đọc /æ/. Phụ âm [c] đứng trước [e] thuộc nhánh 2 → đọc là /s/!',
              steps: ['/ˈhæn/', '/ˈhæns/', '/ɪnˈhæns/'],
              vietGuide: 'ìn-hán-x (âm [c]+e đọc nhẹ /s/)',
              tone: 'red',
            }}
            bottomNote={{
              title: 'Ôn nhanh Phụ âm [c] & [g] đứng trước [e] (Trang 133)',
              text: 'Nhìn 2 từ song hành cực đẹp: trong engage có [g]+[e] → /dʒ/; trong enhance có [c]+[e] → /s/. Chỉ cần nhớ cặp [e, i, y] làm mềm cả [c] (→ /s/) lẫn [g] (→ /dʒ/)!',
            }}
          />

          <MindmapPanel126
            centerWord="ENGAGE"
            branches={B32_MINDMAP}
            rightSlot={
              <div>
                <div className="text-xs font-bold text-emerald-700">
                  Mở rộng Quy luật 2 (3 âm tiết [e] + NA + [ing])
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Khi thêm đuôi <strong>[ing]</strong> vào các động từ 2 âm tiết mở đầu bằng{' '}
                  <strong>[e]</strong>, trọng âm vẫn giữ nguyên ở âm 2 và nguyên âm [a] giữ nguyên
                  cách đọc:
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
                  {[
                    { w: 'engaging', ipa: '/ɪnˈɡeɪ.dʒɪŋ/', note: 'a + g + ing → /eɪ/' },
                    { w: 'escaping', ipa: '/ɪˈskeɪ.pɪŋ/', note: 'a + p + ing → /eɪ/' },
                    { w: 'enhancing', ipa: '/ɪnˈhæn.sɪŋ/', note: 'a + nc + ing → /æ/' },
                    { w: 'enacting', ipa: '/ɪˈnæk.tɪŋ/', note: 'a + ct + ing → /æ/' },
                  ].map((item) => (
                    <button
                      key={item.w}
                      type="button"
                      onClick={() => speakEnglish(item.w, { accent })}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-left hover:border-blue-300 hover:bg-white"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-extrabold text-slate-900">{item.w}</span>
                        <Volume2 className="h-3.5 w-3.5 text-slate-400" />
                      </div>
                      <div className="mt-0.5 font-ipa font-bold text-blue-700">{item.ipa}</div>
                      <div className="mt-1 font-mono text-[10px] text-slate-500">{item.note}</div>
                    </button>
                  ))}
                </div>
              </div>
            }
          />

          <div className="space-y-4">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB32Tab('en')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b32Tab === 'en' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ① · Tiền tố [e]/[en] (20 từ · Tự đoán /eɪ/ vs /æ/)
              </button>
              <button
                type="button"
                onClick={() => setB32Tab('ai')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b32Tab === 'ai' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ② · Ôn tập [ai] → /eɪ/ (20 từ)
              </button>
            </div>

            {b32Tab === 'en' ? (
              <ReflexGrid126
                key="b32-en"
                title="Thực hành Trang 134 · Bảng từ ① (20 từ mở đầu bằng [e] / [en])"
                subtitle="Đếm phụ âm giữa [a] và [e]: đúng 1 phụ âm + [e] → /eɪ/, còn lại → /æ/!"
                promptLabel="Chọn âm của [a]:"
                words={B32_TABLE1_EN}
                tableLabels={[{ id: 1, label: 'Bảng ① (20 từ)' }]}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            ) : (
              <SimpleWordGrid
                title="Thực hành Trang 134 · Bảng từ ② (20 từ ôn [ai])"
                subtitle="Ghi nhớ thêm từ railway (/ˈreɪl.weɪ/) có cả [ai] lẫn [ay] đều đọc /eɪ/!"
                words={B32_TABLE2_AI}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 135 – 137: BÀI 33 · emaciate – eradicate ([ate])  */}
      {/* ================================================================= */}
      {activeChapter === 'p135_137' && (
        <div className="space-y-6">
          <ContrastPairBox
            pages="Trang 135 – 136"
            stressSummary="Quy luật [ate]: Từ có đuôi [ate] ở cuối (từ 3 âm tiết trở lên) → trọng âm (') luôn CÁCH [ate] MỘT ÂM TIẾT (emaciate → nhấn [ma], eradicate → nhấn [ra])."
            accent={accent}
            left={{
              kicker: 'Trường hợp (1) · [a] đọc /eɪ/ & [c] đọc /ʃ/',
              word: 'emaciate',
              ipa: '/ɪˈmeɪ.ʃi.eɪt/',
              formula: '[a] + 1 PA [c] + [ia] → /eɪ/ · [c]+[ia] → /ʃ/',
              reason:
                'Trọng âm cách [ate] 1 âm → rơi vào [ma]. Có [a]+[c]+[ia] nên [a] → /eɪ/ và [c] → /ʃ/. Động từ [ate] → /eɪt/.',
              steps: ['/ˈmeɪ/', '/ˈmeɪ.ʃi.eɪt/', '/ɪˈmeɪ.ʃi.eɪt/'],
              vietGuide: 'ì-mấy-sì-ệt ([ate] không nhấn đọc nhẹ dấu huyền)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trường hợp (2) · [a] đọc /æ/ & [c] đọc /k/',
              word: 'eradicate',
              ipa: '/ɪˈræ.dɪ.keɪt/',
              formula: '[a] + [d] + [i] (không phải [ia]) → /æ/',
              reason:
                'Trọng âm rơi vào [ra], không có [ia/io] → [a] đọc /æ/. Còn [c] đứng trước [a] thuộc TH còn lại → đọc /k/.',
              steps: ['/ˈræ/', '/ˈræ.dɪ.keɪt/', '/ɪˈræ.dɪ.keɪt/'],
              vietGuide: 'ì-rá-đì-kệt (xóa bỏ tận gốc)',
              tone: 'red',
            }}
            bottomNote={{
              title: 'Mẹo đọc đuôi [ate] cực đắt giá (Trang 136 – 137)',
              text: 'Đuôi [ate] ở Động từ đọc là /eɪt/ (activate, calculate, graduate), còn ở Tính từ / Danh từ lại giảm nhẹ thành /ət/ (accurate /ˈæ.kjʊ.rət/, candidate /ˈkæn.dɪ.dət/, passionate /ˈpæ.ʃə.nət/, adequate /ˈæ.dɪ.kwət/)!',
            }}
          />

          <MindmapPanel126
            centerWord="EMACIATE"
            branches={B33_MINDMAP}
            rightSlot={
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Phân biệt đuôi [ate] Động từ (/eɪt/) vs Tính·Danh từ (/ət/)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Quan sát kỹ 2 nhóm từ xuất hiện ngay trong Bảng thực hành Trang 137:
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3">
                    <div className="font-bold text-blue-800">Động từ → [ate] = /eɪt/</div>
                    <ul className="mt-1.5 space-y-1 font-mono text-[11px] text-slate-700">
                      <li>activate · /ˈæk.tɪ.veɪt/</li>
                      <li>calculate · /ˈkæl.kjʊ.leɪt/</li>
                      <li>navigate · /ˈnæ.vɪ.ɡeɪt/</li>
                      <li>vaccinate · /ˈvæk.sɪ.neɪt/</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3">
                    <div className="font-bold text-amber-800">Tính / Danh từ → [ate] = /ət/</div>
                    <ul className="mt-1.5 space-y-1 font-mono text-[11px] text-slate-700">
                      <li>accurate · /ˈæ.kjʊ.rət/</li>
                      <li>candidate · /ˈkæn.dɪ.dət/</li>
                      <li>passionate · /ˈpæ.ʃə.nət/</li>
                      <li>adequate · /ˈæ.dɪ.kwət/</li>
                    </ul>
                  </div>
                </div>
              </div>
            }
          />

          <ReflexGrid126
            key="b33-ate"
            title="Thực hành Trang 137 · 40 từ đuôi [ate] (Bảng ① & Bảng ②)"
            subtitle="Thử thách tinh mắt: Trong 40 từ này chỉ có ĐÚNG 2 từ [a] đọc /eɪ/ (alienate, aviate) — còn lại 38 từ đọc /æ/ (chú ý ngoại lệ retaliate)!"
            promptLabel="Âm của [a] nhấn:"
            words={B33_PRACTICE_WORDS}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ)' },
              { id: 2, label: 'Bảng ② (20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 138 – 141: BÀI 34 · aviation – acclamation (', ,) */}
      {/* ================================================================= */}
      {activeChapter === 'p138_141' && (
        <div className="space-y-6">
          {/* Interactive 2-Stress Rhythm Banner */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="text-xs font-bold text-amber-300">
              Trang 138 · Khái niệm đột phá cho từ dài 4 – 5 âm tiết
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              Tiếng Anh có 2 loại trọng âm: Trọng âm CHÍNH (') và Trọng âm PHỤ (,)
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Với từ dài có đuôi <strong className="text-white">[io]</strong>: dấu trọng âm{' '}
              <strong className="text-rose-300">CHÍNH (')</strong> đứng ngay trước [io], còn dấu
              trọng âm <strong className="text-sky-300">PHỤ (,)</strong> đứng{' '}
              <strong className="text-amber-300">cách trọng âm chính 1 âm tiết</strong> về phía
              trước. Cả 2 vị trí này đều đọc đầy đủ theo quy luật!
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-extrabold text-white">aviation</span>
                  <button
                    type="button"
                    onClick={() => speakEnglish('aviation', { accent })}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe
                  </button>
                </div>
                <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center font-ipa text-xs">
                  <div className="rounded-lg border border-sky-500/60 bg-sky-500/20 py-2">
                    <div className="text-[10px] text-sky-300">Phụ (,)</div>
                    <div className="font-bold text-white">ˌeɪ</div>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-900/60 py-2">
                    <div className="text-[10px] text-slate-400">Nhẹ</div>
                    <div className="font-bold text-slate-300">vi</div>
                  </div>
                  <div className="rounded-lg border border-rose-500/70 bg-rose-500/20 py-2">
                    <div className="text-[10px] text-rose-300">Chính (')</div>
                    <div className="font-bold text-white">ˈeɪ</div>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-900/60 py-2">
                    <div className="text-[10px] text-slate-400">Nhẹ</div>
                    <div className="font-bold text-slate-300">ʃən</div>
                  </div>
                </div>
                <div className="mt-2 text-[11px] text-slate-300">
                  Cả 2 chữ [a] đều đọc <strong className="text-sky-300">/eɪ/</strong> vì [a1]+v+ia và
                  [a2]+t+io!
                </div>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-extrabold text-white">
                    acclamation
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish('acclamation', { accent })}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-red-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe
                  </button>
                </div>
                <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center font-ipa text-xs">
                  <div className="rounded-lg border border-amber-500/60 bg-amber-500/20 py-2">
                    <div className="text-[10px] text-amber-300">Phụ (,)</div>
                    <div className="font-bold text-white">ˌæ</div>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-900/60 py-2">
                    <div className="text-[10px] text-slate-400">Nhẹ</div>
                    <div className="font-bold text-slate-300">klə</div>
                  </div>
                  <div className="rounded-lg border border-rose-500/70 bg-rose-500/20 py-2">
                    <div className="text-[10px] text-rose-300">Chính (')</div>
                    <div className="font-bold text-white">ˈmeɪ</div>
                  </div>
                  <div className="rounded-lg border border-slate-700 bg-slate-900/60 py-2">
                    <div className="text-[10px] text-slate-400">Nhẹ</div>
                    <div className="font-bold text-slate-300">ʃən</div>
                  </div>
                </div>
                <div className="mt-2 text-[11px] text-slate-300">
                  [a1] phụ đọc <strong className="text-amber-300">/ˌæ/</strong> (có ccl), [a2] chính
                  đọc <strong className="text-sky-300">/ˈeɪ/</strong> ([a]+t+io)!
                </div>
              </div>
            </div>
          </section>

          <MindmapPanel126
            centerWord="AVIATION"
            branches={B34_MINDMAP}
            rightSlot={
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Các bước ghép vần chuẩn Trang 140
                </div>
                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3">
                    <div className="flex items-center justify-between">
                      <strong className="font-display text-sm text-slate-900">aviation</strong>
                      <button
                        type="button"
                        onClick={() => speakEnglish('aviation', { accent, slow: true })}
                        className="rounded-md border border-blue-200 bg-white px-2 py-0.5 text-[11px] font-bold text-blue-700"
                      >
                        Nghe chậm 0.6x
                      </button>
                    </div>
                    <div className="mt-1.5 font-ipa font-bold text-blue-800">
                      /ˈeɪ/ → /ˈeɪ.ʃən/ → /ˌeɪ.vi/ → /ˌeɪ.viˈeɪ.ʃən/
                    </div>
                  </div>
                  <div className="rounded-xl border border-red-200 bg-red-50/40 p-3">
                    <div className="flex items-center justify-between">
                      <strong className="font-display text-sm text-slate-900">acclamation</strong>
                      <button
                        type="button"
                        onClick={() => speakEnglish('acclamation', { accent, slow: true })}
                        className="rounded-md border border-red-200 bg-white px-2 py-0.5 text-[11px] font-bold text-red-700"
                      >
                        Nghe chậm 0.6x
                      </button>
                    </div>
                    <div className="mt-1.5 font-ipa font-bold text-red-800">
                      /ˈmeɪ/ → /ˈmeɪ.ʃən/ → /ˌæ.klə/ → /ˌæ.kləˈmeɪ.ʃən/
                    </div>
                  </div>
                </div>
              </div>
            }
          />

          <ReflexGrid126
            key="b34-ation"
            title="Thực hành Trang 140 – 141 · 45 từ dài (Bảng ① · Bảng ② · Bảng ③)"
            subtitle="Nhiệm vụ săn kho báu: Tất cả 45 từ đều có trọng âm CHÍNH là /ˈeɪ/. Hãy tự đoán xem âm [a] ở TRỌNG ÂM PHỤ (,) đọc là /eɪ/ hay /æ/ (chỉ có 3 từ đọc /ˌeɪ/: alienation, emaciation, radiation)!"
            promptLabel="Âm [a] ở trọng âm PHỤ (,):"
            words={B34_PRACTICE_WORDS}
            tableLabels={[
              { id: 1, label: 'Bảng ① (12 từ)' },
              { id: 2, label: 'Bảng ② (15 từ)' },
              { id: 3, label: 'Bảng ③ (18 từ)' },
              { id: 0, label: 'Tất cả (45 từ)' },
            ]}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 142 – 144: BÀI 35 · gymnastic – grammatical ([ic])*/}
      {/* ================================================================= */}
      {activeChapter === 'p142_144' && (
        <div className="space-y-6">
          <ContrastPairBox
            pages="Trang 142 – 143"
            stressSummary="Quy luật [ic]: Từ có đuôi [ic] (hoặc [ical]) → trọng âm (') luôn rơi vào nguyên âm đứng NGAY TRƯỚC [ic], và nguyên âm [a] đứng trước [ic] LUÔN đọc là /æ/!"
            accent={accent}
            left={{
              kicker: '[a] trước [ic] → /æ/ & [g]+[y] → /dʒ/',
              word: 'gymnastic',
              ipa: '/dʒɪmˈnæs.tɪk/',
              formula: 'Nhấn [na] → /ˈnæs/ · [g]+[y] → /dʒ/',
              reason:
                'Trọng âm rơi ngay trước [ic] là [na]. Không có đuôi /eɪ/ nên [a] đọc /æ/. Phụ âm [g] đứng trước [y] đọc /dʒ/.',
              steps: ['/ˈnæ/', '/ˈnæs.tɪk/', '/dʒɪmˈnæs.tɪk/'],
              vietGuide: 'chìm-nát-tịch (nhấn rõ vào nát)',
              tone: 'blue',
            }}
            right={{
              kicker: '[a] trước [ic] → /æ/ & [g]+[r] → /ɡ/',
              word: 'grammatical',
              ipa: '/ɡrəˈmæ.tɪ.kəl/',
              formula: 'Nhấn [ma] → /ˈmæ/ · [g]+[r] → /ɡ/',
              reason:
                'Trọng âm rơi ngay trước [ic] là [ma] → /ˈmæ/. Phụ âm [g] đứng trước [r] không thuộc [e,i,y] nên giữ nguyên /ɡ/.',
              steps: ['/ˈmæ/', '/ˈmæ.tɪ.kəl/', '/ɡrəˈmæ.tɪ.kəl/'],
              vietGuide: 'grờ-má-tì-cồ ([ical] đọc nhẹ /ɪ.kəl/)',
              tone: 'red',
            }}
            bottomNote={{
              title: 'Ghi nhớ 1 giây cho đuôi [ic]',
              text: 'Hàng trăm tính từ đuôi -ic / -ical có [a] đứng trước (classic, panic, magic, traffic, fantastic, dramatic, elastic...) đều nhấn ngay vào [a] và đọc 100% thành /æ/!',
            }}
          />

          <MindmapPanel126
            centerWord="GYMNASTIC"
            branches={B35_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-bold text-emerald-700">
                    Luyện phản xạ Phụ âm [g] (/dʒ/ vs /ɡ/) · 8 từ Trang 143–144
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                      {b35GScore}/{B35_G_QUIZ.length}
                    </span>
                    {Object.keys(b35GPicks).length > 0 && (
                      <button
                        type="button"
                        onClick={() => setB35GPicks({})}
                        className="text-[11px] font-semibold text-slate-500 hover:text-slate-900"
                      >
                        Làm lại
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {B35_G_QUIZ.map((q) => {
                    const chosen = b35GPicks[q.word];
                    const isRight = chosen === q.correct;
                    return (
                      <div
                        key={q.word}
                        className={`rounded-lg border p-2.5 text-xs ${
                          chosen
                            ? isRight
                              ? 'border-emerald-300 bg-emerald-50/40'
                              : 'border-red-200 bg-red-50/40'
                            : 'border-slate-200 bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <strong className="font-display text-slate-900">{q.word}</strong>
                          <button
                            type="button"
                            onClick={() => speakEnglish(q.word, { accent })}
                            className="text-slate-400 hover:text-blue-700"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-1.5 grid grid-cols-2 gap-1">
                          {(['/dʒ/', '/ɡ/'] as const).map((opt) => {
                            const selected = chosen === opt;
                            let cls = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                            if (selected && opt === q.correct) {
                              cls = 'border-emerald-600 bg-emerald-600 text-white';
                            } else if (selected && opt !== q.correct) {
                              cls = 'border-red-600 bg-red-600 text-white';
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setB35GPicks((prev) => ({ ...prev, [q.word]: opt }));
                                  speakEnglish(q.word, { accent });
                                }}
                                className={`rounded-md border py-1 font-ipa text-xs font-bold ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {chosen && (
                          <div className="mt-1 text-[10px] text-slate-600">
                            <span className="font-ipa font-bold text-blue-700">{q.ipa}</span> ·{' '}
                            {q.explain}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            }
          />

          <div className="space-y-4">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB35Tab(1)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b35Tab === 1 ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ① · Trang 144 (20 từ)
              </button>
              <button
                type="button"
                onClick={() => setB35Tab(2)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b35Tab === 2 ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ② · Trang 144 (19 từ · Chú ý mechanic, stochastic)
              </button>
            </div>

            <SimpleWordGrid
              title={`Thực hành Trang 144 · Bảng từ ${b35Tab === 1 ? '①' : '②'} (Đuôi [ic] / [ical])`}
              subtitle="Trọng âm luôn rơi ngay trước [ic] và [a] đọc là /æ/. Chú ý [ch] gốc Hy Lạp đọc /k/ trong mechanic & stochastic!"
              words={b35Tab === 1 ? B35_TABLE1_IC : B35_TABLE2_IC}
              ipaColor="text-red-700"
              accent={accent}
              onDecodeWord={onDecodeWord}
            />
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 145 – 146: BÀI 36 · QUY LUẬT [al] ĐỌC LÀ /ɔːl/    */}
      {/* ================================================================= */}
      {activeChapter === 'p145_146' && (
        <div className="space-y-6">
          <ContrastPairBox
            pages="Trang 145"
            stressSummary="Quy luật [al] → /ɔːl/: Phần lớn các từ có [al] + PHỤ ÂM (ball, bald, also, always, falsetto) hoặc [al] ở CUỐI TỪ (all, appal, bengal) thì [al] đọc là /ɔːl/!"
            accent={accent}
            left={{
              kicker: '[al] NHẤN trọng âm → Kéo dài / Dấu sắc (/ˈɔːl/)',
              word: 'also',
              ipa: '/ˈɔːl.səʊ/',
              formula: 'Trọng âm rơi vào [al] → thêm dấu sắc / kéo dài',
              reason:
                '[al] đứng trước phụ âm [s] và mang trọng âm nên đọc kéo dài /ˈɔːl/ có độ vang rõ ràng.',
              steps: ['/ˈɔːl/', '/ˈɔːl.səʊ/'],
              vietGuide: 'ó-lờ-sầu (đọc mạnh & kéo dài ở /ɔːl/)',
              tone: 'blue',
            }}
            right={{
              kicker: '[al] KHÔNG nhấn trọng âm → Thêm Dấu huyền (/ɔːl/)',
              word: 'falsetto',
              ipa: '/fɔːlˈse.təʊ/',
              formula: 'Trọng âm rơi vào [e] → [al] thêm dấu huyền',
              reason:
                '[al] vẫn đọc là /ɔːl/, nhưng vì trọng âm rơi vào âm [se] phía sau nên [fal] hạ giọng thêm dấu huyền!',
              steps: ['/ˈse.təʊ/', '/fɔːlˈse.təʊ/'],
              vietGuide: 'phò-lờ-sé-tầu (tương tự alright, although, already)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Lưu ý tinh tế trên Trang 146',
              text: 'Trong chalk /tʃɔːk/ (phấn viết bảng), chữ [l] đứng trước [k] bị câm nhưng [a] vẫn giữ âm dài /ɔː/. Các từ có [c]+a/o (call, caldron, cobalt, falcon) đều áp dụng phụ âm [c] → /k/!',
            }}
          />

          {/* 40-Word Interactive Practice Arena: Stressed (Dấu sắc) vs Unstressed (Dấu huyền) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700">
                  Thực hành Trang 146 · 40 từ [al] → /ɔːl/ (Bảng ① & Bảng ②)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  {b36QuizMode
                    ? 'Chế độ Tự phản xạ ngữ điệu: Đoán xem [al] trong mỗi từ được NHẤN (dấu sắc / kéo dài) hay KHÔNG NHẤN (thêm dấu huyền)!'
                    : 'Chế độ Đọc & Nghe: Xem đầy đủ phiên âm IPA của cả 40 từ chuẩn sách và bấm nghe từng từ.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {b36QuizMode && b36Answered > 0 && (
                  <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                    Đúng {b36Correct}/{b36Scoped.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setB36QuizMode((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                >
                  {b36QuizMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {b36QuizMode ? 'Hiện toàn bộ IPA' : 'Ẩn IPA để tự đoán'}
                </button>
                {b36QuizMode && b36Answered > 0 && (
                  <button
                    type="button"
                    onClick={() => setB36Picks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-3.5 inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {([
                { id: 1 as const, label: 'Bảng ① (20 từ)' },
                { id: 2 as const, label: 'Bảng ② (20 từ)' },
                { id: 0 as const, label: 'Tất cả (40 từ)' },
              ]).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setB36Table(t.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b36Table === t.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
              {b36Scoped.map((item) => {
                const chosen = b36Picks[item.word];
                const isRight = chosen === item.alTone;

                if (!b36QuizMode) {
                  return (
                    <div
                      key={item.word}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 transition-colors hover:border-blue-300 hover:bg-white"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.word, { accent })}
                            className="text-left font-display text-sm font-extrabold text-slate-900 hover:text-blue-700"
                          >
                            {item.word}
                          </button>
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.word, { accent })}
                            className="text-slate-400 hover:text-blue-700"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div
                          className={`mt-0.5 font-ipa text-xs font-bold ${
                            item.alTone === 'stressed' ? 'text-blue-700' : 'text-emerald-700'
                          }`}
                        >
                          {item.ipa}
                        </div>
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-1.5 text-[10px]">
                        <span className="truncate font-mono text-slate-500">{item.cue}</span>
                        <button
                          type="button"
                          onClick={() => onDecodeWord(item.word)}
                          className="shrink-0 font-bold text-blue-700 hover:underline"
                        >
                          Mở
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={item.word}
                    className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                      chosen
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-red-200 bg-red-50/40'
                        : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-sm font-extrabold text-slate-900">
                        {item.word}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="text-slate-400 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {chosen ? (
                      <div className="mt-1">
                        <div
                          className={`font-ipa text-xs font-bold ${
                            isRight ? 'text-emerald-700' : 'text-red-700'
                          }`}
                        >
                          {item.ipa}
                        </div>
                        <div className="font-mono text-[10px] text-slate-500">{item.cue}</div>
                      </div>
                    ) : (
                      <div className="mt-1 text-[10px] text-slate-400">Âm [al] thêm dấu gì?</div>
                    )}

                    <div className="mt-2 grid grid-cols-2 gap-1">
                      {([
                        { id: 'stressed' as const, label: 'Nhấn (Sắc)' },
                        { id: 'unstressed' as const, label: 'Nhẹ (Huyền)' },
                      ]).map((opt) => {
                        const selected = chosen === opt.id;
                        let cls = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                        if (selected && opt.id === item.alTone) {
                          cls = 'border-emerald-600 bg-emerald-600 text-white';
                        } else if (selected && opt.id !== item.alTone) {
                          cls = 'border-red-600 bg-red-600 text-white';
                        } else if (chosen && opt.id === item.alTone) {
                          cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
                        }
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setB36Picks((prev) => ({ ...prev, [item.word]: opt.id }));
                              speakEnglish(item.word, { accent });
                            }}
                            className={`rounded-md border py-1 text-[10px] font-bold transition-colors ${cls}`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Grand Synthesis Card: Trang 126 - 146 (Bài 30 -> Bài 36) */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Bản đồ nhớ trọn 7 Bài (Trang 126 – 146 · Bài 30 → Bài 36)
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              Tóm tắt 10 giây toàn bộ dấu hiệu Trọng âm & Đọc Nguyên âm [a]
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-sky-300">Tiền tố [de] · [e/en]</div>
                <div className="mt-1 text-slate-200">
                  Từ 2 âm tiết → nhấn âm 2. Có [a]+1 PA+[e] → /eɪ/, còn lại → /æ/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-amber-300">Đuôi [ay] & [ate]</div>
                <div className="mt-1 text-slate-200">
                  [ay] nhấn chính nó → /eɪ/ (trừ always, essay, ashtray). [ate] nhấn cách 1 âm.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-rose-300">Trọng âm (') & (,) · [ic]</div>
                <div className="mt-1 text-slate-200">
                  Từ dài [io]: (') trước [io], (,) cách 1 âm. Trước [ic]: [a] luôn đọc /æ/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-emerald-300">Quy luật mới [al] → /ɔːl/</div>
                <div className="mt-1 text-slate-200">
                  [al] + phụ âm hoặc cuối từ → /ɔːl/ (nhấn thêm sắc, nhẹ thêm huyền).
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Bottom Prev / Next Chapter Bar */}
      <div className="flex items-center justify-between border-t border-slate-200 pt-5">
        <button
          type="button"
          disabled={chapterIdx <= 0}
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_126_146[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/7)
        </span>

        {chapterIdx < CHAPTERS_126_146.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_126_146[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_126_146[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages147To167
                ? onOpenPages147To167()
                : onNavigate('curriculum', 'l-p3-2')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages147To167
              ? 'Học tiếp Trang 147 – 167 (Bài 37 – 43)'
              : 'Luyện tiếp trong Lộ trình 13 Phần'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
