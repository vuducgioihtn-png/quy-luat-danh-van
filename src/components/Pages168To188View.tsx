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
  B44_MINDMAP,
  B44_PRACTICE_WORDS,
  B45_MINDMAP,
  B45_TABLE1_IU,
  B45_TABLE2_IO_REVIEW,
  B46_MINDMAP,
  B46_PRACTICE_WORDS,
  B47_MINDMAP,
  B47_TABLE1_DE_ING,
  B47_TABLE2_ATE_REVIEW,
  B48_EXCEPTIONS,
  B48_MINDMAP,
  B48_PRACTICE_WORDS,
  B49_MINDMAP,
  B49_SINGLE_CONSONANT_CLUSTERS,
  B49_TABLE1_ANT,
  B49_TABLE2_IC_REVIEW,
  B50_MINDMAP,
  B50_PRACTICE_WORDS,
  IA_IE_IO_IU_BRANCHES,
  MindmapBranch168,
  MixedDeIngWord168,
  SimpleWord168,
  StressRuleWord168,
  VowelEReflexWord168,
} from '../data/pages168To188Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages168To188ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages189To210?: () => void;
}

type Chapter168Id =
  | 'p168_170'
  | 'p171_173'
  | 'p174_176'
  | 'p177_179'
  | 'p180_182'
  | 'p183_185'
  | 'p186_188';

const CHAPTERS_168_188: {
  id: Chapter168Id;
  pages: string;
  shortTitle: string;
  title: string;
  goal: string;
}[] = [
  {
    id: 'p168_170',
    pages: 'Trang 168–170',
    shortTitle: 'Bài 44: deletion – detection',
    title: 'Bài học 44: Đuôi [io] & Sơ đồ nhận dạng [ia, ie, io, iu]',
    goal: 'Đặt trọng âm ngay trước [io], phân biệt [e] đọc /iː/ vs /e/, và thuộc lòng quy luật [io] đọc /ə/ sau [s, g, c, t] vs /i.ə/ sau phụ âm khác.',
  },
  {
    id: 'p171_173',
    pages: 'Trang 171–173',
    shortTitle: 'Bài 45: medium – millennium',
    title: 'Bài học 45: Đuôi [iu] → /i.ə/ & Đếm phụ âm sau [e]',
    goal: 'Nhận dạng nhanh [e]+1 PA+[iu] → /iː/ (medium, genius, helium) vs 2 PA → /e/ (millennium, compendium) kèm 34 từ thực hành phản xạ.',
  },
  {
    id: 'p174_176',
    pages: 'Trang 174–176',
    shortTitle: 'Bài 46: convenience – ingredient',
    title: 'Bài học 46: Đuôi [ien, ie] & Phân biệt /i.ə/ vs /ə/',
    goal: 'Làm chủ từ dài có [ien] (convenience, ingredient, obedience vs sentient, insentient) và luyện 40 từ kết hợp [ien] & [io].',
  },
  {
    id: 'p177_179',
    pages: 'Trang 177–179',
    shortTitle: 'Bài 47: defaming – demanding',
    title: 'Bài học 47: [de] + NA + [ing] & Luyện trộn [a] – [e]',
    goal: 'Đặt trọng âm vào âm 2, đọc nhẹ [de]→/dɪ/ (dấu huyền), và thực hành 28 từ trộn cả [a] (/eɪ/ vs /æ/) lẫn [e] (/iː/ vs /e/) + 9 từ [ate].',
  },
  {
    id: 'p180_182',
    pages: 'Trang 180–182',
    shortTitle: 'Bài 48: negative – affective',
    title: 'Bài học 48: Quy luật trọng âm [ive] (1 PA vs 2 PA) & 4 Ngoại lệ',
    goal: 'Đếm 1 phụ âm (cách [ive] 1 âm) vs 2 phụ âm (ngay trước [ive]), đọc nhẹ [ive]→/ɪv/, thuộc 4 ngoại lệ và tự đoán trọng âm 40 từ Trang 182.',
  },
  {
    id: 'p183_185',
    pages: 'Trang 183–185',
    shortTitle: 'Bài 49: elephant – appellant',
    title: 'Bài học 49: Đuôi [ant] & 6 Cụm [ph, br, cr, dr, gr, tr] = 1 PA',
    goal: 'Áp dụng quy luật 1 PA vs 2 PA cho đuôi [ant], ghi nhớ 6 cụm đôi tính như 1 phụ âm (elephant, celebrant, emigrant) và ôn 16 từ [ic/ical].',
  },
  {
    id: 'p186_188',
    pages: 'Trang 186–188',
    shortTitle: 'Bài 50: comedian – potential',
    title: 'Bài học 50: Đuôi [ia] & Tổng kết trọn bộ [ia, ie, io, iu]',
    goal: 'Phân biệt sắc nét comedian (/iː/ + /i.ə/) vs potential (/e/ + /ə/), săn 2 từ /iː/ trong Bảng ① và tổng ôn 40 từ Trang 188.',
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

function ContrastPairBox168({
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

function MindmapPanel168({
  centerWord,
  subtitle,
  branches,
  rightSlot,
}: {
  centerWord: string;
  subtitle?: string;
  branches: MindmapBranch168[];
  rightSlot?: React.ReactNode;
}) {
  const toneMap: Record<MindmapBranch168['tone'], string> = {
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

function IaIeIoIuExplorer({
  accent,
  defaultBranch = 'sgct',
  pageLabel,
}: {
  accent: Accent;
  defaultBranch?: 'sgct' | 'other' | 'iu';
  pageLabel: string;
}) {
  const [branchId, setBranchId] = useState<'sgct' | 'other' | 'iu'>(defaultBranch);
  const current = IA_IE_IO_IU_BRANCHES.find((b) => b.id === branchId) ?? IA_IE_IO_IU_BRANCHES[0];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="font-mono text-xs font-bold text-blue-700">
            {pageLabel} · Sơ đồ 3 nhánh nhận dạng [ia, ie, io, iu]
          </div>
          <h3 className="mt-0.5 font-display text-base font-extrabold text-slate-900">
            Chỉ cần nhìn chữ cái ngay trước [ia, ie, io, iu] là biết đọc /ə/ hay /i.ə/!
          </h3>
        </div>

        <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-slate-50 p-1">
          {IA_IE_IO_IU_BRANCHES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBranchId(b.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                branchId === b.id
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

function SimpleWordGrid168({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
}: {
  title: string;
  subtitle: string;
  words: SimpleWord168[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="font-display text-base font-bold text-slate-900">{title}</h3>
        <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {words.map((item) => (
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

function VowelEReflexGrid168({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
}: {
  title: string;
  subtitle: string;
  words: VowelEReflexWord168[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: { id: 0 | 1 | 2; label: string }[];
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2>(tableLabels ? tableLabels[0].id : 0);
  const [quizMode, setQuizMode] = useState(true);
  const [soundFilter, setSoundFilter] = useState<'all' | '/iː/' | '/e/'>('all');
  const [picks, setPicks] = useState<Record<string, '/iː/' | '/e/'>>({});

  const scoped =
    tableLabels && tableFilter !== 0 ? words.filter((w) => w.table === tableFilter) : words;

  const visible = quizMode
    ? scoped
    : soundFilter === 'all'
    ? scoped
    : scoped.filter((w) => w.sound === soundFilter);

  const answeredCount = scoped.filter((w) => Boolean(picks[w.word])).length;
  const correctCount = scoped.filter((w) => picks[w.word] === w.sound).length;
  const longCount = scoped.filter((w) => w.sound === '/iː/').length;
  const shortCount = scoped.filter((w) => w.sound === '/e/').length;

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

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        {quizMode ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono font-bold text-emerald-700 tabular-nums">
              Đúng {correctCount}/{scoped.length}
            </span>
            <span className="font-mono text-slate-500 tabular-nums">
              Đã làm {answeredCount}/{scoped.length}
            </span>
            <span className="text-slate-500">
              (Nhóm này có <strong className="text-blue-700">{longCount}</strong> từ /iː/ &{' '}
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
                  ? `Tất cả (${scoped.length})`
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
            Làm lại
          </button>
        )}
      </div>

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
                    {(['/iː/', '/e/'] as const).map((opt) => (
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
              ) : (
                <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-2">
                  <span
                    className={`font-ipa text-xs font-bold ${
                      w.sound === '/iː/' ? 'text-blue-700' : 'text-amber-800'
                    }`}
                  >
                    {w.sound}{' '}
                    <span className="font-sans font-normal text-slate-600">· {w.cue}</span>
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

function MixedDeIngReflexGrid168({
  words,
  accent,
  onDecodeWord,
}: {
  words: MixedDeIngWord168[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [vowelFilter, setVowelFilter] = useState<'all' | 'a' | 'e'>('all');
  const [quizMode, setQuizMode] = useState(true);
  const [picks, setPicks] = useState<Record<string, string>>({});

  const scoped =
    vowelFilter === 'all' ? words : words.filter((w) => w.vowel === vowelFilter);
  const answeredCount = scoped.filter((w) => Boolean(picks[w.word])).length;
  const correctCount = scoped.filter((w) => picks[w.word] === w.sound).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">
            Thực hành Trang 179 · Bảng ① (28 từ [de] + NA + [ing] trộn [a] & [e])
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Cùng 1 công thức đếm phụ âm sau nguyên âm âm 2: đúng 1 PA → /eɪ/ (với [a]) hoặc /iː/
            (với [e]); từ 2 PA trở lên → /æ/ hoặc /e/.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {(
              [
                { id: 'all', label: 'Tất cả (28)' },
                { id: 'a', label: 'Nhóm [a] (15)' },
                { id: 'e', label: 'Nhóm [e] (13)' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setVowelFilter(f.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  vowelFilter === f.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f.label}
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
            {quizMode ? 'Đang ẩn IPA · Tự đoán' : 'Hiện toàn bộ IPA'}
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

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {scoped.map((w) => {
          const picked = picks[w.word];
          const answered = Boolean(picked);
          const isRight = picked === w.sound;
          const options = w.vowel === 'a' ? (['/eɪ/', '/æ/'] as const) : (['/iː/', '/e/'] as const);

          return (
            <div
              key={w.word}
              className={`flex flex-col justify-between rounded-xl border p-3 ${
                quizMode && answered
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-rose-300 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50/30 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-base font-extrabold text-slate-900">
                      {w.word}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-slate-400">
                      [{w.vowel}]
                    </span>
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
                    {options.map((opt) => (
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
              ) : (
                <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-2">
                  <span className="text-[11px] text-slate-600">{w.cue}</span>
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

function StressRuleReflexGrid168({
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
  words: StressRuleWord168[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: { id: 0 | 1 | 2; label: string }[];
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2>(tableLabels ? tableLabels[0].id : 0);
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
// MAIN VIEW: TRANG 168 – 188 (7 CHẶNG · BÀI 44 → BÀI 50)
// =========================================================================

export default function Pages168To188View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages189To210,
}: Pages168To188ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter168Id>('p168_170');

  // Chặng 2 (Bài 45) table switcher
  const [b45Tab, setB45Tab] = useState<'iu' | 'io'>('iu');

  // Chặng 4 (Bài 47) table switcher
  const [b47Tab, setB47Tab] = useState<'de_ing' | 'ate'>('de_ing');

  // Chặng 6 (Bài 49) table switcher
  const [b49Tab, setB49Tab] = useState<'ant' | 'ic'>('ant');

  const chapterIdx = CHAPTERS_168_188.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_168_188[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter168Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 7-Stage Stepper (Trang 168 -> Trang 188) */}
      <nav
        aria-label="Chọn chặng từ Trang 168 đến Trang 188"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7"
      >
        {CHAPTERS_168_188.map((ch, idx) => {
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
              Phần IV · Nguyên âm [e] (Bài 44 – Bài 50)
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
      {/* CHẶNG 1 · TRANG 168 – 170 · BÀI 44: deletion – detection ([io])    */}
      {/* ================================================================= */}
      {activeChapter === 'p168_170' && (
        <div className="space-y-6">
          <ContrastPairBox168
            pages="Trang 168 – 169 · Bài học 44"
            stressSummary="Từ có [ia, io] → trọng âm (') nằm ngay trước [ia, io]. Nếu giữa [e] và [io] có đúng 1 phụ âm (trừ R) → [e] đọc /iː/; từ 2 phụ âm trở lên → [e] đọc /e/."
            accent={accent}
            left={{
              kicker: '[e] + 1 PA (trừ R) + [io] → /iː/',
              word: 'deletion',
              ipa: '/dɪˈliː.ʃən/',
              formula: 'Nhấn [le] · e + t (1 PA) + io → /iː/ · [tion] → /ʃən/',
              reason:
                'Trọng âm rơi ngay trước [io] là âm [le]. Giữa [e] và [io] chỉ có 1 phụ âm [t] → đọc dài /iː/. Do [io] đứng sau [t] nên đọc gọn /ə/.',
              steps: ['/ˈliː/', '/ˈliː.ʃən/', '/dɪˈliː.ʃən/'],
              vietGuide: 'đì-lí-sần (nhấn kéo dài lí)',
              tone: 'blue',
            }}
            right={{
              kicker: '[e] + 2 PA trở lên + [io] → /e/',
              word: 'detection',
              ipa: '/dɪˈtek.ʃən/',
              formula: 'Nhấn [tec] · e + ct (2 PA) + io → /e/ · [tion] → /ʃən/',
              reason:
                'Trọng âm rơi ngay trước [io] là âm [tec]. Giữa [e] và [io] có 2 phụ âm [c, t] → rơi vào TH(2), đọc ngắn /e/.',
              steps: ['/ˈtek/', '/ˈtek.ʃən/', '/dɪˈtek.ʃən/'],
              vietGuide: 'đì-téc-sần (nhấn gọn téc)',
              tone: 'amber',
            }}
          />

          <IaIeIoIuExplorer accent={accent} defaultBranch="sgct" pageLabel="Trang 169" />

          <MindmapPanel168 centerWord="DELETION" branches={B44_MINDMAP} />

          <VowelEReflexGrid168
            title="Thực hành Trang 170 · 40 từ đuôi [io] phản xạ /iː/ vs /e/"
            subtitle="Bảng ① trộn 16 từ /iː/ & 4 từ /e/ (inspection, intention, invention, mention); Bảng ② luyện tốc độ 20 từ /e/."
            words={B44_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (Trộn /iː/ & /e/ · 20 từ)' },
              { id: 2, label: 'Bảng ② (Âm /e/ · 20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 171 – 173 · BÀI 45: medium – millennium ([iu])     */}
      {/* ================================================================= */}
      {activeChapter === 'p171_173' && (
        <div className="space-y-6">
          <ContrastPairBox168
            pages="Trang 171 – 172 · Bài học 45"
            stressSummary="Từ có [ia, io, iu] → trọng âm (') nằm ở nguyên âm ngay trước nó. Lưu ý vàng Trang 171: Để nhận dạng đúng cách đọc của nguyên âm, LUÔN ĐẾM số lượng phụ âm ở phía sau!"
            accent={accent}
            left={{
              kicker: '[e] + 1 PA (trừ R) + [iu] → /iː/',
              word: 'medium',
              ipa: '/ˈmiː.di.əm/',
              formula: 'Nhấn [me] · e + d (1 PA) + iu → /iː/ · [dium] → /di.əm/',
              reason:
                'Giữa [e] và [iu] chỉ có đúng 1 phụ âm [d] → [e] đọc căng dài /iː/. Tổ hợp [iu] luôn tách rõ thành /i.ə/ (thêm dấu huyền vào /i/).',
              steps: ['/ˈmiː/', '/ˈmiː.di.əm/'],
              vietGuide: 'mí-đì-ầm (nhấn kéo dài mí)',
              tone: 'blue',
            }}
            right={{
              kicker: '[e] + 2 PA trở lên + [iu] → /e/',
              word: 'millennium',
              ipa: '/mɪˈle.ni.əm/',
              formula: 'Nhấn [le] · e + nn (2 PA) + iu → /e/ · [nium] → /ni.əm/',
              reason:
                'Giữa [e] và [iu] có 2 phụ âm [nn] → rơi vào TH(2), [e] đọc ngắn gọn /e/. Đuôi [nium] đọc nhẹ /ni.əm/.',
              steps: ['/ˈle.ni.əm/', '/mɪˈle.ni.əm/'],
              vietGuide: 'mì-lé-nì-ầm (nhấn gọn lé)',
              tone: 'amber',
            }}
          />

          <MindmapPanel168
            centerWord="MEDIUM"
            branches={B45_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-800">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  Bí quyết đọc [iu] cực chuẩn (Trang 172)
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  Khác với [ia, ie, io] phải xét 4 phụ âm [s, g, c, t], tổ hợp{' '}
                  <strong>[iu] hầu như LUÔN đọc là /i.ə/</strong> (thêm dấu huyền vào /i/):
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    { word: 'genius', ipa: '/ˈdʒiː.ni.əs/' },
                    { word: 'helium', ipa: '/ˈhiː.li.əm/' },
                    { word: 'premium', ipa: '/ˈpriː.mi.əm/' },
                    { word: 'compendium', ipa: '/kəmˈpen.dɪ.əm/' },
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
            }
          />

          {/* Tabbed Practice Arena on Page 173 */}
          <div className="space-y-3">
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB45Tab('iu')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b45Tab === 'iu'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 173 · Bảng ① (14 từ [iu]: /iː/ vs /e/)
              </button>
              <button
                type="button"
                onClick={() => setB45Tab('io')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b45Tab === 'io'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 173 · Bảng ② (20 từ ôn [io] · Săn 5 từ /iː/)
              </button>
            </div>

            {b45Tab === 'iu' ? (
              <VowelEReflexGrid168
                title="Thực hành Trang 173 · Bảng ① (14 từ đuôi [iu])"
                subtitle="Chú ý so sánh các từ 1 PA (genius, helium, magnesium, premium, tedium → /iː/) với các từ 2 PA (celsius, Belgium, compendium, millennium → /e/)."
                words={B45_TABLE1_IU}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            ) : (
              <VowelEReflexGrid168
                title="Thực hành Trang 173 · Bảng ② (20 từ ôn tập [io])"
                subtitle="Mắt tinh săn 5 từ đọc /iː/ ẩn trong bảng (tedious, regional, secretion, senior, specious)!"
                words={B45_TABLE2_IO_REVIEW}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 174 – 176 · BÀI 46: convenience – ingredient       */}
      {/* ================================================================= */}
      {activeChapter === 'p174_176' && (
        <div className="space-y-6">
          <ContrastPairBox168
            pages="Trang 174 – 175 · Bài học 46"
            stressSummary="Mở rộng dấu hiệu trọng âm thành bộ tứ [ia, ien, io, iu]: Trọng âm (') rơi ngay trước nó! Nếu giữa [e] và [ien] có 1 PA (trừ R) → /iː/; còn lại → /e/."
            accent={accent}
            left={{
              kicker: '[e] + 1 PA [n] + [ien] → /iː/ · [ie] → /i.ə/',
              word: 'convenience',
              ipa: '/kənˈviː.ni.əns/',
              formula: 'Nhấn [ve] · e + n (1 PA) + ie → /iː/ · [n] không thuộc [s,g,c,t]',
              reason:
                'Trọng âm ở âm [ve] ngay trước [ien]. Giữa [e] và [ie] chỉ có 1 phụ âm [n] → /iː/. Do [n] không nằm trong [s, g, c, t] nên [ie] đọc tách /i.ə/.',
              steps: ['/ˈviː/', '/ˈviː.ni.əns/', '/kənˈviː.ni.əns/'],
              vietGuide: 'cờn-ví-nì-ần-s (nhấn kéo dài ví)',
              tone: 'blue',
            }}
            right={{
              kicker: '[e] + 1 PA [d] + [ien] → /iː/ · [ie] → /i.ə/',
              word: 'ingredient',
              ipa: '/ɪnˈɡriː.di.ənt/',
              formula: 'Nhấn [gre] · e + d (1 PA) + ie → /iː/ · [in] nhẹ → /ɪn/',
              reason:
                'Trọng âm ở âm [gre] ngay trước [ien]. Giữa [e] và [ie] chỉ có 1 phụ âm [d] → /iː/. Do [d] không nằm trong [s, g, c, t] nên [ie] đọc /i.ə/.',
              steps: ['/ˈɡriː/', '/ˈɡriː.di.ənt/', '/ɪnˈɡriː.di.ənt/'],
              vietGuide: 'ìn-grí-đì-ần-t (nhấn kéo dài grí)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'So sánh nhanh để không nhầm với [t] + [ien]',
              text: 'Trong sentient /ˈsen.ʃənt/ hay insentient /ɪnˈsen.ʃənt/, giữa [e] và [ie] có 2 PA [nt] nên [e]→/e/, đồng thời [ie] đứng sau [t] nên rút gọn thành /ə/ ([t]+ie → /ʃə/)!',
            }}
          />

          <MindmapPanel168 centerWord="INGREDIENT" branches={B46_MINDMAP} />

          <VowelEReflexGrid168
            title="Thực hành Trang 176 · 40 từ [ien] & [io] phản xạ /iː/ vs /e/"
            subtitle="Bảng ① trộn 7 từ /iː/ (convenient, expedience, expedient, lenient, leniency, obedience, obedient) với 13 từ /e/; Bảng ② ôn nhanh 20 từ /e/."
            words={B46_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (Trộn /iː/ & /e/ · 20 từ)' },
              { id: 2, label: 'Bảng ② (Ôn [io] /e/ · 20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 177 – 179 · BÀI 47: defaming – demanding           */}
      {/* ================================================================= */}
      {activeChapter === 'p177_179' && (
        <div className="space-y-6">
          <ContrastPairBox168
            pages="Trang 177 – 178 · Bài học 47"
            stressSummary="Từ 3 âm tiết có cấu trúc [de] + nguyên âm + [ing] → trọng âm (') rơi vào âm tiết thứ 2! Tiền tố [de] không nhấn đọc /dɪ/ (thêm dấu huyền), đuôi [ing] đọc /ɪŋ/."
            accent={accent}
            left={{
              kicker: '[a] + 1 PA (trừ R) + [ing] → /eɪ/',
              word: 'defaming',
              ipa: '/dɪˈfeɪ.mɪŋ/',
              formula: 'Nhấn âm 2 [fa] · a + m (1 PA) + ing → /eɪ/',
              reason:
                'Sau [a] chỉ có đúng 1 phụ âm [m] rồi tới [ing] → [a] đọc /eɪ/. Ghép thêm tiền tố nhẹ [de] (/dɪ/) và đuôi [ing] (/ɪŋ/).',
              steps: ['/ˈfeɪ/', '/ˈfeɪ.mɪŋ/', '/dɪˈfeɪ.mɪŋ/'],
              vietGuide: 'đì-phấy-mìng (nhấn kéo dài phấy)',
              tone: 'blue',
            }}
            right={{
              kicker: '[a] + 2 PA trở lên + [ing] → /æ/',
              word: 'demanding',
              ipa: '/dɪˈmæn.dɪŋ/',
              formula: 'Nhấn âm 2 [man] · a + nd (2 PA) + ing → /æ/',
              reason:
                'Sau [a] có 2 phụ âm [n, d] → [a] rơi vào TH(2), đọc bẹt /æ/. Tương tự với [e]: 1 PA → /iː/ (deleting, depleting), 2 PA → /e/ (detecting).',
              steps: ['/ˈmæn/', '/ˈmæn.dɪŋ/', '/dɪˈmæn.dɪŋ/'],
              vietGuide: 'đì-mén-đìng (nhấn rõ mén)',
              tone: 'amber',
            }}
          />

          <MindmapPanel168 centerWord="DEFAMING" branches={B47_MINDMAP} />

          {/* Tabbed Practice Arena on Page 179 */}
          <div className="space-y-3">
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB47Tab('de_ing')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b47Tab === 'de_ing'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 179 · Bảng ① (28 từ [de]+NA+[ing] · Trộn [a] & [e])
              </button>
              <button
                type="button"
                onClick={() => setB47Tab('ate')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b47Tab === 'ate'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 179 · Bảng ② (9 từ ôn tập [ate])
              </button>
            </div>

            {b47Tab === 'de_ing' ? (
              <MixedDeIngReflexGrid168
                words={B47_TABLE1_DE_ING}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            ) : (
              <SimpleWordGrid168
                title="Thực hành Trang 179 · Bảng ② (9 từ ôn tập đuôi [ate])"
                subtitle="Chú ý 3 danh/tính từ đuôi [ate] đọc giảm /ət/ (protectorate, directorate, confederate) và động từ đọc /eɪt/."
                words={B47_TABLE2_ATE_REVIEW}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 180 – 182 · BÀI 48: negative – affective ([ive])   */}
      {/* ================================================================= */}
      {activeChapter === 'p180_182' && (
        <div className="space-y-6">
          <ContrastPairBox168
            pages="Trang 180 – 181 · Bài học 48"
            stressSummary="Quy luật trọng âm từ 3 âm tiết có [ive] ở cuối (trừ đuôi [sive]): Trước [ive] có 1 phụ âm → trọng âm (') CÁCH [ive] 1 âm tiết; có 2 phụ âm → trọng âm (') ở NGAY TRƯỚC [ive]!"
            accent={accent}
            left={{
              kicker: 'Trước [ive] có 1 PA [t] → Trọng âm cách [ive] 1 âm',
              word: 'negative',
              ipa: '/ˈne.ɡə.tɪv/',
              formula: '1 PA [t] trước [ive] → nhảy lùi 1 âm nhấn [ne] (/e/)',
              reason:
                'Trước [ive] chỉ có 1 phụ âm [t] → trọng âm cách [ive] 1 âm tiết là âm [ne]. Âm [e] không thuộc quy luật /iː/ → đọc /e/. Đuôi [ive] nhẹ đọc /ɪv/.',
              steps: ['/ˈne/', '/ˈne.ɡə/', '/ˈne.ɡə.tɪv/'],
              vietGuide: 'né-gờ-tìv (nhấn rõ âm 1)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trước [ive] có 2 PA [ct] → Trọng âm ngay trước [ive]',
              word: 'affective',
              ipa: '/əˈfek.tɪv/',
              formula: '2 PA [ct] trước [ive] → nhấn ngay âm trước nó [fec] (/e/)',
              reason:
                'Trước [ive] có 2 phụ âm [c, t] → trọng âm đứng sát ngay trước [ive] là âm [fec]. Tiền tố [a] không nhấn giảm thành /ə/, đuôi [ive] đọc /ɪv/.',
              steps: ['/ˈfek/', '/ˈfek.tɪv/', '/əˈfek.tɪv/'],
              vietGuide: 'ờ-phéc-tìv (nhấn gọn âm 2)',
              tone: 'amber',
            }}
            bottomNote={{
              title: 'Mẹo đọc đuôi [ive] siêu tự nhiên',
              text: 'Đuôi [ive] không bao giờ nhấn trọng âm và LUÔN đọc là /ɪv/ (thêm dấu huyền thành "ìv", đừng đọc thành "ai-vờ"!).',
            }}
          />

          <MindmapPanel168
            centerWord="NEGATIVE"
            branches={B48_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  4 Từ ngoại lệ Trang 181 cần nhớ
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  4 từ [ive] này không đi theo công thức 1 PA / 2 PA thông thường (3 từ đọc /iː/ giữ
                  nguyên theo từ gốc):
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {B48_EXCEPTIONS.map((ex) => (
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

          <StressRuleReflexGrid168
            title="Thực hành Trang 182 · 40 từ đuôi [ive] phản xạ vị trí Trọng âm"
            subtitle="Đếm nhanh số phụ âm ngay trước [ive] (bỏ qua đuôi -ly nếu có): 1 PA → Cách 1 âm; 2 PA → Ngay trước [ive]!"
            suffixTag="[ive]"
            words={B48_PRACTICE_WORDS}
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
      {/* CHẶNG 6 · TRANG 183 – 185 · BÀI 49: elephant – appellant ([ant])   */}
      {/* ================================================================= */}
      {activeChapter === 'p183_185' && (
        <div className="space-y-6">
          <ContrastPairBox168
            pages="Trang 183 – 184 · Bài học 49"
            stressSummary="Y hệt đuôi [ive]! Với từ có [ant] ở cuối: Trước [ant] có 1 phụ âm (hoặc nguyên âm) → trọng âm CÁCH [ant] 1 âm tiết; có 2 phụ âm → trọng âm ở NGAY TRƯỚC [ant]!"
            accent={accent}
            left={{
              kicker: 'Trước [ant] có 1 PA [ph] → Trọng âm cách [ant] 1 âm',
              word: 'elephant',
              ipa: '/ˈe.lɪ.fənt/',
              formula: '[ph] được tính là 1 phụ âm (/f/) → nhảy lùi nhấn [e]',
              reason:
                'Dù viết 2 chữ cái p-h, cụm [ph] chỉ tính là 1 phụ âm duy nhất! Do đó trọng âm cách [ant] 1 âm tiết là âm [e] đầu tiên (/ˈe/), đuôi [phant] đọc nhẹ /fənt/.',
              steps: ['/ˈe/', '/ˈe.lɪ/', '/ˈe.lɪ.fənt/'],
              vietGuide: 'é-lì-phần-t (nhấn rõ âm 1)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trước [ant] có 2 PA [ll] → Trọng âm ngay trước [ant]',
              word: 'appellant',
              ipa: '/əˈpe.lənt/',
              formula: '2 PA [ll] trước [ant] → nhấn ngay âm trước nó [pe]',
              reason:
                'Trước [ant] là 2 phụ âm [ll] → trọng âm rơi ngay trước [ant] là âm [pe] (/ˈpe/). Tiền tố [a] nhẹ đọc /ə/, đuôi [lant] đọc nhẹ /lənt/.',
              steps: ['/ˈpe/', '/ˈpe.lənt/', '/əˈpe.lənt/'],
              vietGuide: 'ờ-pé-lần-t (nhấn gọn âm 2)',
              tone: 'amber',
            }}
          />

          {/* Golden Note Trang 184: 6 Clusters treated as 1 Consonant */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="border-b border-slate-100 pb-3.5">
              <div className="font-mono text-xs font-bold text-emerald-700">
                Lưu ý Vàng Trang 184 · Bí kíp tránh mất điểm khi đếm phụ âm!
              </div>
              <h3 className="mt-0.5 font-display text-base font-extrabold text-slate-900">
                6 cụm phụ âm <span className="text-blue-700">[ph, br, cr, dr, gr, tr]</span> được coi
                là MỘT phụ âm duy nhất
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Khi đứng trước [ant] (hay khi tách âm tiết), 6 cụm này dính liền thành 1 khối — vì
                vậy elephant, celebrant, emigrant đều nhấn CÁCH [ant] 1 âm!
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {B49_SINGLE_CONSONANT_CLUSTERS.map((c) => (
                <button
                  key={c.cluster}
                  type="button"
                  onClick={() => speakEnglish(c.example, { accent })}
                  className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/40 p-3 text-left hover:border-emerald-400 hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-extrabold text-emerald-800">
                      [{c.cluster}]
                    </span>
                    <Volume2 className="h-3.5 w-3.5 text-emerald-700" />
                  </div>
                  <div className="mt-1.5 font-display text-sm font-bold text-slate-900">
                    {c.example}
                  </div>
                  <div className="font-ipa text-[11px] font-bold text-red-700">{c.ipa}</div>
                </button>
              ))}
            </div>
          </section>

          <MindmapPanel168 centerWord="ELEPHANT" branches={B49_MINDMAP} />

          {/* Tabbed Practice Arena on Page 185 */}
          <div className="space-y-3">
            <div className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB49Tab('ant')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b49Tab === 'ant'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 185 · Bảng ① (24 từ [ant] · Đoán trọng âm)
              </button>
              <button
                type="button"
                onClick={() => setB49Tab('ic')}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b49Tab === 'ic'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 185 · Bảng ② (16 từ ôn tập [ic, ical] → /æ/)
              </button>
            </div>

            {b49Tab === 'ant' ? (
              <StressRuleReflexGrid168
                title="Thực hành Trang 185 · Bảng ① (24 từ đuôi [ant])"
                subtitle="Đừng để cụm [ph, br, gr] đánh lừa nhé: chúng chỉ là 1 PA → nhấn cách [ant] 1 âm!"
                suffixTag="[ant]"
                words={B49_TABLE1_ANT}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            ) : (
              <SimpleWordGrid168
                title="Thực hành Trang 185 · Bảng ② (16 từ ôn tập đuôi [ic, ical])"
                subtitle="Trọng âm luôn rơi ngay trước [ic, ical] và nguyên âm [a] đứng trước [ic] luôn đọc /æ/!"
                words={B49_TABLE2_IC_REVIEW}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 186 – 188 · BÀI 50: comedian – potential ([ia])    */}
      {/* ================================================================= */}
      {activeChapter === 'p186_188' && (
        <div className="space-y-6">
          <ContrastPairBox168
            pages="Trang 186 – 187 · Bài học 50"
            stressSummary="Khép lại bộ tứ [ia, ien, io, iu] với cặp kinh điển comedian – potential: Trọng âm ngay trước [ia]; 1 PA → /iː/, 2 PA → /e/; sau [s, g, c, t] → [ia] đọc /ə/, sau phụ âm khác → /i.ə/!"
            accent={accent}
            left={{
              kicker: '[e] + 1 PA [d] + [ia] → /iː/ · [ia] → /i.ə/',
              word: 'comedian',
              ipa: '/kəˈmiː.di.ən/',
              formula: 'Nhấn [me] · e + d (1 PA) + ia → /iː/ · [d] không thuộc [s,g,c,t]',
              reason:
                'Giữa [e] và [ia] chỉ có 1 phụ âm [d] → [e] đọc kéo dài /iː/. Do [ia] đứng sau [d] (không phải s, g, c, t) nên [ia] đọc tách rõ /i.ə/.',
              steps: ['/ˈmiː/', '/ˈmiː.di.ən/', '/kəˈmiː.di.ən/'],
              vietGuide: 'cờ-mí-đì-ần (nhấn kéo dài mí)',
              tone: 'blue',
            }}
            right={{
              kicker: '[e] + 2 PA [nt] + [ia] → /e/ · [t]+[ia] → /ʃə/',
              word: 'potential',
              ipa: '/pəˈten.ʃəl/',
              formula: 'Nhấn [ten] · e + nt (2 PA) + ia → /e/ · [t]+ia → /ʃə/',
              reason:
                'Giữa [e] và [ia] có 2 phụ âm [n, t] → [e] đọc ngắn /e/. Do [ia] đứng sau [t] (thuộc bộ [s, g, c, t]) nên [ia] gộp gọn thành /ə/!',
              steps: ['/ˈten/', '/ˈten.ʃəl/', '/pəˈten.ʃəl/'],
              vietGuide: 'pờ-tén-sồl (nhấn gọn tén)',
              tone: 'amber',
            }}
          />

          <IaIeIoIuExplorer accent={accent} defaultBranch="other" pageLabel="Trang 187" />

          <MindmapPanel168 centerWord="COMEDIAN" branches={B50_MINDMAP} />

          <VowelEReflexGrid168
            title="Thực hành Trang 188 · 40 từ đuôi [ia] phản xạ /iː/ vs /e/"
            subtitle="Bảng ① luyện săn 2 từ /iː/ (tragedian, magnesia) giữa 18 từ /e/; Bảng ② bùng nổ 17 từ /iː/ (alleviate, congenial, comedian, media, mediator...)!"
            words={B50_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (Săn 2 từ /iː/ · 20 từ)' },
              { id: 2, label: 'Bảng ② (17 từ /iː/ · 20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />

          {/* Grand Summary Card Trang 168 - 188 */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="font-mono text-xs font-bold text-emerald-300">
              TỔNG KẾT TRANG 168 – 188 · 4 CHÌA KHÓA VÀNG (BÀI 44 → BÀI 50)
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              Làm chủ trọn bộ [ia, ie, io, iu], [de]+ing, [ive] và [ant] chỉ trong 30 giây!
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-blue-300">Bộ tứ [ia, ien, io, iu]</div>
                <div className="mt-1 text-slate-200">
                  Trọng âm ngay trước nó. Sau [e] có 1 PA (trừ R) → /iː/; từ 2 PA trở lên → /e/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-amber-300">Cách đọc [ia, ie, io, iu]</div>
                <div className="mt-1 text-slate-200">
                  Sau [s, g, c, t] → /ə/ (deletion, potential). Phụ âm khác & [iu] → /i.ə/ (medium,
                  comedian).
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-emerald-300">Đuôi [ive] & [ant]</div>
                <div className="mt-1 text-slate-200">
                  Trước đuôi có 1 PA → cách 1 âm (negative, elephant); có 2 PA → ngay trước đuôi
                  (affective, appellant).
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-rose-300">6 Cụm = 1 PA & Ngoại lệ</div>
                <div className="mt-1 text-slate-200">
                  [ph, br, cr, dr, gr, tr] tính là 1 PA. 4 ngoại lệ [ive]: accretive, depletive,
                  agentive, secretive.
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_168_188[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/7)
        </span>

        {chapterIdx < CHAPTERS_168_188.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_168_188[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_168_188[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages189To210
                ? onOpenPages189To210()
                : onNavigate('curriculum', 'l-p4-2')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages189To210
              ? 'Học tiếp Trang 189 – 210 (Bài 51 – 57)'
              : 'Luyện tiếp trong Lộ trình 13 Phần'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
