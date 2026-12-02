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
  B37_AL_AE_WORDS,
  B37_CONTRAST_QUIZ,
  B38_PRACTICE_WORDS,
  B39_MINDMAP,
  B39_PRACTICE_WORDS,
  B40_MINDMAP,
  B40_PRACTICE_WORDS,
  B41_MINDMAP,
  B41_TABLE1_ING,
  B41_TABLE2_ATE_REVIEW,
  B42_EXCEPTIONS,
  B42_MINDMAP,
  B42_PRACTICE_WORDS,
  B43_MINDMAP,
  B43_TABLE1_A_REVIEW,
  B43_TABLE1_E_WORDS,
  B43_TABLE2_ATE_REVIEW,
  MindmapBranch147,
  P147_AL_LONG_TABLE3,
  P151_VOWEL_A_4_SOUNDS,
  SimpleWord147,
  VowelAReflexWord147,
  VowelEReflexWord,
} from '../data/pages147To167Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages147To167ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages168To188?: () => void;
}

type Chapter147Id =
  | 'p147_149'
  | 'p150_152'
  | 'p153_154'
  | 'p155_158'
  | 'p159_161'
  | 'p162_164'
  | 'p165_167';

const CHAPTERS_147_167: {
  id: Chapter147Id;
  pages: string;
  shortTitle: string;
  title: string;
  goal: string;
}[] = [
  {
    id: 'p147_149',
    pages: 'Trang 147–149',
    shortTitle: 'Bảng ③ & Bài 37: [al] → /æl/',
    title: 'Hoàn thiện [al] → /ɔːl/ (Bảng ③) & Bài học 37: [al] đọc là /æl/',
    goal: 'Phân biệt rạch ròi 2 họ [al] (/ɔːl/ như salt, also vs /æl/ như album, alpha, shall) kèm bài tập phản xạ 8 từ & 64 từ thực hành.',
  },
  {
    id: 'p150_152',
    pages: 'Trang 150–152',
    shortTitle: 'Bài 38: [w,wh,qu]+[a] → /ɒ/',
    title: 'Bài học 38: [w, wh, qu] + [a] → /ɒ/ & Sơ đồ 4 âm của [A]',
    goal: 'Nhận diện ngay âm /ɒ/ sau [w, wh, qu] (warranty, whatever, quality) và ghi nhớ trọn vẹn 4 cách đọc nguyên âm [A] qua Sơ đồ Trang 151.',
  },
  {
    id: 'p153_154',
    pages: 'Trang 153–154',
    shortTitle: 'Bài 39: [aw] → /ɔː/',
    title: 'Bài học 39: Quy luật [aw] đọc là /ɔː/ (Khép lại Phần III)',
    goal: 'Làm chủ quy luật [aw] luôn đọc /ɔː/ (strawberry, lawyer, awesome) qua 40 từ thực hành và sẵn sàng bước sang Phần IV: Nguyên âm [e].',
  },
  {
    id: 'p155_158',
    pages: 'Trang 155–158',
    shortTitle: 'P.IV · Bài 40: elevate – alleviate',
    title: 'Phần IV · Bài học 40: [e] đọc /iː/ hay /e/ & Hậu tố [ATE]',
    goal: 'Mở đầu Phần IV với cặp elevate – alleviate: [e]+1 PA+[ia] → /iː/, còn lại → /e/, kèm sơ đồ 3 nhánh hậu tố [ATE] (/eɪt/ vs /ət/).',
  },
  {
    id: 'p159_161',
    pages: 'Trang 159–161',
    shortTitle: 'Bài 41: accepting – acceding',
    title: 'Bài học 41: [a] + NA + [ing] & Bí mật cụm [cc] → /ks/',
    goal: 'Đặt trọng âm vào âm 2, phân biệt [e]+1 PA+[ing] (/iː/) vs 2 PA (/e/), giải mã cụm [cc]→/ks/ và săn 2 từ /iː/ hiếm trong Bảng ①.',
  },
  {
    id: 'p162_164',
    pages: 'Trang 162–164',
    shortTitle: 'Bài 42: compete – connect',
    title: 'Bài học 42: Đuôi [e]+1 PA+[e], [ect] & 4 Ngoại lệ cần nhớ',
    goal: 'Nắm chắc cặp compete (/iː/) – connect (/e/), tiền tố nhẹ [com/con]→/kəm, kən/ và 4 ngoại lệ nhấn âm 1 (concrete, aspect, insect, athlete).',
  },
  {
    id: 'p165_167',
    pages: 'Trang 165–167',
    shortTitle: 'Bài 43: competing – compelling',
    title: 'Bài học 43: [com/con] + NA + [ing] & Đối xứng Vàng [a] ↔ [e]',
    goal: 'Phản xạ nhanh 3 bảng từ Trang 167 (19 từ [e], 8 từ [a], 9 từ [ate]) và thấy trọn vẻ đẹp đối xứng 1:1 giữa Phần III [a] và Phần IV [e].',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

interface ContrastCardSide {
  kicker: string;
  word: string;
  ipa: string;
  formula: string;
  reason: string;
  steps: string[];
  vietGuide: string;
  tone: 'blue' | 'amber' | 'emerald' | 'rose';
}

function ContrastPairBox147({
  pages,
  stressSummary,
  left,
  right,
  accent,
  bottomNote,
}: {
  pages: string;
  stressSummary: string;
  left: ContrastCardSide;
  right: ContrastCardSide;
  accent: Accent;
  bottomNote?: { title: string; text: string };
}) {
  const toneStyles: Record<
    ContrastCardSide['tone'],
    { border: string; bg: string; kicker: string; formulaBg: string }
  > = {
    blue: {
      border: 'border-blue-200',
      bg: 'bg-blue-50/40',
      kicker: 'text-blue-700',
      formulaBg: 'border-blue-200 bg-white text-blue-900',
    },
    amber: {
      border: 'border-amber-200',
      bg: 'bg-amber-50/40',
      kicker: 'text-amber-800',
      formulaBg: 'border-amber-200 bg-white text-amber-900',
    },
    emerald: {
      border: 'border-emerald-200',
      bg: 'bg-emerald-50/40',
      kicker: 'text-emerald-800',
      formulaBg: 'border-emerald-200 bg-white text-emerald-900',
    },
    rose: {
      border: 'border-rose-200',
      bg: 'bg-rose-50/40',
      kicker: 'text-rose-800',
      formulaBg: 'border-rose-200 bg-white text-rose-900',
    },
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div>
          <div className="font-mono text-xs font-bold text-slate-500">{pages}</div>
          <p className="mt-1 text-sm font-medium text-slate-800">{stressSummary}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {[left, right].map((side) => {
          const st = toneStyles[side.tone];
          return (
            <div
              key={side.word}
              className={`flex flex-col justify-between rounded-xl border p-4 ${st.border} ${st.bg}`}
            >
              <div>
                <div className={`text-xs font-bold ${st.kicker}`}>{side.kicker}</div>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-extrabold text-slate-900">
                      {side.word}
                    </span>
                    <span className="font-ipa text-lg font-bold text-red-700">{side.ipa}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakEnglish(side.word, { accent })}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 whitespace-nowrap"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Nghe
                    </button>
                    <button
                      type="button"
                      onClick={() => speakEnglish(side.word, { accent, slow: true })}
                      className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-700 whitespace-nowrap"
                    >
                      Chậm
                    </button>
                  </div>
                </div>

                <div
                  className={`mt-3 rounded-lg border px-3 py-2 text-xs font-bold ${st.formulaBg}`}
                >
                  {side.formula}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700">{side.reason}</p>
              </div>

              <div className="mt-3.5 border-t border-slate-200/70 pt-3">
                <div className="text-[11px] font-bold text-slate-500">
                  Ghép vần theo sách (Đọc trọng âm trước):
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {side.steps.map((s, idx) => (
                    <div key={`${side.word}-${idx}`} className="flex items-center gap-1.5">
                      <span className="rounded-md border border-slate-200 bg-white px-2 py-1 font-ipa text-xs font-bold text-slate-800">
                        {s}
                      </span>
                      {idx < side.steps.length - 1 && (
                        <span className="text-xs font-bold text-slate-400">→</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-2 text-xs text-slate-600">
                  <strong className="text-slate-800">Mẹo đọc:</strong> {side.vietGuide}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {bottomNote && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
          <strong className="font-bold text-slate-900">{bottomNote.title}:</strong>{' '}
          {bottomNote.text}
        </div>
      )}
    </section>
  );
}

function MindmapPanel147({
  centerWord,
  subtitle,
  branches,
  rightSlot,
}: {
  centerWord: string;
  subtitle?: string;
  branches: MindmapBranch147[];
  rightSlot?: React.ReactNode;
}) {
  const toneMap: Record<MindmapBranch147['tone'], string> = {
    red: 'border-rose-200 bg-rose-50/50 text-rose-900',
    amber: 'border-amber-200 bg-amber-50/50 text-amber-900',
    emerald: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
    blue: 'border-blue-200 bg-blue-50/50 text-blue-900',
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className={rightSlot ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-slate-500">
                {subtitle ?? 'Sơ đồ tư duy đánh vần 4 nhánh theo sách'}
              </span>
              <h3 className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                {centerWord}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {branches.map((b) => (
              <div
                key={b.step}
                className={`rounded-xl border p-3.5 ${toneMap[b.tone]}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide opacity-80">
                    {b.step}
                  </span>
                  <span className="font-ipa text-sm font-extrabold">{b.label}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{b.rule}</p>
              </div>
            ))}
          </div>
        </div>

        {rightSlot && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-5">
            {rightSlot}
          </div>
        )}
      </div>
    </section>
  );
}

function SimpleWordGrid147({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
}: {
  title: string;
  subtitle: string;
  words: SimpleWord147[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: { id: 0 | 1 | 2; label: string }[];
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2>(tableLabels ? tableLabels[0].id : 0);

  const visible =
    tableLabels && tableFilter !== 0
      ? words.filter((w) => w.table === tableFilter)
      : words;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>

        {tableLabels && (
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {tableLabels.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTableFilter(t.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tableFilter === t.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => (
          <div
            key={`${item.word}-${item.ipa}`}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/40 p-3 transition-colors hover:border-blue-300 hover:bg-white"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-display text-base font-extrabold text-slate-900">
                  {item.word}
                </div>
                <div className="mt-0.5 font-ipa text-sm font-bold text-red-700">{item.ipa}</div>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(item.word, { accent })}
                aria-label={`Nghe phát âm từ ${item.word}`}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-2">
              <span className="text-[11px] text-slate-600">{item.cue}</span>
              <button
                type="button"
                onClick={() => onDecodeWord(item.word)}
                className="shrink-0 text-[11px] font-semibold text-blue-700 hover:underline whitespace-nowrap"
              >
                Giải mã
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function VowelEReflexGrid({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
}: {
  title: string;
  subtitle: string;
  words: VowelEReflexWord[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: { id: 0 | 1 | 2; label: string }[];
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2>(tableLabels ? tableLabels[0].id : 0);
  const [quizMode, setQuizMode] = useState(true);
  const [soundFilter, setSoundFilter] = useState<'all' | '/iː/' | '/e/'>('all');
  const [picks, setPicks] = useState<Record<string, '/iː/' | '/e/'>>({});

  const scopedByTable =
    tableLabels && tableFilter !== 0 ? words.filter((w) => w.table === tableFilter) : words;

  const visible = quizMode
    ? scopedByTable
    : soundFilter === 'all'
    ? scopedByTable
    : scopedByTable.filter((w) => w.sound === soundFilter);

  const answeredCount = scopedByTable.filter((w) => Boolean(picks[w.word])).length;
  const correctCount = scopedByTable.filter((w) => picks[w.word] === w.sound).length;
  const longCount = scopedByTable.filter((w) => w.sound === '/iː/').length;
  const shortCount = scopedByTable.filter((w) => w.sound === '/e/').length;

  const handlePick = (word: string, choice: '/iː/' | '/e/') => {
    setPicks((prev) => ({ ...prev, [word]: choice }));
    speakEnglish(word, { accent });
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tableLabels && (
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {tableLabels.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTableFilter(t.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    tableFilter === t.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setQuizMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              quizMode
                ? 'border-blue-300 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {quizMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {quizMode ? 'Đang ẩn IPA · Tự đoán /iː/ vs /e/' : 'Đang hiện toàn bộ IPA'}
          </button>
        </div>
      </div>

      {/* Status / Filter Toolbar */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        {quizMode ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono font-bold text-emerald-700 tabular-nums">
              Đúng {correctCount}/{scopedByTable.length}
            </span>
            <span className="font-mono text-slate-500 tabular-nums">
              Đã làm {answeredCount}/{scopedByTable.length}
            </span>
            <span className="text-slate-500">
              (Trong nhóm này có <strong className="text-blue-700">{longCount}</strong> từ /iː/ &{' '}
              <strong className="text-amber-700">{shortCount}</strong> từ /e/)
            </span>
          </div>
        ) : (
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {(['all', '/iː/', '/e/'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setSoundFilter(f)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  soundFilter === f
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f === 'all'
                  ? `Tất cả (${scopedByTable.length})`
                  : f === '/iː/'
                  ? `Âm /iː/ (${longCount})`
                  : `Âm /e/ (${shortCount})`}
              </button>
            ))}
          </div>
        )}

        {quizMode && answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setPicks({})}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Làm lại bảng này
          </button>
        )}
      </div>

      {/* Word Cards */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((w) => {
          const picked = picks[w.word];
          const answered = Boolean(picked);
          const isRight = picked === w.sound;

          return (
            <div
              key={w.word}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                quizMode && answered
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-rose-300 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50/30 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-base font-extrabold text-slate-900">
                    {w.word}
                  </div>
                  {(!quizMode || answered) && (
                    <div className="mt-0.5 font-ipa text-sm font-bold text-red-700">{w.ipa}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(w.word, { accent })}
                  aria-label={`Nghe ${w.word}`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {quizMode ? (
                <div className="mt-3">
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['/iː/', '/e/'] as const).map((opt) => {
                      const active = picked === opt;
                      const isCorrectOpt = answered && w.sound === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handlePick(w.word, opt)}
                          className={`rounded-lg border px-2 py-1.5 font-ipa text-xs font-bold transition-colors ${
                            isCorrectOpt
                              ? 'border-emerald-500 bg-emerald-600 text-white'
                              : active && !isRight
                              ? 'border-rose-400 bg-rose-600 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="mt-2 flex items-center justify-between gap-1 text-[11px] text-slate-700">
                      <span>{w.cue}</span>
                      <button
                        type="button"
                        onClick={() => onDecodeWord(w.word)}
                        className="shrink-0 font-semibold text-blue-700 hover:underline whitespace-nowrap"
                      >
                        Mở
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-2">
                  <span
                    className={`font-ipa text-xs font-bold ${
                      w.sound === '/iː/' ? 'text-blue-700' : 'text-amber-800'
                    }`}
                  >
                    {w.sound} · <span className="font-sans font-normal text-slate-600">{w.cue}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(w.word)}
                    className="shrink-0 text-[11px] font-semibold text-blue-700 hover:underline whitespace-nowrap"
                  >
                    Mở
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function VowelAReflexGrid147({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
}: {
  title: string;
  subtitle: string;
  words: VowelAReflexWord147[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [picks, setPicks] = useState<Record<string, '/eɪ/' | '/æ/'>>({});
  const correct = words.filter((w) => picks[w.word] === w.sound).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
            Đúng {correct}/{words.length}
          </span>
          {Object.keys(picks).length > 0 && (
            <button
              type="button"
              onClick={() => setPicks({})}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {words.map((w) => {
          const picked = picks[w.word];
          const answered = Boolean(picked);
          const isRight = picked === w.sound;

          return (
            <div
              key={w.word}
              className={`flex flex-col justify-between rounded-xl border p-3 ${
                answered
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-rose-300 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50/30'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-base font-extrabold text-slate-900">
                    {w.word}
                  </div>
                  {answered && (
                    <div className="mt-0.5 font-ipa text-sm font-bold text-red-700">{w.ipa}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(w.word, { accent })}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-1.5">
                {(['/eɪ/', '/æ/'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setPicks((prev) => ({ ...prev, [w.word]: opt }));
                      speakEnglish(w.word, { accent });
                    }}
                    className={`rounded-lg border px-2 py-1.5 font-ipa text-xs font-bold transition-colors ${
                      answered && w.sound === opt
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
                <div className="mt-2 flex items-center justify-between gap-1 text-[11px] text-slate-700">
                  <span>{w.cue}</span>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(w.word)}
                    className="shrink-0 font-semibold text-blue-700 hover:underline whitespace-nowrap"
                  >
                    Mở
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// =========================================================================
// MAIN VIEW: TRANG 147 – 167 (7 CHẶNG · BÀI 37 → BÀI 43)
// =========================================================================

export default function Pages147To167View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages168To188,
}: Pages147To167ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter147Id>('p147_149');

  // Chặng 1 (Bài 37): Quiz /ɔːl/ vs /æl/ + table selector
  const [b37QuizPicks, setB37QuizPicks] = useState<Record<string, string>>({});
  const [b37TableTab, setB37TableTab] = useState<'t3_long' | 't1_ae' | 't2_ae'>('t3_long');

  // Chặng 4 (Bài 40): Interactive [ATE] suffix 3-branch explorer
  const [ateRole, setAteRole] = useState<'verb' | 'noun' | 'adj'>('verb');

  // Chặng 5 (Bài 41): Tab toggle between Bảng ① ([ing]) & Bảng ② ([ate] review)
  const [b41Tab, setB41Tab] = useState<'ing' | 'ate'>('ing');

  // Chặng 7 (Bài 43): Tab toggle among 3 tables on Page 167
  const [b43Tab, setB43Tab] = useState<'e_ing' | 'a_review' | 'ate_review'>('e_ing');

  const chapterIdx = CHAPTERS_147_167.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_147_167[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter147Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const b37QuizScore = B37_CONTRAST_QUIZ.filter(
    (q) => b37QuizPicks[q.word] === q.correct
  ).length;

  const ATE_ROLES = {
    verb: {
      title: 'Động từ (Verb)',
      ipa: '/eɪt/',
      desc: 'Đuôi [ate] trong động từ luôn giữ nguyên âm dài /eɪt/ (đọc nhẹ dấu huyền vì trọng âm cách 1 âm phía trước).',
      examples: [
        { word: 'alleviate', ipa: '/əˈliː.vi.eɪt/', meaning: 'làm dịu bớt' },
        { word: 'elevate', ipa: '/ˈe.lɪ.veɪt/', meaning: 'nâng cao' },
        { word: 'celebrate', ipa: '/ˈse.lɪ.breɪt/', meaning: 'ăn mừng' },
        { word: 'investigate', ipa: '/ɪnˈves.tɪ.ɡeɪt/', meaning: 'điều tra' },
      ],
    },
    noun: {
      title: 'Danh từ (Noun)',
      ipa: '/ət/',
      desc: 'Đuôi [ate] trong danh từ giảm âm nhẹ thành /ət/ (không đọc /eɪt/).',
      examples: [
        { word: 'delegate', ipa: '/ˈde.lɪ.ɡət/', meaning: 'đại biểu' },
        { word: 'electorate', ipa: '/ɪˈlek.tə.rət/', meaning: 'cử tri' },
        { word: 'inspectorate', ipa: '/ɪnˈspek.tə.rət/', meaning: 'ban thanh tra' },
        { word: 'celibate', ipa: '/ˈse.lɪ.bət/', meaning: 'người độc thân' },
      ],
    },
    adj: {
      title: 'Tính từ (Adjective)',
      ipa: '/ət/',
      desc: 'Giống danh từ, đuôi [ate] trong tính từ đọc gọn thành /ət/ để nhịp câu tự nhiên, đúng chuẩn bản xứ.',
      examples: [
        { word: 'immediate', ipa: '/ɪˈmiː.di.ət/', meaning: 'ngay lập tức' },
        { word: 'delicate', ipa: '/ˈde.lɪ.kət/', meaning: 'tinh tế, mong manh' },
        { word: 'desperate', ipa: '/ˈdes.pə.rət/', meaning: 'tuyệt vọng' },
        { word: 'affectionate', ipa: '/əˈfek.ʃə.nət/', meaning: 'trìu mến' },
      ],
    },
  };

  return (
    <div className="space-y-6">
      {/* 7-Stage Stepper (Trang 147 -> Trang 167) */}
      <nav
        aria-label="Chọn chặng từ Trang 147 đến Trang 167"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7"
      >
        {CHAPTERS_147_167.map((ch, idx) => {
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
              <div
                className={`mt-1.5 text-xs font-bold leading-snug ${
                  active ? 'text-white' : 'text-slate-900'
                }`}
              >
                {ch.shortTitle}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Active Chapter Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-blue-700">
              {currentChapter.pages}
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-xs font-semibold text-slate-500">
              {chapterIdx <= 2 ? 'Phần III · Nguyên âm [a]' : 'Phần IV · Nguyên âm [e]'}
            </span>
          </div>
          <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight text-slate-900">
            {currentChapter.title}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">{currentChapter.goal}</p>
        </div>

        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex shrink-0 items-center gap-2 self-start rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap sm:self-center ${
            isDone
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
          }`}
        >
          <CheckCircle2
            className={`h-4 w-4 ${isDone ? 'text-emerald-600' : 'text-slate-400'}`}
          />
          {isDone ? 'Đã nắm vững chặng này' : 'Đánh dấu đã nắm vững'}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1 · TRANG 147 – 149: BẢNG ③ /ɔːl/ & BÀI 37 [al] → /æl/       */}
      {/* ================================================================= */}
      {activeChapter === 'p147_149' && (
        <div className="space-y-6">
          <ContrastPairBox147
            pages="Trang 147 – 148 · Đối chiếu 2 họ [al]"
            stressSummary="Cũng viết là [al], nhưng trong tiếng Anh chia thành 2 nhóm rõ rệt: Nhóm Bài 36 đọc tròn dài /ɔːl/ (như also, salt, walnut) và Nhóm Bài 37 đọc bẹt /æl/ (như alpha, album, balcony)."
            accent={accent}
            left={{
              kicker: 'Họ Bài 36 (Trang 147 · Bảng ③) → /ɔːl/',
              word: 'walnut',
              ipa: '/ˈwɔːl.nʌt/',
              formula: '[al] nhóm Bài 36 → /ɔːl/ (khi +k như talk, walk thì [l] câm → /ɔː/)',
              reason:
                'Các từ quen thuộc như salt, talk, walk, walnut, salty, recall đọc [al] tròn môi dài /ɔːl/. Khi không nhấn (falsetto), hạ giọng thêm dấu huyền.',
              steps: ['/ˈwɔːl/', '/ˈwɔːl.nʌt/'],
              vietGuide: 'uó-lờ-nắt (kéo dài /ɔː/ ở âm 1)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Họ Bài 37 (Trang 148 – 149) → /æl/',
              word: 'alpha',
              ipa: '/ˈæl.fə/',
              formula: '[al] nhóm Bài 37 → /æl/ (tương tự album, alphabet, balcony, calcium)',
              reason:
                'Phần lớn từ mượn Hy Lạp / Latinh / khoa học bắt đầu bằng [al, cal, pal, gal, sal...] đọc bẹt /æl/. Đặc biệt nhớ ngoại lệ kinh điển: shall /ʃæl/!',
              steps: ['/ˈæl/', '/ˈæl.fə/'],
              vietGuide: 'éo-lờ-phờ (mở miệng âm /æ/ rõ)',
              tone: 'amber',
            }}
            bottomNote={{
              title: 'Mẹo nhớ cực nhanh Bài 37',
              text: 'Hễ gặp từ khoa học, học thuật hoặc âm nhạc có [al] (album, alpha, alphabet, alcohol, calcium, calculate, balcony, altitude, salsa) → 99% đọc /æl/! Còn nhóm đời sống ngắn gọn (all, ball, call, small, salt, talk, walk) → /ɔːl/ (chỉ trừ duy nhất shall → /ʃæl/).',
            }}
          />

          {/* Interactive 8-word Contrast Quiz */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Thử phản xạ nhanh: Phân biệt [al] → /ɔːl/ (Bài 36) hay /æl/ (Bài 37)?
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Chọn đúng cách đọc cho 8 từ hay nhầm nhất (đặc biệt để ý cặp shall vs small và salt vs salsa):
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {b37QuizScore}/{B37_CONTRAST_QUIZ.length}
                </span>
                {Object.keys(b37QuizPicks).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setB37QuizPicks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {B37_CONTRAST_QUIZ.map((q) => {
                const picked = b37QuizPicks[q.word];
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

                    <div className="mt-3 grid grid-cols-2 gap-1.5">
                      {(['/ɔːl/', '/æl/'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setB37QuizPicks((prev) => ({ ...prev, [q.word]: opt }));
                            speakEnglish(q.word, { accent });
                          }}
                          className={`rounded-lg border px-2 py-1.5 font-ipa text-xs font-bold transition-colors ${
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
                );
              })}
            </div>
          </section>

          {/* Tabbed Practice Tables (Trang 147 Bảng 3 + Trang 149 Bảng 1 & 2) */}
          <div className="space-y-3">
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB37TableTab('t3_long')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b37TableTab === 't3_long'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 147 · Bảng ③ ([al] → /ɔːl/ · 24 từ)
              </button>
              <button
                type="button"
                onClick={() => setB37TableTab('t1_ae')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b37TableTab === 't1_ae'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 149 · Bảng ① ([al] → /æl/ · 20 từ)
              </button>
              <button
                type="button"
                onClick={() => setB37TableTab('t2_ae')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b37TableTab === 't2_ae'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 149 · Bảng ② ([al] → /æl/ · 20 từ)
              </button>
            </div>

            {b37TableTab === 't3_long' && (
              <SimpleWordGrid147
                title="Thực hành Trang 147 · Bảng từ ③ (24 từ [al] → /ɔːl/)"
                subtitle="Chú ý talk /tɔːk/, walk /wɔːk/, walking /ˈwɔː.kɪŋ/ ([l] câm) và psalter /ˈsɔːl.tə/ ([p] câm)."
                words={P147_AL_LONG_TABLE3}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
            {b37TableTab === 't1_ae' && (
              <SimpleWordGrid147
                title="Thực hành Trang 149 · Bảng từ ① (20 từ [al] → /æl/)"
                subtitle="Luyện mở khẩu hình rõ /æ/ trong album, alpha, balcony, shall, alphabet..."
                words={B37_AL_AE_WORDS.filter((w) => w.table === 1)}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
            {b37TableTab === 't2_ae' && (
              <SimpleWordGrid147
                title="Thực hành Trang 149 · Bảng từ ② (20 từ [al] → /æl/)"
                subtitle="Kết hợp ôn lại [c]+i=/s/ (calcium, calcify), [g]+i=/dʒ/ (nostalgic) và trọng âm trước [ic]."
                words={B37_AL_AE_WORDS.filter((w) => w.table === 2)}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 150 – 152: BÀI 38 [w,wh,qu]+[a]→/ɒ/ & SƠ ĐỒ [A]    */}
      {/* ================================================================= */}
      {activeChapter === 'p150_152' && (
        <div className="space-y-6">
          <ContrastPairBox147
            pages="Trang 150 · Bài học 38: [w, wh, qu] + [a] → /ɒ/"
            stressSummary="Quy luật tròn môi: Khi nguyên âm [a] đứng ngay sau 1 trong 3 cụm [w], [wh], [qu] (và không rơi vào quy luật /eɪ/ hay /ɔː/), [a] KHÔNG đọc /æ/ mà chuyển thành âm /ɒ/!"
            accent={accent}
            left={{
              kicker: 'Nhấn trọng âm vào [w/qu] + [a] → /ˈɒ/ (Dấu sắc)',
              word: 'warranty',
              ipa: '/ˈwɒ.rən.ti/',
              formula: '[w] + [a] nhấn trọng âm → /ˈwɒ/ · 3 âm đuôi [y] nhấn âm 1',
              reason:
                'Từ 3 âm tiết kết thúc bằng [y] → nhấn âm 1 [wa]. Do [a] đứng sau [w] nên đọc /ɒ/, thêm dấu sắc thành /ˈwɒ/. Hai âm sau không nhấn đọc nhẹ /rən.ti/.',
              steps: ['/ˈwɒ/', '/ˈwɒ.rən/', '/ˈwɒ.rən.ti/'],
              vietGuide: 'uó-rần-tì (nhấn sắc rõ ở uó)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Không nhấn vào [wh] + [a] → /ɒ/ hạ nhẹ (Dấu huyền)',
              word: 'whatever',
              ipa: '/wɒtˈe.və/',
              formula: '[wh] + [a] không nhấn → /wɒt/ (thêm dấu huyền)',
              reason:
                'Trọng âm rơi vào âm 2 [e] (/ˈe/). Cụm [what] đứng trước không nhấn nhưng [a] sau [wh] vẫn đọc /ɒ/, chỉ hạ giọng nhẹ thành dấu huyền.',
              steps: ['/ˈe.və/', '/wɒtˈe.və/'],
              vietGuide: 'uọt-é-vờ (nhấn ở é, hạ nhẹ uọt)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Cụm siêu hay gặp: [qu] + [a] → /kwɒ/',
              text: 'Nhớ luôn [qu] đọc là /kw/! Ghép thêm [a]→/ɒ/ ta được /kwɒ/ ngay lập tức trong quality /ˈkwɒ.lɪ.ti/, quantity /ˈkwɒn.tɪ.ti/, qualify /ˈkwɒ.lɪ.faɪ/, squad /skwɒd/, squash /skwɒʃ/.',
            }}
          />

          {/* Trang 151: Iconic 4-Sound Mindmap of Vowel [A] */}
          <MindmapPanel147
            centerWord="SƠ ĐỒ 4 CÁCH ĐỌC NGUYÊN ÂM [A] (TRANG 151)"
            subtitle="Tổng hợp toàn bộ Phần III · Nhìn 10 giây nhớ trọn đời"
            branches={P151_VOWEL_A_4_SOUNDS}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  Nghe so sánh 4 âm chuẩn của [A]
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Bấm từng từ mỏ neo để tai phân biệt ngay 4 màu âm của cùng 1 chữ cái [a]:
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    { sound: '/eɪ/', word: 'table', ipa: '/ˈteɪ.bl/' },
                    { sound: '/æ/', word: 'apple', ipa: '/ˈæ.pl/' },
                    { sound: '/ɔː/', word: 'also', ipa: '/ˈɔːl.səʊ/' },
                    { sound: '/ɒ/', word: 'quality', ipa: '/ˈkwɒ.lɪ.ti/' },
                  ].map((a) => (
                    <button
                      key={a.word}
                      type="button"
                      onClick={() => speakEnglish(a.word, { accent })}
                      className="flex flex-col rounded-xl border border-slate-200 bg-white p-2.5 text-left hover:border-blue-400"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-ipa text-sm font-extrabold text-blue-700">
                          {a.sound}
                        </span>
                        <Volume2 className="h-3.5 w-3.5 text-slate-500" />
                      </div>
                      <span className="mt-1 font-display text-sm font-bold text-slate-900">
                        {a.word}
                      </span>
                      <span className="font-ipa text-[11px] text-red-700">{a.ipa}</span>
                    </button>
                  ))}
                </div>
              </div>
            }
          />

          <SimpleWordGrid147
            title="Thực hành Trang 152 · 40 từ [w, wh, qu] + [a] → /ɒ/"
            subtitle="Chú ý phân biệt khẩu hình tròn ngắn /ɒ/ (watch, wash, wallet, quality, equality) khác hẳn /æ/."
            words={B38_PRACTICE_WORDS}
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
      {/* CHẶNG 3 · TRANG 153 – 154: BÀI 39 [aw] → /ɔː/ (KẾT THÚC PHẦN III)  */}
      {/* ================================================================= */}
      {activeChapter === 'p153_154' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs font-bold text-blue-700">
                  Trang 153 · Bài học 39 · Quy luật dễ nhớ nhất Phần III
                </div>
                <h3 className="mt-1 font-display text-xl font-extrabold text-slate-900">
                  Cụm <span className="text-blue-700">[aw]</span> luôn đọc là{' '}
                  <span className="font-ipa text-red-700">/ɔː/</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Hễ trong từ có tổ hợp nguyên âm <strong>[aw]</strong> (ở đầu, giữa hay cuối từ),
                  bạn đọc ngay thành âm tròn dài <strong className="font-ipa text-red-700">/ɔː/</strong>.
                  Phần lớn từ có [aw] đều nhấn trọng âm ngay vào [aw] (trừ từ ghép nhấn âm 1 như{' '}
                  <button
                    type="button"
                    onClick={() => speakEnglish('bradawl', { accent })}
                    className="font-semibold text-blue-700 underline decoration-dotted"
                  >
                    bradawl /ˈbræ.dɔːl/
                  </button>
                  ).
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    { word: 'strawberry', ipa: '/ˈstrɔː.bə.ri/' },
                    { word: 'lawyer', ipa: '/ˈlɔː.jə/' },
                    { word: 'awesome', ipa: '/ˈɔː.səm/' },
                    { word: 'withdraw', ipa: '/wɪðˈdrɔː/' },
                  ].map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left hover:border-blue-300 hover:bg-white"
                    >
                      <Volume2 className="h-3.5 w-3.5 text-blue-700" />
                      <span className="font-display text-sm font-bold text-slate-900">
                        {ex.word}
                      </span>
                      <span className="font-ipa text-xs font-bold text-red-700">{ex.ipa}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 lg:col-span-5">
                <div className="text-xs font-bold text-emerald-800">
                  Tách vần từng bước · STRAWBERRY (Trang 153)
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <div>
                    <span className="font-display text-2xl font-extrabold text-slate-900">
                      strawberry
                    </span>
                    <span className="ml-2 font-ipa text-base font-bold text-red-700">
                      /ˈstrɔː.bə.ri/
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish('strawberry', { accent, slow: true })}
                    className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 whitespace-nowrap"
                  >
                    Nghe chậm
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {['/ˈstrɔː/', '/ˈstrɔː.bə/', '/ˈstrɔː.bə.ri/'].map((s, idx) => (
                    <div key={s} className="flex items-center gap-1.5">
                      <span className="rounded-md border border-emerald-200 bg-white px-2 py-1 font-ipa text-xs font-bold text-slate-800">
                        {s}
                      </span>
                      {idx < 2 && <span className="text-xs font-bold text-slate-400">→</span>}
                    </div>
                  ))}
                </div>
                <p className="mt-2.5 text-xs text-slate-700">
                  Mẹo: Đừng đọc rời "trau-be-ri"! Ghép mượt <strong>sờ-tró-bờ-rì</strong> (âm [aw]
                  kéo dài tròn môi).
                </p>
              </div>
            </div>
          </section>

          <MindmapPanel147 centerWord="STRAWBERRY" branches={B39_MINDMAP} />

          <SimpleWordGrid147
            title="Thực hành Trang 154 · 40 từ chứa [aw] → /ɔː/"
            subtitle="Luyện đều 2 bảng từ: từ 1 âm tiết (awe, hawk, draw, jaw, lawn) đến từ đa âm tiết (lawyer, awkward, awesome, withdraw)."
            words={B39_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ)' },
              { id: 2, label: 'Bảng ② (20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />

          {/* Part III -> Part IV Milestone Transition Card */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="font-mono text-xs font-bold text-emerald-300">
                  CHÚC MỪNG HOÀN THÀNH PHẦN III (TRANG 87 – 154)
                </div>
                <h3 className="mt-1 font-display text-lg font-extrabold">
                  Chính thức mở khóa Phần IV (Trang 155): Nguyên âm [e]!
                </h3>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-300">
                  Tin vui cực lớn: Toàn bộ quy luật chọn /iː/ vs /e/ của Nguyên âm [e] ở Phần IV
                  lặp lại y hệt cấu trúc /eɪ/ vs /æ/ của [a] bạn vừa thuộc! Bạn sẽ học nhanh gấp đôi.
                </p>
              </div>
              <button
                type="button"
                onClick={() => goChapter('p155_158')}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-900 hover:bg-blue-50 whitespace-nowrap"
              >
                Vào Phần IV · Bài 40 ngay
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 155 – 158: PHẦN IV · BÀI 40 elevate – alleviate    */}
      {/* ================================================================= */}
      {activeChapter === 'p155_158' && (
        <div className="space-y-6">
          <ContrastPairBox147
            pages="Trang 155 – 157 · Phần IV · Bài học 40"
            stressSummary="Quy luật trọng âm: Từ có đuôi [ate] → trọng âm cách [ate] 1 âm tiết. Quy luật âm [e] nhấn trọng âm: [e] + 1 phụ âm (trừ R) + [ia] → đọc /iː/; các trường hợp còn lại → đọc /e/!"
            accent={accent}
            left={{
              kicker: '[e] + 1 PA (trừ R) + [ia] → /iː/ (Âm dài)',
              word: 'alleviate',
              ipa: '/əˈliː.vi.eɪt/',
              formula: 'Nhấn [le] · e + v (1 PA) + ia → /iː/',
              reason:
                'Cách [ate] 1 âm là âm [le]. Sau [e] là đúng 1 phụ âm [v] rồi đến [ia] → [e] đọc căng dài /iː/ (giống hệt cách đọc chữ cái E trong bảng chữ cái).',
              steps: ['/ˈliː/', '/ˈliː.vi.eɪt/', '/əˈliː.vi.eɪt/'],
              vietGuide: 'ờ-lí-vi-ầy-t (kéo dài lí)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Còn lại (không có [ia] ngay sau 1 PA) → /e/ (Âm ngắn)',
              word: 'elevate',
              ipa: '/ˈe.lɪ.veɪt/',
              formula: 'Nhấn [e] · e + l + e (không có ia) → /e/',
              reason:
                'Cách [ate] 1 âm là âm [e] đầu tiên. Sau [e] là [l] + [e] (không phải [ia]) → đọc ngắn gọn /e/ như chữ "e" tiếng Việt.',
              steps: ['/ˈe/', '/ˈe.lɪ.veɪt/'],
              vietGuide: 'é-lì-vầy-t (nhấn gọn é ở âm 1)',
              tone: 'amber',
            }}
          />

          {/* Interactive 3-Branch Hậu tố [ATE] Diagram (Trang 157) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="font-mono text-xs font-bold text-emerald-700">
                  Trang 157 · Sơ đồ 3 nhánh Hậu tố [ATE]
                </div>
                <h3 className="mt-0.5 font-display text-base font-extrabold text-slate-900">
                  Khi nào đuôi [ate] đọc /eɪt/, khi nào đọc /ət/?
                </h3>
              </div>

              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                {(
                  [
                    { id: 'verb', label: 'Động từ → /eɪt/' },
                    { id: 'noun', label: 'Danh từ → /ət/' },
                    { id: 'adj', label: 'Tính từ → /ət/' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAteRole(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                      ateRole === tab.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-4">
                <div className="text-xs font-bold text-slate-500">Từ loại đang chọn</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-lg font-extrabold text-slate-900">
                    {ATE_ROLES[ateRole].title}
                  </span>
                  <span className="font-ipa text-lg font-extrabold text-red-700">
                    {ATE_ROLES[ateRole].ipa}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {ATE_ROLES[ateRole].desc}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-8">
                {ATE_ROLES[ateRole].examples.map((ex) => (
                  <button
                    key={ex.word}
                    type="button"
                    onClick={() => speakEnglish(ex.word, { accent })}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 text-left hover:border-blue-400"
                  >
                    <div>
                      <div className="font-display text-base font-extrabold text-slate-900">
                        {ex.word}
                      </div>
                      <div className="font-ipa text-xs font-bold text-red-700">{ex.ipa}</div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{ex.meaning}</div>
                    </div>
                    <Volume2 className="h-4 w-4 shrink-0 text-blue-700" />
                  </button>
                ))}
              </div>
            </div>
          </section>

          <MindmapPanel147 centerWord="ALLEVIATE" branches={B40_MINDMAP} />

          <VowelEReflexGrid
            title="Thực hành Trang 158 · 40 từ đuôi [ate] phản xạ /iː/ vs /e/"
            subtitle="Thử tự đoán trước khi lộ phiên âm: hễ thấy [e] + 1 PA (hoặc br) + [ia] → bấm /iː/, còn lại bấm /e/!"
            words={B40_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ · có /iː/)' },
              { id: 2, label: 'Bảng ② (20 từ · /e/)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 159 – 161: BÀI 41 accepting – acceding ([cc]→/ks/) */}
      {/* ================================================================= */}
      {activeChapter === 'p159_161' && (
        <div className="space-y-6">
          <ContrastPairBox147
            pages="Trang 159 – 160 · Bài học 41"
            stressSummary="Từ 3 âm tiết có cấu trúc [a] + nguyên âm + [ing] → trọng âm rơi vào âm tiết thứ 2! Lúc này: [e] + 1 phụ âm (trừ R) + [ing] → /iː/; còn [e] + 2 phụ âm trở lên → /e/."
            accent={accent}
            left={{
              kicker: '[e] + 1 PA (trừ R) + [ing] → /iː/',
              word: 'acceding',
              ipa: '/əkˈsiː.dɪŋ/',
              formula: 'Nhấn âm 2 · e + d (1 PA) + ing → /iː/',
              reason:
                'Âm 2 có [e] đứng trước đúng 1 phụ âm [d] rồi đến [ing] → đọc căng dài /iː/. Cụm [cc] trước [e] tách thành /k/ + /s/!',
              steps: ['/ˈsiː/', '/ˈsiː.dɪŋ/', '/əkˈsiː.dɪŋ/'],
              vietGuide: 'ờk-sí-đìng (nhấn kéo dài sí)',
              tone: 'blue',
            }}
            right={{
              kicker: '[e] + 2 PA trở lên + [ing] → /e/',
              word: 'accepting',
              ipa: '/əkˈsep.tɪŋ/',
              formula: 'Nhấn âm 2 · e + pt (2 PA) + ing → /e/',
              reason:
                'Âm 2 có [e] đứng trước 2 phụ âm [p, t] → rơi vào trường hợp còn lại, đọc ngắn gọn /e/. Cụm [cc] vẫn tách thành /k/ + /s/.',
              steps: ['/ˈsep/', '/ˈsep.tɪŋ/', '/əkˈsep.tɪŋ/'],
              vietGuide: 'ờk-sép-tìng (nhấn gọn sép)',
              tone: 'amber',
            }}
          />

          {/* Visual Explainer Card for [cc] -> /ks/ (Trang 160) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs font-bold text-emerald-700">
                  Trang 160 · Giải mã cụm phụ âm đôi [cc] đứng trước [e, i]
                </div>
                <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
                  Vì sao <span className="text-blue-700">[cc]</span> trong accepting, acceding đọc là{' '}
                  <span className="font-ipa text-red-700">/ks/</span>?
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-xs font-bold text-slate-500">Chữ [c] thứ nhất</div>
                    <div className="mt-1 font-ipa text-lg font-extrabold text-slate-900">/k/</div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      Đứng trước [c] (không phải e/i/y) → thuộc TH còn lại → đọc /k/.
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
                    <div className="text-xs font-bold text-emerald-800">Chữ [c] thứ hai</div>
                    <div className="mt-1 font-ipa text-lg font-extrabold text-emerald-800">/s/</div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      Đứng ngay trước nguyên âm [e] (hoặc [i]) → mềm hóa thành /s/.
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3">
                    <div className="text-xs font-bold text-blue-800">Ghép lại [cc]+e/i</div>
                    <div className="mt-1 font-ipa text-lg font-extrabold text-red-700">/ks/</div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      Âm /k/ dính vào âm trước, âm /s/ mở đầu âm trọng âm!
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-5">
                <div className="text-xs font-bold text-slate-700">
                  Nghe thử 4 từ có [cc] → /ks/ trong sách
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {[
                    { word: 'accepting', ipa: '/əkˈsep.tɪŋ/' },
                    { word: 'acceding', ipa: '/əkˈsiː.dɪŋ/' },
                    { word: 'accenting', ipa: '/əkˈsen.tɪŋ/' },
                    { word: 'accelerate', ipa: '/əkˈse.lə.reɪt/' },
                  ].map((item) => (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent })}
                      className="flex flex-col rounded-xl border border-slate-200 bg-white p-2.5 text-left hover:border-blue-400"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-bold text-slate-900">
                          {item.word}
                        </span>
                        <Volume2 className="h-3.5 w-3.5 text-blue-700" />
                      </div>
                      <span className="mt-0.5 font-ipa text-xs font-bold text-red-700">
                        {item.ipa}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <MindmapPanel147 centerWord="ACCEDING" branches={B41_MINDMAP} />

          {/* Tabbed Practice Tables on Page 161 */}
          <div className="space-y-3">
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB41Tab('ing')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b41Tab === 'ing'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 161 · Bảng ① (20 từ [a]+e+[ing] · Săn 2 từ /iː/)
              </button>
              <button
                type="button"
                onClick={() => setB41Tab('ate')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b41Tab === 'ate'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 161 · Bảng ② (20 từ ôn tập [ate])
              </button>
            </div>

            {b41Tab === 'ing' ? (
              <VowelEReflexGrid
                title="Thực hành Trang 161 · Bảng từ ① (20 từ [a] + e + [ing])"
                subtitle="Thử thách mắt tinh: Trong 20 từ này có đúng 2 từ đọc /iː/ (vì [e] + 1 PA + [ing]). Bạn tìm ra ngay chứ?"
                words={B41_TABLE1_ING}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            ) : (
              <SimpleWordGrid147
                title="Thực hành Trang 161 · Bảng từ ② (20 từ ôn tập đuôi [ate])"
                subtitle="Kết hợp kiểm tra lại trọng âm cách [ate] 1 âm và phân biệt động từ /eɪt/ vs danh/tính từ /ət/."
                words={B41_TABLE2_ATE_REVIEW}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 162 – 164: BÀI 42 compete – connect                */}
      {/* ================================================================= */}
      {activeChapter === 'p162_164' && (
        <div className="space-y-6">
          <ContrastPairBox147
            pages="Trang 162 – 163 · Bài học 42"
            stressSummary="2 Quy luật trọng âm: (1) Từ kết thúc [e] + 1 PA + [e] → nhấn ngay vào [e] đó; (2) Từ 2 âm tiết kết thúc [ect] → nhấn âm tiết thứ 2."
            accent={accent}
            left={{
              kicker: '[e] + 1 PA (trừ R) + [e] → /iː/ (e cuối câm)',
              word: 'compete',
              ipa: '/kəmˈpiːt/',
              formula: 'Nhấn [pete] · e + t (1 PA) + e → /iː/',
              reason:
                'Có [e] + 1 phụ âm [t] + [e] câm ở cuối → nhấn ngay vào [e] và đọc căng dài /iː/. Tiền tố [com] không nhấn giảm thành /kəm/.',
              steps: ['/ˈpiːt/', '/kəmˈpiːt/'],
              vietGuide: 'cờm-pít (nhấn kéo dài pít)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Đuôi [ect] (2 phụ âm c, t) → /e/',
              word: 'connect',
              ipa: '/kəˈnekt/',
              formula: 'Nhấn [nect] · e + ct (2 PA) → /e/',
              reason:
                'Từ 2 âm tiết có đuôi [ect] → nhấn âm 2 [nect]. Do sau [e] là 2 phụ âm [c, t] → đọc ngắn /e/. Tiền tố [con] giảm nhẹ thành /kə/ hoặc /kən/.',
              steps: ['/ˈnekt/', '/kəˈnekt/'],
              vietGuide: 'cờ-néc-t (nhấn gọn néc)',
              tone: 'amber',
            }}
            bottomNote={{
              title: 'Ghi nhớ nhanh tiền tố [com] & [con] không nhấn',
              text: '[c] đứng trước [o] luôn đọc /k/, còn [o] không nhấn giảm về /ə/ ⇒ gặp [com] đọc nhẹ /kəm/ (compete, complete), gặp [con] đọc nhẹ /kən/ (concede, convene, connect).',
            }}
          />

          <MindmapPanel147
            centerWord="COMPETE"
            branches={B42_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  4 Từ ngoại lệ Trang 163 (Nhấn âm 1!)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Dù có đuôi [e]+1 PA+[e] hoặc [ect], 4 từ quen thuộc này lại nhấn trọng âm ở âm 1:
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {B42_EXCEPTIONS.map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="flex flex-col justify-between rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-left hover:border-amber-400"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-extrabold text-slate-900">
                          {ex.word}
                        </span>
                        <Volume2 className="h-3.5 w-3.5 text-amber-700" />
                      </div>
                      <div className="mt-0.5 font-ipa text-xs font-bold text-red-700">{ex.ipa}</div>
                      <div className="mt-1 text-[11px] text-slate-600">{ex.meaning}</div>
                    </button>
                  ))}
                </div>
              </div>
            }
          />

          <VowelEReflexGrid
            title="Thực hành Trang 164 · 40 từ đuôi [ect] (/e/) & [e]+1 PA+[e] (/iː/)"
            subtitle="Bảng ① luyện tốc độ 20 từ đuôi [ect]; Bảng ② trộn lẫn [ect] (/e/) và [ete, ede, ene, eme] (/iː/) để kiểm tra phản xạ."
            words={B42_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 2, label: 'Bảng ② (Trộn /e/ & /iː/ · 20 từ)' },
              { id: 1, label: 'Bảng ① (Đuôi [ect] · 20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 165 – 167: BÀI 43 competing – compelling           */}
      {/* ================================================================= */}
      {activeChapter === 'p165_167' && (
        <div className="space-y-6">
          <ContrastPairBox147
            pages="Trang 165 – 166 · Bài học 43"
            stressSummary="Từ 3 âm tiết có cấu trúc [com, con] + nguyên âm + [ing] → trọng âm rơi vào âm tiết thứ 2! Áp dụng ngay quy tắc vàng: [e] + 1 PA (trừ R) + [ing] → /iː/; còn [e] + 2 PA trở lên → /e/."
            accent={accent}
            left={{
              kicker: '[e] + 1 PA (trừ R) + [ing] → /iː/',
              word: 'competing',
              ipa: '/kəmˈpiː.tɪŋ/',
              formula: 'Nhấn âm 2 · e + t (1 PA) + ing → /iː/',
              reason:
                'Sau [e] chỉ có 1 phụ âm [t] rồi đến [ing] → đọc căng dài /iː/. Tiền tố [com] giảm /kəm/, đuôi [ing] đọc nhẹ /ɪŋ/.',
              steps: ['/ˈpiː/', '/ˈpiː.tɪŋ/', '/kəmˈpiː.tɪŋ/'],
              vietGuide: 'cờm-pí-tìng (nhấn kéo dài pí)',
              tone: 'blue',
            }}
            right={{
              kicker: '[e] + 2 PA trở lên + [ing] → /e/',
              word: 'compelling',
              ipa: '/kəmˈpe.lɪŋ/',
              formula: 'Nhấn âm 2 · e + ll (2 PA) + ing → /e/',
              reason:
                'Sau [e] có 2 phụ âm [ll] (dù khi đọc chỉ phát 1 âm /l/) nhưng mặt chữ là 2 phụ âm → [e] đọc ngắn gọn /e/!',
              steps: ['/ˈpe/', '/ˈpe.lɪŋ/', '/kəmˈpe.lɪŋ/'],
              vietGuide: 'cờm-pé-lìng (nhấn gọn pé)',
              tone: 'amber',
            }}
          />

          <MindmapPanel147 centerWord="COMPETING" branches={B43_MINDMAP} />

          {/* 3-Tab Practice Arena on Page 167 */}
          <div className="space-y-3">
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB43Tab('e_ing')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b43Tab === 'e_ing'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 167 · Bảng ①A (19 từ [e]: /iː/ vs /e/)
              </button>
              <button
                type="button"
                onClick={() => setB43Tab('a_review')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b43Tab === 'a_review'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 167 · Bảng ①B (8 từ ôn [a]: /eɪ/ vs /æ/)
              </button>
              <button
                type="button"
                onClick={() => setB43Tab('ate_review')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b43Tab === 'ate_review'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 167 · Bảng ② (9 từ ôn [ate])
              </button>
            </div>

            {b43Tab === 'e_ing' && (
              <VowelEReflexGrid
                title="Thực hành Trang 167 · Bảng ①A (19 từ [com/con] + e + [ing])"
                subtitle="Đếm nhanh số phụ âm sau [e]: đúng 1 phụ âm (competing, completing, conceding, convening) → /iː/; 2 phụ âm trở lên → /e/."
                words={B43_TABLE1_E_WORDS}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
            {b43Tab === 'a_review' && (
              <VowelAReflexGrid147
                title="Thực hành Trang 167 · Bảng ①B (8 từ ôn tập Nguyên âm [a])"
                subtitle="So sánh trực tiếp để thấy [a] và [e] dùng CHUNG đúng 1 công thức +1 PA + [ing]!"
                words={B43_TABLE1_A_REVIEW}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
            {b43Tab === 'ate_review' && (
              <SimpleWordGrid147
                title="Thực hành Trang 167 · Bảng ② (9 từ dài ôn tập đuôi [ate])"
                subtitle="Đặt trọng âm cách [ate] 1 âm và kiểm tra [t]+ia=/ʃ/ trong substantiate, [a]+tr+ia=/eɪ/ trong expatriate."
                words={B43_TABLE2_ATE_REVIEW}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
          </div>

          {/* Grand Symmetry Summary Card (Trang 147 - 167) */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="font-mono text-xs font-bold text-blue-300">
              TỔNG KẾT TRANG 147 – 167 · BÍ QUYẾT NHỚ 1 ĐƯỢC 2
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              Đối xứng hoàn hảo giữa Phần III (Nguyên âm [a]) & Phần IV (Nguyên âm [e])
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-blue-300">4 âm trọn bộ của [A]</div>
                <div className="mt-1 text-slate-200">
                  /eɪ/ (mở) · /æ/ (đóng + Bài 37 [al]) · /ɔː/ ([al, aw, au]) · /ɒ/ ([w, wh, qu]+a).
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-amber-300">Công thức chung [e] ↔ [a]</div>
                <div className="mt-1 text-slate-200">
                  + 1 PA (trừ R) + [e, ing, ia]: [a] → /eɪ/, [e] → /iː/. Còn lại: [a] → /æ/, [e] → /e/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-emerald-300">Hậu tố [ATE] & Cụm [cc]</div>
                <div className="mt-1 text-slate-200">
                  [ate]: Động từ /eɪt/, Danh & Tính từ /ət/. [cc] trước [e, i] luôn tách thành /ks/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-rose-300">4 Ngoại lệ Bài 42</div>
                <div className="mt-1 text-slate-200">
                  Nhấn âm 1 dù có [ete/ect]: concrete, aspect, insect, athlete (và Bài 37: shall /ʃæl/).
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_147_167[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/7)
        </span>

        {chapterIdx < CHAPTERS_147_167.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_147_167[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_147_167[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages168To188
                ? onOpenPages168To188()
                : onNavigate('curriculum', 'l-p4-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages168To188
              ? 'Học tiếp Trang 168 – 188 (Bài 44 – 50)'
              : 'Luyện tiếp Phần IV trong Lộ trình'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
