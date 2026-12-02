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
  B51_MINDMAP,
  B51_PRACTICE_WORDS,
  B52_EXCEPTIONS,
  B52_MINDMAP,
  B52_PRACTICE_WORDS,
  B53_CONSONANT_C_BRANCHES,
  B53_MINDMAP,
  B53_PRACTICE_WORDS,
  B54_MINDMAP,
  B54_PRACTICE_WORDS,
  B55_MINDMAP,
  B55_PRACTICE_WORDS,
  B56_CONSONANT_S_BRANCHES,
  B56_MINDMAP,
  B56_PRACTICE_WORDS,
  B57_CONSONANT_CH_BRANCHES,
  B57_EA_CONTRAST_QUIZ,
  B57_EXCEPTIONS,
  B57_MINDMAP,
  B57_PRACTICE_WORDS,
  MindmapBranch189,
  SecondaryStressWord189,
  SimpleWord189,
  StressRuleWord189,
} from '../data/pages189To210Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages189To210ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages211To231?: () => void;
}

type Chapter189Id =
  | 'p189_191'
  | 'p192_194'
  | 'p195_197'
  | 'p198_200'
  | 'p201_203'
  | 'p204_206'
  | 'p207_210';

const CHAPTERS_189_210: {
  id: Chapter189Id;
  pages: string;
  shortTitle: string;
  title: string;
  goal: string;
}[] = [
  {
    id: 'p189_191',
    pages: 'Trang 189–191',
    shortTitle: 'Bài 51: preparation – acceleration',
    title: "Bài học 51: Trọng âm chính (') & Trọng âm phụ (,) với [io]",
    goal: "Làm chủ nhịp 3 tầng trong từ dài (phụ ngang → nhẹ huyền → chính sắc) và phản xạ 29 từ đuôi -ation (săn 4 từ phụ /ˌiː/).",
  },
  {
    id: 'p192_194',
    pages: 'Trang 192–194',
    shortTitle: 'Bài 52: credible – assemble',
    title: 'Bài học 52: Đuôi [le] (1 PA vs 2 PA) & 3 Ngoại lệ cần nhớ',
    goal: 'Phân biệt nhanh 1 PA trước [le] (cách 1 âm: credible) vs 2 PA (ngay trước [le]: assemble), ghi nhớ vehicle [h] câm và luyện 40 từ.',
  },
  {
    id: 'p195_197',
    pages: 'Trang 195–197',
    shortTitle: 'Bài 53: electric – domestic',
    title: 'Bài học 53: Đuôi [ic] & Sơ đồ 4 cách đọc Phụ âm [c]',
    goal: 'Đặt trọng âm ngay trước [ic] ([e] luôn đọc /e/), thuộc trọn sơ đồ 4 âm của [c] (/ʃ/, /s/, /k/, /tʃ/) và thực hành 40 từ [ic/ical].',
  },
  {
    id: 'p198_200',
    pages: 'Trang 198–200',
    shortTitle: 'Bài 54: editor – director',
    title: 'Bài học 54: Đuôi [or] (1 PA vs 2 PA) & Giảm âm /ə/',
    goal: 'Áp dụng công thức 1 PA (cách [or] 1 âm: editor, metaphor) vs 2 PA (ngay trước [or]: director, professor) qua 40 từ thực hành.',
  },
  {
    id: 'p201_203',
    pages: 'Trang 201–203',
    shortTitle: 'Bài 55: parental – decimal',
    title: 'Bài học 55: Đuôi [al] (1 PA / NA vs 2 PA) & Thực hành 56 từ',
    goal: 'Nắm trọn quy luật đếm phụ âm trước [al] (decimal, manual, cerebral vs parental, orchestral) qua 3 bảng luyện phản xạ 56 từ.',
  },
  {
    id: 'p204_206',
    pages: 'Trang 204–206',
    shortTitle: 'Bài 56: pleasant – measurable',
    title: 'Bài học 56: [ea] đọc /e/ & Sơ đồ 4 cách đọc Phụ âm [s]',
    goal: 'Ghi nhớ nhóm 40 từ [ea] đọc ngắn /e/ cực hay nhầm (bread, head, breath, breakfast, pleasure) và phân biệt rõ [s] đọc /ʒ/ vs /z/.',
  },
  {
    id: 'p207_210',
    pages: 'Trang 207–210',
    shortTitle: 'Bài 57: bespeak – impeach',
    title: 'Bài học 57: [ea] đọc /iː/, Sơ đồ [ch] & 3 Ngoại lệ Trang 210',
    goal: 'Thuộc 84 từ [ea] đọc dài /iː/, sơ đồ 3 âm của [ch] (/tʃ/, /k/, /ʃ/), kiểm tra phản xạ [ea] /e/ vs /iː/ và 3 ngoại lệ nhấn âm 1.',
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

function ContrastPairBox189({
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
      <div className="mb-4 border-b border-slate-100 pb-3.5">
        <div className="font-mono text-xs font-bold text-slate-500">{pages}</div>
        <p className="mt-1 text-sm font-medium text-slate-800">{stressSummary}</p>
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

                <div className={`mt-3 rounded-lg border px-3 py-2 text-xs font-bold ${st.formulaBg}`}>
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

function MindmapPanel189({
  centerWord,
  subtitle,
  branches,
  rightSlot,
}: {
  centerWord: string;
  subtitle?: string;
  branches: MindmapBranch189[];
  rightSlot?: React.ReactNode;
}) {
  const toneMap: Record<MindmapBranch189['tone'], string> = {
    red: 'border-rose-200 bg-rose-50/50 text-rose-900',
    amber: 'border-amber-200 bg-amber-50/50 text-amber-900',
    emerald: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
    blue: 'border-blue-200 bg-blue-50/50 text-blue-900',
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className={rightSlot ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <div className="mb-3">
            <span className="text-xs font-bold text-slate-500">
              {subtitle ?? 'Sơ đồ tư duy đánh vần 4 nhánh theo sách'}
            </span>
            <h3 className="font-display text-lg font-extrabold tracking-tight text-slate-900">
              {centerWord}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {branches.map((b) => (
              <div key={b.step} className={`rounded-xl border p-3.5 ${toneMap[b.tone]}`}>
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

interface BranchExplorerItem {
  readonly id: string;
  readonly title: string;
  readonly condition: string;
  readonly rule: string;
  readonly examples: readonly { readonly word: string; readonly ipa: string }[];
}

function ConsonantExplorer189({
  kicker,
  heading,
  branches,
  accent,
}: {
  kicker: string;
  heading: string;
  branches: readonly BranchExplorerItem[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === selectedId) ?? branches[0];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="font-mono text-xs font-bold text-blue-700">{kicker}</div>
          <h3 className="mt-0.5 font-display text-base font-extrabold text-slate-900">{heading}</h3>
        </div>

        <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1">
          {branches.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                selectedId === b.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {b.title}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 lg:col-span-5">
          <div className="text-xs font-bold text-blue-800">{current.condition}</div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700">{current.rule}</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 lg:col-span-7">
          {current.examples.map((ex) => (
            <button
              key={ex.word}
              type="button"
              onClick={() => speakEnglish(ex.word, { accent })}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 text-left hover:border-blue-400"
            >
              <div>
                <div className="font-display text-sm font-extrabold text-slate-900">{ex.word}</div>
                <div className="font-ipa text-xs font-bold text-red-700">{ex.ipa}</div>
              </div>
              <Volume2 className="h-4 w-4 shrink-0 text-blue-700" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function SimpleWordGrid189({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
}: {
  title: string;
  subtitle: string;
  words: SimpleWord189[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: { id: 0 | 1 | 2 | 3; label: string }[];
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2 | 3>(
    tableLabels ? tableLabels[0].id : 0
  );

  const visible =
    tableLabels && tableFilter !== 0 ? words.filter((w) => w.table === tableFilter) : words;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>

        {tableLabels && (
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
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

function SecondaryStressReflexGrid({
  words,
  accent,
  onDecodeWord,
}: {
  words: SecondaryStressWord189[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2>(1);
  const [quizMode, setQuizMode] = useState(true);
  const [picks, setPicks] = useState<Record<string, '/iː/' | '/e/' | '/æ/'>>({});

  const scoped = tableFilter === 0 ? words : words.filter((w) => w.table === tableFilter);
  const answeredCount = scoped.filter((w) => Boolean(picks[w.word])).length;
  const correctCount = scoped.filter((w) => picks[w.word] === w.secondarySound).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">
            Thực hành Trang 191 · 29 từ dài đuôi -ation (Trọng âm chính &apos; · Trọng âm phụ ,)
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Đoán nhanh nguyên âm ở vị trí TRỌNG ÂM PHỤ (,) đọc /iː/, /e/ hay /æ/ (Mẹo: săn 4 từ
            gốc [e]+1 PA+[ia] đọc /ˌiː/: abbreviation, alleviation, appreciation, mediation!).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {(
              [
                { id: 1, label: 'Bảng ① (15 từ)' },
                { id: 2, label: 'Bảng ② (14 từ)' },
                { id: 0, label: 'Tất cả (29 từ)' },
              ] as const
            ).map((t) => (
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

          <button
            type="button"
            onClick={() => setQuizMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
              quizMode
                ? 'border-blue-300 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {quizMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {quizMode ? 'Đang ẩn IPA · Tự đoán âm phụ' : 'Đang hiện toàn bộ IPA'}
          </button>
        </div>
      </div>

      {quizMode && (
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-emerald-700 tabular-nums">
              Đúng {correctCount}/{scoped.length}
            </span>
            <span className="font-mono text-slate-500 tabular-nums">
              Đã làm {answeredCount}/{scoped.length}
            </span>
          </div>
          {answeredCount > 0 && (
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
      )}

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {scoped.map((w) => {
          const picked = picks[w.word];
          const answered = Boolean(picked);
          const isRight = picked === w.secondarySound;

          return (
            <div
              key={w.word}
              className={`flex flex-col justify-between rounded-xl border p-3.5 ${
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
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {quizMode ? (
                <div className="mt-3">
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['/iː/', '/e/', '/æ/'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setPicks((prev) => ({ ...prev, [w.word]: opt }));
                          speakEnglish(w.word, { accent });
                        }}
                        className={`rounded-lg border px-2 py-1.5 font-ipa text-xs font-bold transition-colors ${
                          answered && w.secondarySound === opt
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
                      <span>
                        Phụ: <strong>{w.secondary}</strong> · Chính: <strong>{w.primary}</strong>
                      </span>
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
                <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-2 text-[11px] text-slate-600">
                  <span>
                    Phụ: <strong className="text-blue-700">{w.secondary}</strong> · {w.cue}
                  </span>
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

function StressRuleReflexGrid189({
  title,
  subtitle,
  suffixTag,
  words,
  accent,
  onDecodeWord,
  tableLabels,
}: {
  title: string;
  subtitle: string;
  suffixTag: string;
  words: StressRuleWord189[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: { id: 0 | 1 | 2 | 3; label: string }[];
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2 | 3>(
    tableLabels ? tableLabels[0].id : 0
  );
  const [quizMode, setQuizMode] = useState(true);
  const [picks, setPicks] = useState<Record<string, '1_pa' | '2_pa'>>({});

  const scoped =
    tableLabels && tableFilter !== 0 ? words.filter((w) => w.table === tableFilter) : words;
  const answeredCount = scoped.filter((w) => Boolean(picks[w.word])).length;
  const correctCount = scoped.filter((w) => picks[w.word] === w.pattern).length;
  const onePaCount = scoped.filter((w) => w.pattern === '1_pa').length;
  const twoPaCount = scoped.filter((w) => w.pattern === '2_pa').length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tableLabels && (
            <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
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
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
              quizMode
                ? 'border-blue-300 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {quizMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {quizMode ? 'Đang ẩn IPA · Tự đoán trọng âm' : 'Đang hiện toàn bộ IPA'}
          </button>
        </div>
      </div>

      {quizMode && (
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono font-bold text-emerald-700 tabular-nums">
              Đúng {correctCount}/{scoped.length}
            </span>
            <span className="font-mono text-slate-500 tabular-nums">
              Đã làm {answeredCount}/{scoped.length}
            </span>
            <span className="text-slate-500">
              (<strong className="text-blue-700">{onePaCount}</strong> từ cách {suffixTag} 1 âm ·{' '}
              <strong className="text-amber-700">{twoPaCount}</strong> từ ngay trước {suffixTag})
            </span>
          </div>
          {answeredCount > 0 && (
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
      )}

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {scoped.map((w) => {
          const picked = picks[w.word];
          const answered = Boolean(picked);
          const isRight = picked === w.pattern;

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
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {quizMode ? (
                <div className="mt-3">
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: '1_pa', label: 'Cách 1 âm' },
                        { id: '2_pa', label: `Trước ${suffixTag}` },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setPicks((prev) => ({ ...prev, [w.word]: opt.id }));
                          speakEnglish(w.word, { accent });
                        }}
                        className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors whitespace-nowrap ${
                          answered && w.pattern === opt.id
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
                  <span className="text-[11px] text-slate-600">
                    <strong className={w.pattern === '1_pa' ? 'text-blue-700' : 'text-amber-800'}>
                      {w.stressLabel}
                    </strong>{' '}
                    · {w.cue}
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

// =========================================================================
// MAIN VIEW: TRANG 189 – 210 (7 CHẶNG · BÀI 51 → BÀI 57)
// =========================================================================

export default function Pages189To210View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages211To231,
}: Pages189To210ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter189Id>('p189_191');

  // Chặng 7 (Bài 57): [ea] /e/ vs /iː/ contrast quiz
  const [eaQuizPicks, setEaQuizPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_189_210.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_189_210[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter189Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const eaQuizScore = B57_EA_CONTRAST_QUIZ.filter(
    (q) => eaQuizPicks[q.word] === q.correct
  ).length;

  return (
    <div className="space-y-6">
      {/* 7-Stage Stepper (Trang 189 -> Trang 210) */}
      <nav
        aria-label="Chọn chặng từ Trang 189 đến Trang 210"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7"
      >
        {CHAPTERS_189_210.map((ch, idx) => {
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
              Phần IV · Nguyên âm [e] (Bài 51 – Bài 57)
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
      {/* CHẶNG 1 · TRANG 189 – 191 · BÀI 51: preparation – acceleration     */}
      {/* ================================================================= */}
      {activeChapter === 'p189_191' && (
        <div className="space-y-6">
          <ContrastPairBox189
            pages="Trang 189 – 190 · Bài học 51"
            stressSummary="Từ dài 4–5 âm tiết có [io]: Trọng âm CHÍNH (') ngay trước [io] (đọc cao, kéo dài, dấu sắc); Trọng âm PHỤ (,) cách trọng âm chính 1 âm tiết (đọc NGANG, không sắc không huyền)!"
            accent={accent}
            left={{
              kicker: '4 âm tiết · Phụ (,) ở [pre] → Chính (\') ở [ra]',
              word: 'preparation',
              ipa: '/ˌpre.pəˈreɪ.ʃən/',
              formula: "Phụ /ˌpre/ (Ngang) → nhẹ /pə/ (Huyền) → Chính /ˈreɪ/ (Sắc)",
              reason:
                "Ngay trước [io] là [ra] → trọng âm chính /ˈreɪ/. Lùi lại cách 1 âm là [pre] → trọng âm phụ /ˌpre/ đọc ngang giọng (không thêm dấu sắc hay huyền).",
              steps: ['/ˈreɪ.ʃən/', '/ˌpre.pə/', '/ˌpre.pəˈreɪ.ʃən/'],
              vietGuide: 'pre (ngang) – pờ (huyền) – rấy (sắc) – sần (huyền)',
              tone: 'blue',
            }}
            right={{
              kicker: '5 âm tiết · Phụ (,) ở [ce] → Chính (\') ở [ra]',
              word: 'acceleration',
              ipa: '/əkˌse.ləˈreɪ.ʃən/',
              formula: "Cụm [cc]=/ks/ · Phụ /ˌse/ (Ngang) → Chính /ˈreɪ/ (Sắc)",
              reason:
                "Trọng âm chính ở [ra] (/ˈreɪ/), trọng âm phụ cách 1 âm ở [ce] (/ˌse/). Âm đầu [ac] và âm giữa [le] đều không nhấn nên đọc nhẹ dấu huyền.",
              steps: ['/ˈreɪ.ʃən/', '/ˌse.lə/', '/əkˌse.ləˈreɪ.ʃən/'],
              vietGuide: 'ờk – se (ngang) – lờ – rấy (sắc) – sần',
              tone: 'emerald',
            }}
          />

          <MindmapPanel189
            centerWord="PREPARATION"
            branches={B51_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-800">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  Bí kíp 3 tầng cao độ khi đọc từ dài (Trang 189)
                </div>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3">
                    <div className="font-bold text-rose-900">1. Trọng âm chính (&apos;) — CAO NHẤT</div>
                    <div className="mt-0.5 text-slate-700">
                      Đọc cao, rõ, kéo dài và thêm <strong>DẤU SẮC</strong> (/ˈreɪ/).
                    </div>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                    <div className="font-bold text-amber-900">2. Trọng âm phụ (,) — NGANG BẰNG</div>
                    <div className="mt-0.5 text-slate-700">
                      Đọc rõ nguyên âm ở giọng <strong>NGANG</strong>, không thêm sắc hay huyền
                      (/ˌpre/, /ˌse/).
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3">
                    <div className="font-bold text-slate-800">3. Âm không nhấn — HẠ NHẸ</div>
                    <div className="mt-0.5 text-slate-600">
                      Hạ thấp giọng, thêm <strong>DẤU HUYỀN</strong> (/pə/, /ʃən/).
                    </div>
                  </div>
                </div>
              </div>
            }
          />

          <SecondaryStressReflexGrid
            words={B51_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 192 – 194 · BÀI 52: credible – assemble ([le])     */}
      {/* ================================================================= */}
      {activeChapter === 'p192_194' && (
        <div className="space-y-6">
          <ContrastPairBox189
            pages="Trang 192 – 193 · Bài học 52"
            stressSummary="Từ 3 âm tiết trở lên có [le] ở cuối (trừ hậu tố [able]): Trước [le] có 1 phụ âm → trọng âm CÁCH [le] 1 âm; có 2 phụ âm → trọng âm NGAY TRƯỚC [le]!"
            accent={accent}
            left={{
              kicker: 'Trước [le] có 1 PA [b] → Cách [le] 1 âm',
              word: 'credible',
              ipa: '/ˈkre.dɪ.bəl/',
              formula: '1 PA [b] trước [le] → nhảy lùi 1 âm nhấn [cre] (/e/)',
              reason:
                'Trước [le] chỉ có 1 phụ âm [b] → trọng âm rơi cách [le] 1 âm tiết là [cre] (/ˈkre/). Âm [di] không nhấn đọc /dɪ/, [ble] đọc nhẹ /bəl/.',
              steps: ['/ˈkre/', '/ˈkre.dɪ/', '/ˈkre.dɪ.bəl/'],
              vietGuide: 'cré-đì-bồl (nhấn rõ âm 1)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trước [le] có 2 PA [mb] → Ngay trước [le]',
              word: 'assemble',
              ipa: '/əˈsem.bəl/',
              formula: '2 PA [mb] trước [le] → nhấn sát ngay trước [le] là [sem]',
              reason:
                'Trước [le] có 2 phụ âm [m, b] → trọng âm đứng ngay trước [le] là âm [sem] (/ˈsem/). Âm đầu [a] nhẹ đọc /ə/, đuôi [ble] đọc /bəl/.',
              steps: ['/ˈsem/', '/ˈsem.bəl/', '/əˈsem.bəl/'],
              vietGuide: 'ờ-sém-bồl (nhấn gọn âm 2)',
              tone: 'amber',
            }}
          />

          <MindmapPanel189
            centerWord="ASSEMBLE"
            branches={B52_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  3 Từ ngoại lệ Trang 193 (Cực hay gặp!)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Bấm từng từ để nghe — đặc biệt chú ý chữ <strong>[h] câm</strong> trong{' '}
                  <strong>vehicle</strong>:
                </p>
                <div className="mt-3 space-y-2">
                  {B52_EXCEPTIONS.map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="flex w-full items-center justify-between rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-left hover:border-amber-400"
                    >
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-sm font-extrabold text-slate-900">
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

          <StressRuleReflexGrid189
            title="Thực hành Trang 194 · 40 từ đuôi [le] phản xạ vị trí Trọng âm"
            subtitle="So sánh ngay các từ 2 PA (dissemble, resemble, example) với các từ 1 PA (edible, flexible, terrible, incredible, perceptible...)."
            suffixTag="[le]"
            words={B52_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (Trộn 1 PA & 2 PA · 20 từ)' },
              { id: 2, label: 'Bảng ② (20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 195 – 197 · BÀI 53: electric – domestic ([ic])     */}
      {/* ================================================================= */}
      {activeChapter === 'p195_197' && (
        <div className="space-y-6">
          <ContrastPairBox189
            pages="Trang 195 – 196 · Bài học 53"
            stressSummary="Từ có đuôi [ic] (và [ical]): Trọng âm (') LUÔN rơi vào nguyên âm ngay trước [ic]! Nguyên âm [e] trước [ic] không thuộc quy luật /iː/ nên LUÔN đọc gọn /e/."
            accent={accent}
            left={{
              kicker: 'Trọng âm ngay trước [ic] → [lec] (/e/)',
              word: 'electric',
              ipa: '/ɪˈlek.trɪk/',
              formula: 'Nhấn [lec] · [e]→/e/ · [c] cuối→/k/ · [ic]→/ɪk/',
              reason:
                'Ngay trước [ic] là âm [lec] → trọng âm rơi vào [e] và đọc gọn /e/. Chữ [c] ở cuối đọc /k/, nên [ic] đọc nhẹ /ɪk/ (thêm dấu huyền).',
              steps: ['/ˈlek/', '/ˈlek.trɪk/', '/ɪˈlek.trɪk/'],
              vietGuide: 'ì-léc-trìk (nhấn gọn léc)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trọng âm ngay trước [ic] → [mes] (/e/)',
              word: 'domestic',
              ipa: '/dəˈmes.tɪk/',
              formula: 'Nhấn [mes] · [o] nhẹ→/ə/ · [ic]→/ɪk/',
              reason:
                'Ngay trước [ic] là âm [mes] → đọc /ˈmes/. Tiền tố [do] không nhấn giảm về /də/, đuôi [tic] thêm dấu huyền thành /tɪk/.',
              steps: ['/ˈmes/', '/ˈmes.tɪk/', '/dəˈmes.tɪk/'],
              vietGuide: 'đờ-més-tìk (nhấn gọn més)',
              tone: 'amber',
            }}
          />

          <ConsonantExplorer189
            kicker="Trang 196 · Sơ đồ 4 cách đọc Phụ âm [c]"
            heading="Nhìn chữ đứng ngay sau [c] để bật đúng 1 trong 4 âm (/ʃ/, /s/, /k/, /tʃ/)"
            branches={B53_CONSONANT_C_BRANCHES}
            accent={accent}
          />

          <MindmapPanel189 centerWord="ELECTRIC" branches={B53_MINDMAP} />

          <SimpleWordGrid189
            title="Thực hành Trang 197 · 40 từ đuôi [ic, ical] nhấn vào [e] (/e/)"
            subtitle="Chú ý 5 từ 4 âm tiết ở Bảng ② có thêm trọng âm phụ (,) cách 1 âm: academic, alphabetic, epileptic, energetic, epidemic!"
            words={B53_PRACTICE_WORDS}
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
      {/* CHẶNG 4 · TRANG 198 – 200 · BÀI 54: editor – director ([or])       */}
      {/* ================================================================= */}
      {activeChapter === 'p198_200' && (
        <div className="space-y-6">
          <ContrastPairBox189
            pages="Trang 198 – 199 · Bài học 54"
            stressSummary="Từ có [or] ở cuối (trừ [ator]): Trước [or] có 1 phụ âm → trọng âm CÁCH [or] 1 âm; trước [or] có 2 phụ âm → trọng âm NGAY TRƯỚC [or]! Đuôi [or] không nhấn đọc /ə/."
            accent={accent}
            left={{
              kicker: 'Trước [or] có 1 PA [t] → Cách [or] 1 âm',
              word: 'editor',
              ipa: '/ˈe.dɪ.tə/',
              formula: '1 PA [t] trước [or] → nhảy lùi 1 âm nhấn [e] (/e/)',
              reason:
                'Trước [or] chỉ có 1 phụ âm [t] → trọng âm cách [or] 1 âm là âm [e] đầu tiên (/ˈe/). Hai âm sau không nhấn đọc nhẹ /dɪ.tə/.',
              steps: ['/ˈe/', '/ˈe.dɪ/', '/ˈe.dɪ.tə/'],
              vietGuide: 'é-đì-tờ (nhấn rõ âm 1)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trước [or] có 2 PA [ct] → Ngay trước [or]',
              word: 'director',
              ipa: '/dɪˈrek.tə/',
              formula: '2 PA [ct] trước [or] → nhấn ngay âm trước nó [rec] (/e/)',
              reason:
                'Trước [or] có 2 phụ âm [c, t] → trọng âm rơi sát ngay trước [or] là âm [rec] (/ˈrek/). Tiền tố [di] nhẹ đọc /dɪ/, đuôi [tor] đọc /tə/.',
              steps: ['/ˈrek/', '/ˈrek.tə/', '/dɪˈrek.tə/'],
              vietGuide: 'đì-réc-tờ (nhấn gọn âm 2)',
              tone: 'amber',
            }}
          />

          <MindmapPanel189 centerWord="DIRECTOR" branches={B54_MINDMAP} />

          <StressRuleReflexGrid189
            title="Thực hành Trang 200 · 40 từ đuôi [or] phản xạ vị trí Trọng âm"
            subtitle="Đếm nhanh phụ âm trước [or] (nhớ [ph] trong metaphor coi là 1 PA → nhấn âm 1 /ˈme.tə.fə/!)."
            suffixTag="[or]"
            words={B54_PRACTICE_WORDS}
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
      {/* CHẶNG 5 · TRANG 201 – 203 · BÀI 55: parental – decimal ([al])      */}
      {/* ================================================================= */}
      {activeChapter === 'p201_203' && (
        <div className="space-y-6">
          <ContrastPairBox189
            pages="Trang 201 – 202 · Bài học 55"
            stressSummary="Từ có đuôi [al] ở cuối: Trước [al] có 1 phụ âm HOẶC nguyên âm (như u trong manual, actual) → trọng âm CÁCH [al] 1 âm; có 2 phụ âm → trọng âm NGAY TRƯỚC [al]!"
            accent={accent}
            left={{
              kicker: 'Trước [al] có 2 PA [nt] → Ngay trước [al]',
              word: 'parental',
              ipa: '/pəˈren.təl/',
              formula: '2 PA [nt] trước [al] → nhấn ngay [ren] (/e/)',
              reason:
                'Trước [al] có 2 phụ âm [n, t] → trọng âm rơi ngay trước [al] là [ren] (/ˈren/). Chữ [a] ở đầu và ở đuôi [al] đều không nhấn → đọc nhẹ /ə/.',
              steps: ['/ˈren/', '/ˈren.təl/', '/pəˈren.təl/'],
              vietGuide: 'pờ-rén-tồl (nhấn gọn âm 2)',
              tone: 'amber',
            }}
            right={{
              kicker: 'Trước [al] có 1 PA [m] → Cách [al] 1 âm',
              word: 'decimal',
              ipa: '/ˈde.sɪ.məl/',
              formula: '1 PA [m] trước [al] → nhấn [de] · [c]+i=/s/',
              reason:
                'Trước [al] chỉ có 1 phụ âm [m] → trọng âm cách [al] 1 âm là [de] (/ˈde/). Chữ [c] đứng trước [i] đọc /s/ → [ci] đọc nhẹ dấu huyền /sɪ/.',
              steps: ['/ˈde/', '/ˈde.sɪ/', '/ˈde.sɪ.məl/'],
              vietGuide: 'đé-sì-mồl (nhấn rõ âm 1)',
              tone: 'blue',
            }}
            bottomNote={{
              title: 'Bí quyết siêu nhanh cho nhóm đuôi -ual',
              text: 'Hễ thấy đuôi [-ual] (manual, actual, casual, gradual, sensual, textual, annual, factual, eventual, conceptual) → trước [al] là nguyên âm [u] ⇒ trọng âm LUÔN cách [al] 1 âm (rơi ngay trước [ual])!',
            }}
          />

          <MindmapPanel189 centerWord="PARENTAL" branches={B55_MINDMAP} />

          <StressRuleReflexGrid189
            title="Thực hành Trang 202 – 203 · 56 từ đuôi [al] (kèm 4 từ ôn [or])"
            subtitle="Chú ý từ cerebral /ˈse.rɪ.brəl/ có [br] tính là 1 PA → nhấn cách [al] 1 âm; còn orchestral /ɔːˈkes.trəl/ có [str] (3 PA) → nhấn ngay trước [al]!"
            suffixTag="[al]"
            words={B55_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 3, label: 'Trang 202 · Bảng mẫu (16 từ)' },
              { id: 1, label: 'Trang 203 · Bảng ① (20 từ)' },
              { id: 2, label: 'Trang 203 · Bảng ② (20 từ)' },
              { id: 0, label: 'Tất cả (56 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 204 – 206 · BÀI 56: pleasant – measurable ([ea]/e/)*/}
      {/* ================================================================= */}
      {activeChapter === 'p204_206' && (
        <div className="space-y-6">
          <ContrastPairBox189
            pages="Trang 204 – 205 · Bài học 56"
            stressSummary="Từ có tổ hợp [ea] → trọng âm (') rơi vào chính [ea]! [ea] có 2 cách đọc là /iː/ và /e/ (không có quy tắc cố định); Bài 56 gom trọn 40 từ [ea] đọc ngắn /e/ hay dùng nhất để bạn nhớ một lần!"
            accent={accent}
            left={{
              kicker: '[ea] → /e/ · [s] giữa 2 nguyên âm → /z/',
              word: 'pleasant',
              ipa: '/ˈple.zənt/',
              formula: 'Nhấn [plea] → /ˈple/ · [s] giữa 2 NA → /z/',
              reason:
                'Trọng âm rơi thẳng vào [ea] và thuộc nhóm đọc ngắn /e/. Chữ [s] kẹp giữa 2 nguyên âm [a] và [a] (không có u, ia, io) → đọc rung /z/.',
              steps: ['/ˈple/', '/ˈple.zənt/'],
              vietGuide: 'plé-zần-t (nhấn gọn plé)',
              tone: 'blue',
            }}
            right={{
              kicker: '[ea] → /e/ · Nguyên âm + [s] + [u] → /ʒ/',
              word: 'measurable',
              ipa: '/ˈme.ʒə.rə.bəl/',
              formula: 'Nhấn [mea] → /ˈme/ · NA + [s] + [u] → /ʒ/',
              reason:
                'Trọng âm rơi vào [ea] đọc ngắn /e/. Chữ [s] đứng giữa nguyên âm [a] và [u] → rơi vào TH(2) của sơ đồ [s], đọc rung êm /ʒ/ (giống measure, pleasure, treasure)!',
              steps: ['/ˈme/', '/ˈme.ʒə.rə.bəl/'],
              vietGuide: 'mé-giờ-rờ-bồl (âm /ʒ/ uốn nhẹ môi)',
              tone: 'emerald',
            }}
          />

          <ConsonantExplorer189
            kicker="Trang 205 · Sơ đồ 4 cách đọc Phụ âm [s]"
            heading="Phân biệt rạch ròi khi nào [s] đọc /ʃ/, /ʒ/, /z/ hay /s/"
            branches={B56_CONSONANT_S_BRANCHES}
            accent={accent}
          />

          <MindmapPanel189 centerWord="PLEASANT" branches={B56_MINDMAP} />

          <SimpleWordGrid189
            title="Thực hành Trang 206 · Trọn bộ 40 từ [ea] đọc ngắn /e/ cực hay gặp"
            subtitle="Mẹo gom nhóm nhớ nhanh: (1) Quá khứ -t: dealt, leant, dreamt, leapt, meant; (2) Đuôi -ead/-ealth: bread, dead, head, spread, health, wealth, stealth; (3) Đuôi -easure/-eather: pleasure, measure, treasure, feather, leather, weather."
            words={B56_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ ngắn)' },
              { id: 2, label: 'Bảng ② (20 từ 2 âm tiết)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 207 – 210 · BÀI 57: bespeak – impeach ([ea]→/iː/)  */}
      {/* ================================================================= */}
      {activeChapter === 'p207_210' && (
        <div className="space-y-6">
          <ContrastPairBox189
            pages="Trang 207 – 208 · Bài học 57"
            stressSummary="Từ có [ea] → trọng âm (') rơi ngay vào [ea]. Ngoài nhóm từ đọc /e/ ở Bài 56, phần lớn các từ có [ea] trong tiếng Anh đều đọc căng dài /iː/!"
            accent={accent}
            left={{
              kicker: '[ea] nhấn trọng âm → căng dài /iː/',
              word: 'bespeak',
              ipa: '/bɪˈspiːk/',
              formula: 'Nhấn [peak] → /ˈspiːk/ · [be] nhẹ → /bɪ/',
              reason:
                'Trọng âm rơi vào âm [ea] đọc kéo dài /iː/. Tiền tố [be] không nhấn đọc nhẹ /bɪ/ (thêm dấu huyền).',
              steps: ['/ˈpiːk/', '/bɪˈspiːk/'],
              vietGuide: 'bì-sờ-pík (kéo dài pík)',
              tone: 'blue',
            }}
            right={{
              kicker: '[ea] → /iː/ · [ch] quy luật chung → /tʃ/',
              word: 'impeach',
              ipa: '/ɪmˈpiːtʃ/',
              formula: 'Nhấn [peach] → /ˈpiːtʃ/ · [im] nhẹ → /ɪm/',
              reason:
                'Trọng âm rơi vào [ea] đọc /iː/, [ch] theo quy luật chung đọc bật mạnh /tʃ/. Tiền tố [im] không nhấn đọc nhẹ /ɪm/.',
              steps: ['/ˈpiːtʃ/', '/ɪmˈpiːtʃ/'],
              vietGuide: 'ìm-pích (kéo dài pí rồi bật /tʃ/)',
              tone: 'emerald',
            }}
          />

          <ConsonantExplorer189
            kicker="Trang 208 · Sơ đồ 3 cách đọc Phụ âm [ch]"
            heading="Khi nào [ch] đọc /tʃ/ (chuẩn Anh), /k/ (Hy Lạp) hay /ʃ/ (Pháp)?"
            branches={B57_CONSONANT_CH_BRANCHES}
            accent={accent}
          />

          <MindmapPanel189
            centerWord="IMPEACH"
            branches={B57_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  3 Từ ngoại lệ Trang 210 (KHÔNG nhấn [ea]!)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Dù có [ea] ở âm 2, 3 danh từ cực thông dụng này lại nhấn trọng âm vào âm 1:
                </p>
                <div className="mt-3 space-y-2">
                  {B57_EXCEPTIONS.map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="flex w-full items-center justify-between rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-left hover:border-amber-400"
                    >
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-sm font-extrabold text-slate-900">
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

          {/* Interactive 8-word [ea] Contrast Quiz: Bài 56 (/e/) vs Bài 57 (/iː/) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Thử phản xạ [ea]: Đọc ngắn /e/ (Bài 56) hay đọc dài /iː/ (Bài 57)?
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Kiểm tra ngay 8 từ dễ nhầm nhất (đặc biệt cặp breath vs breathe và sweat vs seat):
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {eaQuizScore}/{B57_EA_CONTRAST_QUIZ.length}
                </span>
                {Object.keys(eaQuizPicks).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setEaQuizPicks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {B57_EA_CONTRAST_QUIZ.map((q) => {
                const picked = eaQuizPicks[q.word];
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
                      {(['/e/', '/iː/'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setEaQuizPicks((prev) => ({ ...prev, [q.word]: opt }));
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

          <SimpleWordGrid189
            title="Thực hành Trang 209 – 210 · 84 từ [ea] đọc dài /iː/"
            subtitle="Luyện mở rộng dần từ Bảng ① (1 âm tiết) → Bảng ② (2 âm tiết) → Bảng ③ (từ đa âm tiết và các biến thể -ing, -able)."
            words={B57_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ)' },
              { id: 2, label: 'Bảng ② (24 từ)' },
              { id: 3, label: 'Bảng ③ (40 từ)' },
              { id: 0, label: 'Tất cả (84 từ)' },
            ]}
          />

          {/* Grand Summary Card Trang 189 - 210 */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="font-mono text-xs font-bold text-emerald-300">
              TỔNG KẾT TRANG 189 – 210 · 4 BỘ QUY LUẬT VÀNG (BÀI 51 → BÀI 57)
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              Trọn bộ 5 đuôi đếm phụ âm + 3 sơ đồ phụ âm biến đổi [c], [s], [ch]!
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-blue-300">Trọng âm phụ (,) & Đuôi [ic]</div>
                <div className="mt-1 text-slate-200">
                  (,) cách (&apos;) 1 âm đọc NGANG (preparation). Trước [ic]: nhấn ngay trước nó, [e]→/e/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-amber-300">Bộ ngũ [ive, ant, le, or, al]</div>
                <div className="mt-1 text-slate-200">
                  Dùng chung 1 mẹo: 1 PA (hoặc NA) → cách đuôi 1 âm; 2 PA → ngay trước đuôi!
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-emerald-300">3 Phụ âm [c], [s], [ch]</div>
                <div className="mt-1 text-slate-200">
                  [c]: /ʃ, s, k, tʃ/ · [s]: /ʃ, ʒ, z, s/ (measurable /ʒ/ vs pleasant /z/) · [ch]: /tʃ, k, ʃ/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-rose-300">Cụm [ea] & Ngoại lệ</div>
                <div className="mt-1 text-slate-200">
                  [ea] nhấn chính nó (/e/ Bài 56 vs /iː/ Bài 57). Nhớ ngoại lệ: vehicle, colleague,
                  decrease, increase.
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_189_210[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/7)
        </span>

        {chapterIdx < CHAPTERS_189_210.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_189_210[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_189_210[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : onOpenPages211To231 ? (
          <button
            type="button"
            onClick={onOpenPages211To231}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Học tiếp Trang 211 – 231 (Phần V · Bài 58 – 64)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('curriculum', 'l-p5-1')}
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
