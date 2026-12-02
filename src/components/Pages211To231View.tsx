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
  B58_CONSONANT_N_BRANCHES,
  B58_EXCEPTIONS,
  B58_MINDMAP,
  B58_PRACTICE_WORDS,
  B59_PRACTICE_WORDS,
  B60_MINDMAP,
  B60_PRACTICE_WORDS,
  B61_MINDMAP,
  B61_PRACTICE_WORDS,
  B62_MINDMAP,
  B62_PRACTICE_WORDS,
  B63_CONSONANT_C_BRANCHES,
  B63_MINDMAP,
  B63_PRACTICE_WORDS,
  B64_MINDMAP,
  B64_PRACTICE_WORDS,
  ConsonantBranch211,
  IA_IE_IO_IU_BRANCHES,
  IClusterWord,
  MindmapBranch211,
  PART_V_RAPID_QUIZ,
  SimpleWord211,
  VowelIReflexWord,
} from '../data/pages211To231Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages211To231ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages232To252?: () => void;
}

type Chapter211Id =
  | 'p211_214'
  | 'p215_216'
  | 'p217_219'
  | 'p220_222'
  | 'p223_225'
  | 'p226_228'
  | 'p229_231';

const CHAPTERS_211_231: {
  id: Chapter211Id;
  pages: string;
  shortTitle: string;
  title: string;
  goal: string;
}[] = [
  {
    id: 'p211_214',
    pages: 'Trang 211–214',
    shortTitle: 'Bài 58: driving – drinking',
    title: 'Mở khóa Phần V & Bài 58: [i] + 1 PA + [ing] (/aɪ/ vs /ɪ/) & Phụ âm [n]',
    goal: 'Nắm 2 cách đọc của [i] trước [ing], sơ đồ 3 nhánh phụ âm [n] (/ŋ/ vs /n/), 2 ngoại lệ giving/living và thực hành 40 từ.',
  },
  {
    id: 'p215_216',
    pages: 'Trang 215–216',
    shortTitle: 'Bài 59: bride – bridge',
    title: 'Bài học 59: [i] + 1 PA + [e] (/aɪ/ vs /ɪ/) & Quy luật [dge] → /dʒ/',
    goal: 'Phản xạ nhìn là đọc đúng 40 từ đối chiếu /aɪ/ (bike, bride, guide) vs /ɪ/ (since, bridge, blink, crypt, gym).',
  },
  {
    id: 'p217_219',
    pages: 'Trang 217–219',
    shortTitle: 'Bài 60: edition – opinion',
    title: 'Bài học 60: [i] trước [io] luôn đọc /ɪ/ & Sơ đồ [ia, ie, io, iu]',
    goal: 'Đặt trọng âm ngay trước [io], phân biệt [s, g, c, t] + [io] → /ə/ (edition) vs PA khác + [io] → /i.ə/ (opinion) qua 40 từ.',
  },
  {
    id: 'p220_222',
    pages: 'Trang 220–222',
    shortTitle: 'Bài 61: official – familiar',
    title: 'Bài học 61: Đuôi [ia] (/ə/ vs /i.ə/), [c]+ia → /ʃ/ & Ôn [ing]',
    goal: 'Làm chủ 24 từ [ia] (official, magician vs familiar, brilliant) và ôn 16 từ [i] + 1 PA + [ing] đọc /aɪ/.',
  },
  {
    id: 'p223_225',
    pages: 'Trang 223–225',
    shortTitle: 'Bài 62: efficient – recipient',
    title: 'Bài học 62: Đuôi [ien] (/ʃənt/ vs /pi.ənt/) & Ôn 2 dạng đuôi [ate]',
    goal: 'Phân biệt [c]+ie → /ʃə/ (efficient) vs [c]+i → /s/ + [ie]→/i.ə/ (recipient), và 2 cách đọc đuôi -ate (/ət/ vs /eɪt/).',
  },
  {
    id: 'p226_228',
    pages: 'Trang 226–228',
    shortTitle: 'Bài 63: facility – frigidity',
    title: 'Bài học 63: Đuôi [ty] (cách 1 âm), [c]→/s/ vs [g]→/dʒ/ & 40 từ -ity',
    goal: 'Nhấn cách [ty] 1 âm, ôn sơ đồ 4 âm của [c], phân biệt agility (/dʒ/) vs dignity (/ɡ/) và 7 từ có trọng âm phụ (,).',
  },
  {
    id: 'p229_231',
    pages: 'Trang 229–231',
    shortTitle: 'Bài 64: pacific – fantastic',
    title: 'Bài học 64: Đuôi [ic] (nhấn ngay trước), [i] vs [a] & Tổng kết Phần V',
    goal: 'Đối chiếu pacific (/ɪ/) vs fantastic (/æ/), thực hành 40 từ [ic/ical, ate, io] và kiểm tra nhanh 7 quy luật Phần V.',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

interface ContrastSide {
  kicker: string;
  word: string;
  ipa: string;
  formula: string;
  reason: string;
  steps: string[];
  vietGuide: string;
  tone: 'blue' | 'amber' | 'emerald';
}

function ContrastPairBox211({
  pages,
  stressSummary,
  left,
  right,
  accent,
  bottomNote,
}: {
  pages: string;
  stressSummary: string;
  left: ContrastSide;
  right: ContrastSide;
  accent: Accent;
  bottomNote?: { title: string; text: string };
}) {
  const toneBox = (tone: ContrastSide['tone']) => {
    if (tone === 'blue') return 'border-blue-200 bg-blue-50/45';
    if (tone === 'emerald') return 'border-emerald-200 bg-emerald-50/45';
    return 'border-amber-200 bg-amber-50/45';
  };
  const toneKicker = (tone: ContrastSide['tone']) => {
    if (tone === 'blue') return 'text-blue-700';
    if (tone === 'emerald') return 'text-emerald-700';
    return 'text-amber-800';
  };
  const toneFormula = (tone: ContrastSide['tone']) => {
    if (tone === 'blue') return 'border-blue-200 bg-white text-blue-900';
    if (tone === 'emerald') return 'border-emerald-200 bg-white text-emerald-900';
    return 'border-amber-200 bg-white text-amber-900';
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-4">
        <div className="text-xs font-bold text-blue-700">{pages}</div>
        <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
          Cặp từ mẫu đối chiếu trực quan
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{stressSummary}</p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {[left, right].map((side) => (
          <div
            key={side.word}
            className={`flex flex-col justify-between rounded-xl border p-4 ${toneBox(side.tone)}`}
          >
            <div>
              <div className={`text-xs font-bold ${toneKicker(side.tone)}`}>{side.kicker}</div>
              <div className="mt-2 flex items-start justify-between gap-3">
                <div>
                  <div className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
                    {side.word}
                  </div>
                  <div className="mt-0.5 font-ipa text-base font-bold text-red-700">{side.ipa}</div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakEnglish(side.word, { accent })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 whitespace-nowrap"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(side.word, { accent, slow: true })}
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-blue-400 hover:text-blue-700 whitespace-nowrap"
                  >
                    Chậm
                  </button>
                </div>
              </div>

              <div
                className={`mt-3 rounded-lg border px-3 py-2 text-xs font-semibold ${toneFormula(side.tone)}`}
              >
                {side.formula}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-700">{side.reason}</p>
            </div>

            <div className="mt-4 border-t border-slate-200/70 pt-3">
              <div className="text-[11px] font-semibold text-slate-500">
                Ghép âm từng bước (nhấn để nghe):
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                {side.steps.map((st, idx) => (
                  <div key={st} className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(side.word, { accent, slow: idx < side.steps.length - 1 })
                      }
                      className={`rounded-md border px-2 py-1 font-ipa text-xs font-bold transition-colors ${
                        idx === side.steps.length - 1
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400'
                      }`}
                    >
                      {st}
                    </button>
                    {idx < side.steps.length - 1 && (
                      <span className="text-xs font-bold text-slate-400">→</span>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-2 text-xs text-slate-600">
                Mẹo đọc tiếng Việt:{' '}
                <strong className="font-semibold text-slate-900">{side.vietGuide}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      {bottomNote && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
          <strong className="font-bold text-slate-900">{bottomNote.title}: </strong>
          {bottomNote.text}
        </div>
      )}
    </section>
  );
}

function MindmapPanel211({
  centerWord,
  branches,
  rightSlot,
}: {
  centerWord: string;
  branches: MindmapBranch211[];
  rightSlot?: React.ReactNode;
}) {
  const badgeColor = (tone: MindmapBranch211['tone']) => {
    if (tone === 'red') return 'border-rose-200 bg-rose-50 text-rose-800';
    if (tone === 'amber') return 'border-amber-200 bg-amber-50 text-amber-800';
    if (tone === 'emerald') return 'border-emerald-200 bg-emerald-50 text-emerald-800';
    return 'border-purple-200 bg-purple-50 text-purple-800';
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className={`grid grid-cols-1 gap-6 ${rightSlot ? 'lg:grid-cols-12' : ''}`}>
        <div className={rightSlot ? 'lg:col-span-7' : ''}>
          <div className="text-xs font-bold text-slate-500">Sơ đồ tư duy 4 bước đánh vần</div>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex shrink-0 items-center justify-center rounded-xl border-2 border-slate-900 bg-slate-900 px-5 py-4 text-center font-display text-lg font-extrabold tracking-wide text-white sm:w-40">
              {centerWord}
            </div>
            <div className="flex-1 space-y-2.5">
              {branches.map((b) => (
                <div
                  key={b.index}
                  className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 sm:flex-row sm:items-center sm:gap-3"
                >
                  <span
                    className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-xs font-bold whitespace-nowrap ${badgeColor(b.tone)}`}
                  >
                    {b.index}. {b.label}
                  </span>
                  <span className="text-xs leading-snug text-slate-700">{b.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {rightSlot && (
          <div className="border-t border-slate-100 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            {rightSlot}
          </div>
        )}
      </div>
    </section>
  );
}

function BranchExplorer211({
  kicker,
  heading,
  branches,
  accent,
}: {
  kicker: string;
  heading: string;
  branches: ConsonantBranch211[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === selectedId) ?? branches[0];

  const toneActive = (tone: ConsonantBranch211['tone']) => {
    if (tone === 'red') return 'border-rose-500 bg-rose-50 text-rose-900';
    if (tone === 'amber') return 'border-amber-500 bg-amber-50 text-amber-900';
    if (tone === 'emerald') return 'border-emerald-500 bg-emerald-50 text-emerald-900';
    return 'border-purple-500 bg-purple-50 text-purple-900';
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-3.5">
        <div className="text-xs font-bold text-blue-700">{kicker}</div>
        <h3 className="mt-1 font-display text-base font-extrabold text-slate-900 sm:text-lg">
          {heading}
        </h3>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {branches.map((b) => {
          const active = b.id === current.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? toneActive(b.tone)
                  : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="text-[11px] font-bold opacity-80">Nhánh {b.num}</div>
              <div className="mt-1 font-ipa text-xl font-extrabold">{b.sound}</div>
              <div className="mt-1.5 text-xs leading-snug opacity-90">{b.rule}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold text-slate-900">
            Nhánh {current.num} · Âm <span className="font-ipa text-red-700">{current.sound}</span>:{' '}
            <span className="font-medium text-slate-700">{current.rule}</span>
          </div>
          <span className="text-[11px] text-slate-500">Bấm vào từng từ để nghe phát âm</span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {current.examples.map((ex) => (
            <button
              key={ex.word}
              type="button"
              onClick={() => speakEnglish(ex.word, { accent })}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-left hover:border-blue-400"
            >
              <div>
                <div className="font-display text-sm font-extrabold text-slate-900">{ex.word}</div>
                <div className="font-ipa text-xs font-bold text-red-700">{ex.ipa}</div>
                {ex.note && <div className="mt-0.5 text-[11px] text-slate-500">{ex.note}</div>}
              </div>
              <Volume2 className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// Practice Grid with interactive /aɪ/ vs /ɪ/ Reflex Mode (Bài 58 & Bài 59)
function VowelIPracticeGrid({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
  enableReflexQuiz = false,
}: {
  title: string;
  subtitle: string;
  words: VowelIReflexWord[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels: { id: 0 | 1 | 2; label: string }[];
  enableReflexQuiz?: boolean;
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2>(enableReflexQuiz ? 0 : 1);
  const [hideIpa, setHideIpa] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [picks, setPicks] = useState<Record<string, 'ai' | 'i'>>({});

  const visible = tableFilter === 0 ? words : words.filter((w) => w.table === tableFilter);
  const answeredCount = Object.keys(picks).length;
  const correctCount = Object.entries(picks).filter(([w, p]) => {
    const item = words.find((x) => x.word === w);
    return item && item.sound === p;
  }).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {tableLabels.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTableFilter(t.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  tableFilter === t.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {enableReflexQuiz ? (
            <button
              type="button"
              onClick={() => {
                setQuizMode((v) => !v);
                setPicks({});
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                quizMode
                  ? 'border-blue-600 bg-blue-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {quizMode ? 'Đang tự đoán /aɪ/ vs /ɪ/' : 'Chế độ tự đoán /aɪ/ vs /ɪ/'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setHideIpa((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              {hideIpa ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {hideIpa ? 'Hiện phiên âm' : 'Che phiên âm tự đọc'}
            </button>
          )}
        </div>
      </div>

      {quizMode && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/60 px-3.5 py-2.5 text-xs">
          <span className="font-medium text-blue-900">
            Nhìn cấu trúc mặt chữ rồi chọn nhanh: <strong>[i] + 1 PA + [e] → /aɪ/</strong> hay{' '}
            <strong>còn lại → /ɪ/</strong>!
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-emerald-700 tabular-nums">
              Đúng {correctCount}/{answeredCount || visible.length}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setPicks({})}
                className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3 w-3" />
                Làm lại
              </button>
            )}
          </div>
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => {
          const picked = picks[item.word];
          const answered = Boolean(picked);
          const isRight = picked === item.sound;

          return (
            <div
              key={item.word}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                quizMode && answered
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-rose-300 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50/40 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-base font-extrabold text-slate-900">
                      {item.word}
                    </span>
                    {!quizMode && (
                      <span
                        className={`font-ipa text-[11px] font-bold ${
                          item.sound === 'ai' ? 'text-blue-700' : 'text-amber-700'
                        }`}
                      >
                        {item.sound === 'ai' ? '/aɪ/' : '/ɪ/'}
                      </span>
                    )}
                  </div>
                  {(!quizMode && !hideIpa) || (quizMode && answered) ? (
                    <div className="mt-0.5 font-ipa text-xs font-bold text-red-700">{item.ipa}</div>
                  ) : (
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {quizMode ? 'Chọn /aɪ/ hay /ɪ/ bên dưới' : 'Đang ẩn phiên âm'}
                    </div>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.word, { accent })}
                    title="Nghe phát âm"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(item.word)}
                    title="Mở trong phòng Giải mã từ"
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-blue-400 hover:text-blue-700 whitespace-nowrap"
                  >
                    Giải mã
                  </button>
                </div>
              </div>

              {quizMode ? (
                <div className="mt-2.5">
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: 'ai', label: '/aɪ/' },
                        { id: 'i', label: '/ɪ/' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPicks((prev) => ({ ...prev, [item.word]: opt.id }));
                          speakEnglish(item.word, { accent });
                        }}
                        className={`rounded-lg border px-2 py-1 font-ipa text-xs font-bold transition-colors ${
                          answered && item.sound === opt.id
                            ? 'border-emerald-500 bg-emerald-600 text-white'
                            : picked === opt.id && !isRight
                            ? 'border-rose-400 bg-rose-600 text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <div className="mt-1.5 text-[11px] text-slate-600">
                      {item.ruleHint}
                      {item.note ? ` · ${item.note}` : ''}
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-slate-100 pt-1.5 text-[11px] text-slate-500">
                  <span>{item.ruleHint}</span>
                  {item.note && <span className="font-semibold text-blue-700">{item.note}</span>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Practice Grid for [io], [ia], [ien] & [-ate] (Bài 60, 61, 62)
function ClusterPracticeGrid({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
}: {
  title: string;
  subtitle: string;
  words: IClusterWord[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels: { id: 0 | 1 | 2; label: string }[];
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2>(1);
  const [hideIpa, setHideIpa] = useState(false);

  const visible = tableFilter === 0 ? words : words.filter((w) => w.table === tableFilter);

  const clusterLabel = (t: IClusterWord['clusterType']) => {
    switch (t) {
      case 'schwa':
        return { text: '[s,g,c,t] → /ə/', color: 'text-blue-700' };
      case 'ia_long':
        return { text: 'PA khác → /i.ə/', color: 'text-amber-700' };
      case 'ai_review':
        return { text: 'Ôn [i]+1 PA+[ing] → /aɪ/', color: 'text-emerald-700' };
      case 'ate_adj':
        return { text: 'Tính/Danh từ → /ət/', color: 'text-purple-700' };
      case 'ate_verb':
        return { text: 'Động từ → /eɪt/', color: 'text-emerald-700' };
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {tableLabels.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTableFilter(t.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  tableFilter === t.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setHideIpa((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            {hideIpa ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {hideIpa ? 'Hiện phiên âm' : 'Che phiên âm tự đọc'}
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => {
          const cleanWord = item.word.replace(/\s*\(.*?\)\s*/g, '');
          const tag = clusterLabel(item.clusterType);
          return (
            <div
              key={item.word}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/40 p-3 hover:border-slate-300 hover:bg-white"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-display text-base font-extrabold text-slate-900">
                    {item.word}
                  </div>
                  {!hideIpa ? (
                    <div className="mt-0.5 font-ipa text-xs font-bold text-red-700">{item.ipa}</div>
                  ) : (
                    <div className="mt-0.5 text-[11px] text-slate-400">Đang ẩn phiên âm</div>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => speakEnglish(cleanWord, { accent })}
                    title="Nghe phát âm"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(cleanWord)}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-blue-400 hover:text-blue-700 whitespace-nowrap"
                  >
                    Giải mã
                  </button>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-slate-100 pt-1.5 text-[11px]">
                <span className={`font-semibold ${tag.color}`}>{tag.text}</span>
                {item.note && <span className="text-slate-500">{item.note}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Simple Word Grid (Bài 63 & Bài 64) with optional secondary stress filter
function SimpleWordGrid211({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
  showSecondaryFilter = false,
}: {
  title: string;
  subtitle: string;
  words: SimpleWord211[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels: { id: 0 | 1 | 2 | 3; label: string }[];
  showSecondaryFilter?: boolean;
}) {
  const [filter, setFilter] = useState<0 | 1 | 2 | 3>(1);
  const [hideIpa, setHideIpa] = useState(false);

  const visible =
    filter === 0
      ? words
      : filter === 3
      ? words.filter((w) => w.hasSecondaryStress)
      : words.filter((w) => w.table === filter);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {tableLabels.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  filter === t.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
            {showSecondaryFilter && (
              <button
                type="button"
                onClick={() => setFilter(3)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  filter === 3
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-700 hover:bg-blue-50'
                }`}
              >
                7 từ có Trọng âm phụ (,)
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setHideIpa((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            {hideIpa ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {hideIpa ? 'Hiện phiên âm' : 'Che phiên âm tự đọc'}
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => (
          <div
            key={item.word}
            className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
              item.hasSecondaryStress
                ? 'border-blue-200 bg-blue-50/35 hover:border-blue-400'
                : 'border-slate-200 bg-slate-50/40 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="font-display text-base font-extrabold text-slate-900">
                  {item.word}
                </div>
                {!hideIpa ? (
                  <div className="mt-0.5 font-ipa text-xs font-bold text-red-700">{item.ipa}</div>
                ) : (
                  <div className="mt-0.5 text-[11px] text-slate-400">Đang ẩn phiên âm</div>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => speakEnglish(item.word, { accent })}
                  title="Nghe phát âm"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDecodeWord(item.word)}
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-blue-400 hover:text-blue-700 whitespace-nowrap"
                >
                  Giải mã
                </button>
              </div>
            </div>

            {item.note && (
              <div className="mt-2 border-t border-slate-100 pt-1.5 text-[11px] font-medium text-blue-700">
                {item.note}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// =========================================================================
// MAIN VIEW COMPONENT
// =========================================================================

export default function Pages211To231View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages232To252,
}: Pages211To231ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter211Id>('p211_214');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_211_231.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_211_231[chapterIdx];
  const isCompleted = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter211Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const rapidScore = PART_V_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;

  return (
    <div className="space-y-6">
      {/* Chapter Stepper Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div>
            <div className="text-xs font-bold text-blue-700">
              PHẦN V · Nguyên âm [i] · 7 chặng trực quan (Trang 211 – 231)
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              Hoàn thành{' '}
              <strong className="font-mono text-emerald-700 tabular-nums">
                {completedChapters.length}/{CHAPTERS_211_231.length}
              </strong>{' '}
              chặng trong cụm trang này.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleChapter(activeChapter)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
              isCompleted
                ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? 'Đã nắm vững chặng này' : 'Đánh dấu đã nắm chặng này'}
          </button>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {CHAPTERS_211_231.map((ch, idx) => {
            const active = ch.id === activeChapter;
            const done = completedChapters.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => goChapter(ch.id)}
                className={`flex flex-col items-start rounded-xl border p-3 text-left transition-colors ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : done
                    ? 'border-emerald-200 bg-emerald-50/50 text-slate-800 hover:border-emerald-400'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1 text-[11px] font-mono tabular-nums opacity-80">
                  <span>
                    {idx + 1}. {ch.pages}
                  </span>
                  {done && (
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-emerald-300' : 'text-emerald-600'}`}
                    />
                  )}
                </div>
                <div className="mt-1 line-clamp-2 text-xs font-bold leading-snug">
                  {ch.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
          <div className="font-display text-base font-extrabold text-slate-900">
            {currentChapter.title}
          </div>
          <p className="mt-0.5 text-xs text-slate-600">{currentChapter.goal}</p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* CHẶNG 1 · TRANG 211 – 214 · MỞ KHÓA PHẦN V & BÀI 58               */}
      {/* ================================================================= */}
      {activeChapter === 'p211_214' && (
        <div className="space-y-6">
          {/* Part V Opening Visual Banner (Trang 211) */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs font-bold text-emerald-300">
                  TRANG 211 · KHỞI ĐỘNG PHẦN V
                </div>
                <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Quy luật nhận dạng cách đọc Nguyên âm [i]
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Khi nhận trọng âm <strong className="text-white">(&apos;)</strong>, nguyên âm{' '}
                  <strong className="text-white">[i]</strong> chỉ xoay quanh{' '}
                  <strong className="text-emerald-300">2 cách đọc cốt lõi</strong>: mở miệng rộng{' '}
                  <span className="font-ipa font-bold text-blue-300">/aɪ/</span> hoặc bật ngắn gọn{' '}
                  <span className="font-ipa font-bold text-amber-300">/ɪ/</span>. Chỉ cần nhìn đúng
                  đuôi đứng sau [i] là đọc chuẩn 99% từ điển!
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                <button
                  type="button"
                  onClick={() => speakEnglish('driving', { accent })}
                  className="rounded-xl border border-blue-400/40 bg-blue-950/60 p-4 text-left hover:border-blue-300"
                >
                  <div className="font-ipa text-2xl font-extrabold text-blue-300">/aɪ/</div>
                  <div className="mt-1 text-xs font-bold text-white">
                    [i] + 1 PA (trừ R) + [e, ing]
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-300">
                    <span>driving · bride</span>
                    <Volume2 className="h-3.5 w-3.5 text-blue-300" />
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish('drinking', { accent })}
                  className="rounded-xl border border-amber-400/40 bg-amber-950/60 p-4 text-left hover:border-amber-300"
                >
                  <div className="font-ipa text-2xl font-extrabold text-amber-300">/ɪ/</div>
                  <div className="mt-1 text-xs font-bold text-white">
                    Trường hợp còn lại & trước [ia, ie, io]
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-300">
                    <span>drinking · bridge</span>
                    <Volume2 className="h-3.5 w-3.5 text-amber-300" />
                  </div>
                </button>
              </div>
            </div>
          </section>

          <ContrastPairBox211
            pages="Trang 212 – 213 · Bài học 58"
            stressSummary="Từ 2 âm tiết có đuôi [ing]: trọng âm (') LUÔN rơi ở âm đầu tiên. Sau [i] là đúng 1 phụ âm (trừ R) + [ing] → đọc /aɪ/; còn lại (2 phụ âm trở lên) → đọc ngắn /ɪ/!"
            accent={accent}
            left={{
              kicker: '[i] + 1 phụ âm [v] + [ing] → /aɪ/',
              word: 'driving',
              ipa: '/ˈdraɪ.vɪŋ/',
              formula: '[dri] + 1 PA [v] + [ing] ⇒ [i] đọc /aɪ/ · [ing] luôn /ɪŋ/',
              reason:
                'Từ 2 âm tiết có [ing] nên nhấn âm đầu [dri]. Vì sau [i] chỉ có đúng 1 phụ âm [v] (khác R) rồi đến [ing], [i] đọc thành /aɪ/. Đuôi [ing] thêm dấu huyền đọc /ɪŋ/.',
              steps: ['/ˈdraɪ/', '/ˈdraɪ.vɪŋ/'],
              vietGuide: 'đờ-rái-vình (nhấn rõ rái)',
              tone: 'blue',
            }}
            right={{
              kicker: '[i] + 2 phụ âm [nk] + [ing] → /ɪ/',
              word: 'drinking',
              ipa: '/ˈdrɪŋ.kɪŋ/',
              formula: '2 PA [nk] → [i] đọc /ɪ/ · [n] + [k] → /ŋ/',
              reason:
                'Sau [i] có 2 phụ âm [n, k] nên rơi vào trường hợp còn lại → [i] đọc gọn /ɪ/. Đồng thời [n] đứng ngay trước [k] nên [n] biến thành âm mũi /ŋ/.',
              steps: ['/ˈdrɪŋ/', '/ˈdrɪŋ.kɪŋ/'],
              vietGuide: 'đờ-rính-kình (bật âm mũi /ŋ/)',
              tone: 'amber',
            }}
          />

          <BranchExplorer211
            kicker="Trang 213 · Sơ đồ nhận dạng Phụ âm [n]"
            heading="3 nhánh nhận diện Phụ âm [n]: Khi nào đọc mũi /ŋ/, khi nào đọc /n/?"
            branches={B58_CONSONANT_N_BRANCHES}
            accent={accent}
          />

          <MindmapPanel211
            centerWord="DRIVING"
            branches={B58_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  2 Từ ngoại lệ Trang 213 (Cực hay dùng!)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Tuy có cấu trúc [i] + 1 phụ âm [v] + [ing] giống hệt <em>driving</em>, nhưng 2 từ
                  này vẫn đọc ngắn <strong>/ɪ/</strong>:
                </p>
                <div className="mt-3 space-y-2.5">
                  {B58_EXCEPTIONS.map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="flex w-full items-center justify-between rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-left hover:border-amber-400"
                    >
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-base font-extrabold text-slate-900">
                            {ex.word}
                          </span>
                          <span className="font-ipa text-xs font-bold text-red-700">{ex.ipa}</span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-600">
                          {ex.note} ({ex.meaning})
                        </div>
                      </div>
                      <Volume2 className="h-4 w-4 shrink-0 text-amber-700" />
                    </button>
                  ))}
                </div>
              </div>
            }
          />

          <VowelIPracticeGrid
            title="Thực hành Trang 214 · 40 từ [i] + 1 phụ âm + [ing] đọc /aɪ/"
            subtitle="Mẹo luyện nhanh: đọc ngân rõ nguyên âm /aɪ/ ở âm đầu rồi hạ dấu huyền nhẹ xuống /ɪŋ/. Chú ý các phụ âm đặc biệt: knifing ([k] câm), guiding ([u] câm), citing/dicing/icing ([c]+i→/s/), prising/rising ([s]→/z/)."
            words={B58_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ)' },
              { id: 2, label: 'Bảng ② (20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 215 – 216 · BÀI 59: bride – bridge                */}
      {/* ================================================================= */}
      {activeChapter === 'p215_216' && (
        <div className="space-y-6">
          <ContrastPairBox211
            pages="Trang 215 · Bài học 59"
            stressSummary="Với từ 1 âm tiết chứa [i]: Nếu có công thức [i] + 1 phụ âm (trừ R) + [e] câm ở cuối → [i] đọc /aɪ/ (bride). Trường hợp còn lại (không có [e] cuối hoặc kẹp 2 phụ âm trở lên) → [i] đọc gọn /ɪ/ (bridge)!"
            accent={accent}
            left={{
              kicker: 'TH(1): [i] + 1 phụ âm [d] + [e] → /aɪ/',
              word: 'bride',
              ipa: '/braɪd/',
              formula: '[i] + 1 PA [d] + [e] câm ⇒ [i] đọc /aɪ/',
              reason:
                'Giữa [i] và chữ [e] câm ở cuối chỉ có đúng 1 phụ âm [d] → [i] mở rộng thành /aɪ/, giữ âm cuối /d/.',
              steps: ['/aɪ/', '/braɪ/', '/braɪd/'],
              vietGuide: 'bờ-rai-đờ (nhấn dứt khoát âm cuối /d/)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Còn lại: 2 phụ âm [dg] + [e] → /ɪ/',
              word: 'bridge',
              ipa: '/brɪdʒ/',
              formula: '2 PA [dg] → [i] đọc /ɪ/ · [dge] → /ddʒ/ → /dʒ/',
              reason:
                'Giữa [i] và [e] có tới 2 phụ âm [d, g] → không thuộc TH(1) nên [i] đọc ngắn /ɪ/. Chữ [g] đi với [e] đọc /dʒ/, ghép với [d] thành /ddʒ/ và rút gọn 2 chữ /d/ thành 1 âm /dʒ/!',
              steps: ['/ɪ/', '/brɪ/', '/brɪdʒ/'],
              vietGuide: 'bờ-rít-giờ (âm cuối /dʒ/ chu môi rung)',
              tone: 'amber',
            }}
            bottomNote={{
              title: 'Mẹo nhớ cực dễ cho cụm [dge] (Trang 215)',
              text: '[g] + [e] = /dʒ/ ⇒ [dge] = /d/ + /dʒ/ = /ddʒ/. Vì 2 phụ âm /d/ giống hệt nhau đứng cạnh nhau nên chỉ lấy một phụ âm /d/ → [dge] luôn đọc gọn là /dʒ/ (bridge, judge, fridge, knowledge)!',
            }}
          />

          <VowelIPracticeGrid
            title="Thực hành Trang 216 · 40 từ đối chiếu trực tiếp /aɪ/ (Bảng ①) vs /ɪ/ (Bảng ②)"
            subtitle="Bấm nút 'Chế độ tự đoán /aɪ/ vs /ɪ/' ở góc phải để luyện phản xạ 1 giây trên cả 40 từ (chú ý các từ dùng [y] thay [i] như crypt, gym và [n]+k→/ŋ/ trong drink, blink, brink)!"
            words={B59_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            enableReflexQuiz
            tableLabels={[
              { id: 0, label: 'Trộn 40 từ (/aɪ/ & /ɪ/)' },
              { id: 1, label: 'Bảng ① (/aɪ/ · 20 từ)' },
              { id: 2, label: 'Bảng ② (/ɪ/ · 20 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 217 – 219 · BÀI 60: edition – opinion ([io])      */}
      {/* ================================================================= */}
      {activeChapter === 'p217_219' && (
        <div className="space-y-6">
          <ContrastPairBox211
            pages="Trang 217 – 218 · Bài học 60"
            stressSummary="Từ có chứa [ia, ien, io, iu] → trọng âm (') rơi NGAY TRƯỚC cụm đó! Đặc biệt: nguyên âm [i] đứng trước [ia, ie, io, iu] LUÔN đọc ngắn /ɪ/ (không bao giờ đọc /aɪ/, khỏi cần xét công thức!)."
            accent={accent}
            left={{
              kicker: '[t] + [io] (thuộc [s, g, c, t]) → /ʃən/',
              word: 'edition',
              ipa: '/ɪˈdɪ.ʃən/',
              formula: 'Nhấn [di] → /ˈdɪ/ · [t]+io→/ʃ/ · [io]→/ə/',
              reason:
                'Trọng âm rơi ngay trước [io] là [di] → [i] luôn đọc /ɪ/. Vì [io] đứng sau [t] (nhóm [s, g, c, t]) nên [t] đọc /ʃ/ và [io] gom gọn thành /ə/.',
              steps: ['/ˈdɪ/', '/ˈdɪ.ʃən/', '/ɪˈdɪ.ʃən/'],
              vietGuide: 'ì-đí-shần (3 âm tiết gọn)',
              tone: 'blue',
            }}
            right={{
              kicker: '[n] + [io] (KHÔNG thuộc [s, g, c, t]) → /ni.ən/',
              word: 'opinion',
              ipa: '/əˈpɪ.ni.ən/',
              formula: 'Nhấn [pi] → /ˈpɪ/ · [n] giữ nguyên · [io]→/i.ə/',
              reason:
                'Trọng âm rơi ngay trước [io] là [pi] → [i] luôn đọc /ɪ/. Vì [io] đứng sau [n] (không thuộc [s, g, c, t]) nên [io] tách thành 2 âm nhẹ /i.ə/.',
              steps: ['/ˈpɪ/', '/ˈpɪ.ni.ən/', '/əˈpɪ.ni.ən/'],
              vietGuide: 'ờ-pí-nì-ần (4 âm tiết tách rõ)',
              tone: 'emerald',
            }}
          />

          <BranchExplorer211
            kicker="Trang 218 · Sơ đồ 3 nhánh cụm [ia, ie, io, iu]"
            heading="Nhìn đúng 1 phụ âm đứng trước [ia, ie, io, iu] để đọc chuẩn /ə/ hay /i.ə/"
            branches={IA_IE_IO_IU_BRANCHES}
            accent={accent}
          />

          <MindmapPanel211 centerWord="OPINION" branches={B60_MINDMAP} />

          <ClusterPracticeGrid
            title="Thực hành Trang 219 · 40 từ [i] nhấn trước [io]"
            subtitle="So sánh nhanh 2 từ tách âm /i.ə/ (billion, dominion) với 38 từ gọn /ə/ — và chú ý cặp [s]+io: sau nguyên âm đọc rung /ʒ/ (decision, collision, division, elision, envision), còn [ss] đọc /ʃ/ (commission, admission, emission, fission)!"
            words={B60_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ)' },
              { id: 2, label: 'Bảng ② (20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 220 – 222 · BÀI 61: official – familiar ([ia])    */}
      {/* ================================================================= */}
      {activeChapter === 'p220_222' && (
        <div className="space-y-6">
          <ContrastPairBox211
            pages="Trang 220 – 221 · Bài học 61"
            stressSummary="Tương tự [io], từ chứa [ia] có trọng âm (') ngay trước [ia] và [i] ở đó LUÔN đọc ngắn /ɪ/. Chỉ nhìn phụ âm sát trước [ia]: thuộc [s, g, c, t] → đọc /ə/ (official); phụ âm khác → tách /i.ə/ (familiar)!"
            accent={accent}
            left={{
              kicker: '[c] + [ia] (thuộc [s, g, c, t]) → /ʃəl/',
              word: 'official',
              ipa: '/əˈfɪ.ʃəl/',
              formula: 'Nhấn [fi] → /ˈfɪ/ · [c]+ia→/ʃ/ · [ia]→/ə/',
              reason:
                'Trọng âm rơi ngay trước [ia] là [fi] → /ˈfɪ/. Chữ [c] đứng trước [ia] đọc /ʃ/, và [ia] sau [c] gom gọn thành /ə/. Âm đầu [o] nhẹ đọc /ə/.',
              steps: ['/ˈfɪ/', '/ˈfɪ.ʃəl/', '/əˈfɪ.ʃəl/'],
              vietGuide: 'ờ-fí-shồl (3 âm tiết)',
              tone: 'blue',
            }}
            right={{
              kicker: '[l] + [ia] (KHÔNG thuộc [s, g, c, t]) → /li.ə/',
              word: 'familiar',
              ipa: '/fəˈmɪ.li.ə/',
              formula: 'Nhấn [mi] → /ˈmɪ/ · [l] giữ nguyên · [ia]→/i.ə/',
              reason:
                'Trọng âm rơi ngay trước [ia] là [mi] → /ˈmɪ/. Chữ [l] không thuộc [s, g, c, t] nên [ia] đọc tách 2 âm nhẹ /i.ə/ (âm [r] cuối không đọc ở giọng Anh-Anh).',
              steps: ['/ˈmɪ/', '/ˈmɪ.li.ə/', '/fəˈmɪ.li.ə/'],
              vietGuide: 'fờ-mí-lì-ờ (4 âm tiết)',
              tone: 'emerald',
            }}
          />

          <MindmapPanel211 centerWord="OFFICIAL" branches={B61_MINDMAP} />

          <ClusterPracticeGrid
            title="Thực hành Trang 222 · 24 từ đuôi [ia] (Bảng ①) & 16 từ ôn [ing] → /aɪ/ (Bảng ②)"
            subtitle="Bảng ① chia cực rõ 2 phe: [c, t, s]+ia → /ə/ (clinician, magician, official, Parisian, physician) vs [l, d]+ia → /i.ə/ (billiard, brilliant, civilian, familiar, Indian, subsidiary). Chuyển sang Bảng ② để ôn phản xạ /aɪ/!"
            words={B61_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① ([ia] · 24 từ)' },
              { id: 2, label: 'Bảng ② (Ôn [ing] /aɪ/ · 16 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 223 – 225 · BÀI 62: efficient – recipient ([ien]) */}
      {/* ================================================================= */}
      {activeChapter === 'p223_225' && (
        <div className="space-y-6">
          <ContrastPairBox211
            pages="Trang 223 – 224 · Bài học 62"
            stressSummary="Từ chứa [ien] cũng tuân tuyệt đối quy luật nhóm [ia, ien, io, iu]: nhấn ngay trước [ien], [i] đọc ngắn /ɪ/. So sánh siêu hay hai vai trò của chữ [c]: [c] + [ie] → /ʃ/ (efficient), còn [c] + [i] → /s/ (recipient)!"
            accent={accent}
            left={{
              kicker: '[c] + [ie] (thuộc [s, g, c, t]) → /ʃənt/',
              word: 'efficient',
              ipa: '/ɪˈfɪ.ʃənt/',
              formula: 'Nhấn [fi] → /ˈfɪ/ · [c]+ie→/ʃ/ · [ie]→/ə/',
              reason:
                'Trọng âm rơi ngay trước [ien] là [fi] → /ˈfɪ/. Chữ [c] đứng trước [ie] đọc /ʃ/ và [ie] gom gọn thành /ə/. Âm đầu [e] nhẹ đọc /ɪ/.',
              steps: ['/ˈfɪ/', '/ˈfɪ.ʃənt/', '/ɪˈfɪ.ʃənt/'],
              vietGuide: 'ì-fí-shần-t (3 âm tiết)',
              tone: 'blue',
            }}
            right={{
              kicker: '[p] + [ie] (PA khác) → /pi.ənt/ · [c]+i → /s/',
              word: 'recipient',
              ipa: '/rɪˈsɪ.pi.ənt/',
              formula: 'Nhấn [ci] → /ˈsɪ/ · [p]+ie → /pi.ə/',
              reason:
                'Trọng âm rơi ngay trước [ien] là [ci] — vì [c] đứng trước [i] (không phải ia, ie, io) nên [c] đọc /s/ ⇒ /ˈsɪ/. Chữ [ie] đứng sau [p] nên tách thành /i.ə/.',
              steps: ['/ˈsɪ/', '/ˈsɪ.pi.ənt/', '/rɪˈsɪ.pi.ənt/'],
              vietGuide: 'rì-sí-pì-ần-t (4 âm tiết)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Điểm sáng ở Bảng ② Trang 225 — Phân biệt 2 cách đọc đuôi [-ate]',
              text: 'Các từ có đuôi [-ate] đều đặt trọng âm CÁCH [-ate] 1 âm (rơi vào [i] đọc /ɪ/): nếu là Tính từ / Danh từ (certificate, considerate, deliberate, intricate, legitimate) thì [-ate] giảm nhẹ thành /ət/; nếu là Động từ (affiliate, anticipate, assimilate, conciliate) thì [-ate] giữ nguyên /eɪt/!',
            }}
          />

          <MindmapPanel211 centerWord="RECIPIENT" branches={B62_MINDMAP} />

          <ClusterPracticeGrid
            title="Thực hành Trang 225 · 20 từ [ien/io] (Bảng ①) & 19 từ đuôi [-ate] (Bảng ②)"
            subtitle="Chú ý ở Bảng ① có 4 từ dài mang Trọng âm phụ (,) đọc ngang ở âm 1: inefficient, inhibition, inquisition, intuition; và ở Bảng ② nhớ đổi đuôi /ət/ (15 từ đầu) sang /eɪt/ (4 động từ cuối)!"
            words={B62_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① ([ien/io] · 20 từ)' },
              { id: 2, label: 'Bảng ② (Đuôi -ate · 19 từ)' },
              { id: 0, label: 'Tất cả (39 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 226 – 228 · BÀI 63: facility – frigidity ([ty])   */}
      {/* ================================================================= */}
      {activeChapter === 'p226_228' && (
        <div className="space-y-6">
          <ContrastPairBox211
            pages="Trang 226 – 227 · Bài học 63"
            stressSummary="Từ có đuôi [ty] ở cuối → trọng âm (') LUÔN đứng CÁCH [ty] một âm tiết! Khi rơi vào nguyên âm [i] không thuộc công thức /aɪ/, [i] đọc gọn /ɪ/, còn đuôi [ty] đọc nhẹ /ti/ (thêm dấu huyền)."
            accent={accent}
            left={{
              kicker: 'Cách [ty] 1 âm → [ci] · [c] + [i] → /s/',
              word: 'facility',
              ipa: '/fəˈsɪ.lɪ.ti/',
              formula: 'Nhấn [ci] → /ˈsɪ/ · [fa]→/fə/ · [ty]→/ti/',
              reason:
                'Lùi cách [ty] 1 âm là [ci]. Chữ [c] đứng trước [i] đọc mềm /s/, nguyên âm [i] đọc ngắn /ɪ/ → /ˈsɪ/. Âm đầu [fa] nhẹ đọc /fə/, hai âm cuối [li.ti] hạ dấu huyền.',
              steps: ['/ˈsɪ/', '/ˈsɪ.lɪ.ti/', '/fəˈsɪ.lɪ.ti/'],
              vietGuide: 'fờ-sí-lì-tì (nhấn gọn sí)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Cách [ty] 1 âm → [gi] · [g] + [i] → /dʒ/',
              word: 'frigidity',
              ipa: '/frɪˈdʒɪ.dɪ.ti/',
              formula: 'Nhấn [gi] → /ˈdʒɪ/ · [g]+i→/dʒ/ · [ty]→/ti/',
              reason:
                'Lùi cách [ty] 1 âm là [gi]. Chữ [g] đứng trước [i] đọc mềm /dʒ/ → /ˈdʒɪ/. Các âm không nhấn [fri], [di], [ty] đều thêm dấu huyền nhẹ.',
              steps: ['/ˈdʒɪ/', '/ˈdʒɪ.dɪ.ti/', '/frɪˈdʒɪ.dɪ.ti/'],
              vietGuide: 'frì-gí-đì-tì (âm /dʒ/ bật mềm)',
              tone: 'amber',
            }}
          />

          <BranchExplorer211
            kicker="Trang 227 · Ôn chuẩn Sơ đồ 4 cách đọc Phụ âm [c] (kèm bẫy [g])"
            heading="Đừng nhầm [c]+i → /s/ với [g]+i → /dʒ/ và [g]+n → /ɡ/ trong nhóm đuôi -ity!"
            branches={B63_CONSONANT_C_BRANCHES}
            accent={accent}
          />

          <MindmapPanel211
            centerWord="FACILITY"
            branches={B63_MINDMAP}
            rightSlot={
              <div>
                <div className="text-xs font-bold text-slate-900">
                  So nhanh cặp bẫy [g] trong Bảng Trang 228
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Nhìn chữ đứng ngay sau <strong>[g]</strong> để không bao giờ đọc nhầm:
                </p>
                <div className="mt-3 space-y-2">
                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3">
                    <div className="text-xs font-bold text-amber-900">
                      [g] + [i, e, y] → đọc mềm /dʒ/
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {[
                        { w: 'frigidity', ipa: '/frɪˈdʒɪ.dɪ.ti/' },
                        { w: 'agility', ipa: '/əˈdʒɪ.lɪ.ti/' },
                      ].map((x) => (
                        <button
                          key={x.w}
                          type="button"
                          onClick={() => speakEnglish(x.w, { accent })}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 hover:border-amber-400"
                        >
                          <span>{x.w}</span>
                          <span className="font-ipa font-semibold text-red-700">{x.ipa}</span>
                          <Volume2 className="h-3 w-3 text-amber-700" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
                    <div className="text-xs font-bold text-emerald-900">
                      [g] + [n] (phụ âm) → đọc cứng /ɡ/
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {[
                        { w: 'dignity', ipa: '/ˈdɪɡ.nɪ.ti/' },
                        { w: 'benignity', ipa: '/bɪˈnɪɡ.nɪ.ti/' },
                        { w: 'malignity', ipa: '/məˈlɪɡ.nɪ.ti/' },
                      ].map((x) => (
                        <button
                          key={x.w}
                          type="button"
                          onClick={() => speakEnglish(x.w, { accent })}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-800 hover:border-emerald-400"
                        >
                          <span>{x.w}</span>
                          <span className="font-ipa font-semibold text-red-700">{x.ipa}</span>
                          <Volume2 className="h-3 w-3 text-emerald-700" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            }
          />

          <SimpleWordGrid211
            title="Thực hành Trang 228 · 40 từ đuôi -ity nhấn chuẩn cách [ty] 1 âm"
            subtitle="Bấm nút '7 từ có Trọng âm phụ (,)' để luyện riêng 7 từ 5–6 âm tiết dài nhất (disability, credibility, divisibility, instability, imbecility, visibility, inability) theo nhịp Ngang → Huyền → Sắc → Huyền!"
            words={B63_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            showSecondaryFilter
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ)' },
              { id: 2, label: 'Bảng ② (20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 229 – 231 · BÀI 64: pacific – fantastic           */}
      {/* ================================================================= */}
      {activeChapter === 'p229_231' && (
        <div className="space-y-6">
          <ContrastPairBox211
            pages="Trang 229 – 230 · Bài học 64"
            stressSummary="Từ có đuôi [ic] (hoặc [ical]) → trọng âm (') LUÔN rơi NGAY TRƯỚC [ic]! Cả [i] (không ở luật /aɪ/) lẫn [a] (không ở luật /eɪ/) đều đọc về âm ngắn gốc: [i] → /ɪ/, [a] → /æ/; đuôi [ic] luôn đọc /ɪk/ (dấu huyền)."
            accent={accent}
            left={{
              kicker: 'Ngay trước [ic] là [ci] → [i] đọc /ɪ/',
              word: 'pacific',
              ipa: '/pəˈsɪ.fɪk/',
              formula: 'Nhấn [ci] → /ˈsɪ/ · [p, f] giữ nguyên · [ic]→/ɪk/',
              reason:
                'Ngay trước [ic] là âm [ci]: chữ [c] đứng trước [i] đọc mềm /s/, [i] không thuộc luật /aɪ/ → đọc ngắn /ɪ/. Âm đầu [pa] nhẹ đọc /pə/, đuôi [fic] hạ dấu huyền /fɪk/.',
              steps: ['/ˈsɪ/', '/ˈsɪ.fɪk/', '/pəˈsɪ.fɪk/'],
              vietGuide: 'pờ-sí-fìk (nhấn gọn sí)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Ngay trước [ic] là [ta] → [a] đọc /æ/',
              word: 'fantastic',
              ipa: '/fænˈtæs.tɪk/',
              formula: 'Nhấn [tas] → /ˈtæs/ · [ic]→/ɪk/ (dấu huyền)',
              reason:
                'Ngay trước [ic] là [tas]: nguyên âm [a] không thuộc luật /eɪ/ nên đọc mở rộng /æ/. Đuôi [tic] không nhấn thêm dấu huyền thành /tɪk/.',
              steps: ['/ˈtæ/', '/ˈtæs.tɪk/', '/fænˈtæs.tɪk/'],
              vietGuide: 'fèn-tés-tìk (nhấn rộng /æ/)',
              tone: 'amber',
            }}
          />

          <MindmapPanel211 centerWord="PACIFIC" branches={B64_MINDMAP} />

          {/* Interactive 8-word Rapid Check spanning Bài 58 → Bài 64 */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Kiểm tra phản xạ 30 giây · Tổng ôn 7 bài Phần V (Trang 211 – 231)
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  8 câu bẫy hay gặp nhất từ Bài 58 đến Bài 64 — bấm chọn để nghe và tự chấm ngay:
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {rapidScore}/{PART_V_RAPID_QUIZ.length}
                </span>
                {Object.keys(rapidPicks).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setRapidPicks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PART_V_RAPID_QUIZ.map((q) => {
                const picked = rapidPicks[q.word];
                const answered = Boolean(picked);
                const isRight = picked === q.correct;
                return (
                  <div
                    key={q.word}
                    className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                      answered
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : 'border-slate-200 bg-slate-50/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="font-display text-base font-extrabold text-slate-900">
                            {q.word}
                          </div>
                          {answered && (
                            <div className="font-ipa text-xs font-bold text-red-700">{q.ipa}</div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(q.word, { accent })}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-blue-700"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-2 text-xs font-medium text-slate-700">{q.prompt}</p>
                    </div>

                    <div className="mt-3">
                      <div className="grid grid-cols-2 gap-1.5">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setRapidPicks((prev) => ({ ...prev, [q.word]: opt }));
                              speakEnglish(q.word, { accent });
                            }}
                            className={`rounded-lg border px-2 py-1.5 text-xs font-bold transition-colors ${
                              answered && q.correct === opt
                                ? 'border-emerald-500 bg-emerald-600 text-white'
                                : picked === opt && !isRight
                                ? 'border-rose-400 bg-rose-600 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {answered && (
                        <p className="mt-2 text-[11px] leading-snug text-slate-700">{q.explain}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <SimpleWordGrid211
            title="Thực hành Trang 231 · 24 từ [ic, ical] (Bảng ①) & 16 từ ôn [ate, io] (Bảng ②)"
            subtitle="Chú ý linguistic (/lɪŋˈɡwɪs.tɪk/ kết hợp [n]+/ɡ/→/ŋ/), lyric ([y]→/ɪ/), và 12 động từ -ate ở Bảng ② đều nhấn cách -ate 1 âm vào [i] (/ɪ/)!"
            words={B64_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① ([ic, ical] · 24 từ)' },
              { id: 2, label: 'Bảng ② (Ôn [ate, io] · 16 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />

          {/* Grand Summary Card Trang 211 - 231 */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="font-mono text-xs font-bold text-emerald-300">
              TỔNG KẾT TRANG 211 – 231 · 4 QUY LUẬT VÀNG PHẦN V (BÀI 58 → BÀI 64)
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              Làm chủ trọn vẹn Nguyên âm [i] (/aɪ/ vs /ɪ/) & Phụ âm [n], [dge], [c, g]!
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-blue-300">1. Khi nào [i] đọc /aɪ/?</div>
                <div className="mt-1 text-slate-200">
                  [i] + 1 PA (trừ R) + [e, ing] → /aɪ/ (driving, bride). Nhớ 2 ngoại lệ đọc /ɪ/:
                  giving, living!
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-amber-300">2. Bộ tứ [ia, ien, io, iu]</div>
                <div className="mt-1 text-slate-200">
                  Nhấn ngay trước cụm, [i] LUÔN đọc /ɪ/. Sau [s, g, c, t] → /ə/ (edition, official,
                  efficient); PA khác → /i.ə/ (opinion, familiar, recipient).
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-emerald-300">3. Đuôi [ty], [ic] & [-ate]</div>
                <div className="mt-1 text-slate-200">
                  [ty] & [-ate]: nhấn cách 1 âm (facility, imitate); [ic]: nhấn ngay trước (pacific,
                  linguistic). [i] đều đọc /ɪ/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-rose-300">4. Phụ âm [n], [dge], [c, g]</div>
                <div className="mt-1 text-slate-200">
                  [n] trước /ɡ, k/ → /ŋ/ (drinking, linguistic); [dge] → /dʒ/ (bridge); [c]+i→/s/,
                  [g]+i→/dʒ/, [g]+n→/ɡ/.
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_211_231[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/7)
        </span>

        {chapterIdx < CHAPTERS_211_231.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_211_231[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_211_231[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : onOpenPages232To252 ? (
          <button
            type="button"
            onClick={onOpenPages232To252}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Học tiếp Trang 232 – 252 (Phần V · Bài 65 – 71)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('curriculum', 'l-p5-2')}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Luyện tiếp trong Lộ trình 13 Phần
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
