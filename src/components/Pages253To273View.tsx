import { useState } from 'react';
import {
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
  B72_MINDMAP,
  B72_PRACTICE_WORDS,
  B73_MINDMAP,
  B73_PRACTICE_WORDS,
  B74_CONSONANT_T_BRANCHES,
  B74_MINDMAP,
  B74_PRACTICE_WORDS,
  B75_MINDMAP,
  B75_PRACTICE_WORDS,
  B76_MINDMAP,
  B76_PRACTICE_WORDS,
  B77_CONSONANT_C_BRANCHES,
  B77_MINDMAP,
  B77_PRACTICE_WORDS,
  B78_MINDMAP,
  B78_OA_DRILL_WORDS,
  ConsonantBranch253,
  IYRuleWord253,
  MindmapBranch253,
  OContrastWord253,
  P253_273_RAPID_QUIZ,
  SimpleWord253,
  YAiWord253,
} from '../data/pages253To273Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages253To273ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages274To294?: () => void;
}

type Chapter253Id =
  | 'p253_255'
  | 'p256_258'
  | 'p259_262'
  | 'p263_265'
  | 'p266_268'
  | 'p269_271'
  | 'p272_273';

const CHAPTERS_253_273: {
  id: Chapter253Id;
  pages: string;
  shortTitle: string;
  title: string;
  goal: string;
}[] = [
  {
    id: 'p253_255',
    pages: 'Trang 253–255',
    shortTitle: 'Bài 72: [y] → /aɪ/',
    title: 'Bài học 72: Quy luật [y] đọc là /aɪ/ (Đuôi [fy] & 3 dấu hiệu [y])',
    goal: 'Làm chủ đuôi [fy]→/faɪ/ (dấu huyền), 3 vị trí [y] đọc /aɪ/ (rhyme, nylon, cyan, apply) và luyện 80 từ chuẩn sách.',
  },
  {
    id: 'p256_258',
    pages: 'Trang 256–258',
    shortTitle: 'Bài 73: [i, y] → /aɪ/',
    title: 'Bài học 73 (Chốt Phần V): [i, y]+NA & [i, y]+1 PA+[a,e,o,y] → /aɪ/',
    goal: 'Phân biệt Dấu sắc vs Dấu huyền qua society/priority & minor/minority và thực hành 48 từ chốt gọn Phần V.',
  },
  {
    id: 'p259_262',
    pages: 'Trang 259–262',
    shortTitle: 'Phần VI · Bài 74: note – not',
    title: 'Mở khóa Phần VI · Bài học 74: Nguyên âm [o] (/əʊ/ vs /ɒ/) & Phụ âm [t]',
    goal: 'Nắm 3 trường hợp đọc [o] (note /əʊ/ vs not /ɒ/ vs [ove] /ʌ/), sơ đồ 3 bước đọc [t] và luyện 40 từ [o]+1 PA+[e].',
  },
  {
    id: 'p263_265',
    pages: 'Trang 263–265',
    shortTitle: 'Bài 75: coding – nodding',
    title: 'Bài học 75: [o] + 1 PA vs 2 PA + [ing] (/əʊ/ vs /ɒ/) & Đấu trường 40 từ',
    goal: 'Đếm phụ âm trước [ing] để phản xạ coding (/əʊ/) vs nodding (/ɒ/), xử lý bẫy clothing/bombing/boxing/dodging.',
  },
  {
    id: 'p266_268',
    pages: 'Trang 266–268',
    shortTitle: 'Bài 76: negotiate – accommodate',
    title: 'Bài học 76: Đuôi [ate] (/eɪt/ vs /ət/), [o]+1 PA+[ia] → /əʊ/ & 38 từ',
    goal: 'Nhận diện trọng âm cách [ate] 1 âm, phân biệt negotiate/associate (/əʊ/) vs accommodate (/ɒ/) và động từ vs tính/danh từ.',
  },
  {
    id: 'p269_271',
    pages: 'Trang 269–271',
    shortTitle: 'Bài 77: comma – cola',
    title: 'Bài học 77: Từ 2 âm tiết tận cùng [a] (1 PA vs 2 PA) & Sơ đồ 4 âm [c]',
    goal: 'Phân biệt tức thì cola/coma (/əʊ/) vs comma/donna (/ɒ/), làm chủ sơ đồ 4 nhánh phụ âm [c] và luyện 40 từ.',
  },
  {
    id: 'p272_273',
    pages: 'Trang 272–273',
    shortTitle: 'Bài 78: approach – encroaching',
    title: 'Bài học 78: Quy luật [oa] → /əʊ/, âm không nhấn [a, en, ing] & Tổng ôn',
    goal: 'Nhấn ngay tại [oa]→/əʊ/ (approach, encroaching), hạ nhẹ [a]/ə/ · [en]/ɪn/ · [ing]/ɪŋ/ và hoàn thành bài test 8 câu.',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

function ContrastPairBox253({
  pages,
  stressSummary,
  left,
  right,
  accent,
  bottomNote,
}: {
  pages: string;
  stressSummary: string;
  left: {
    kicker: string;
    word: string;
    ipa: string;
    formula: string;
    reason: string;
    steps: string[];
    vietGuide: string;
    tone: 'blue' | 'emerald' | 'amber' | 'rose';
  };
  right: {
    kicker: string;
    word: string;
    ipa: string;
    formula: string;
    reason: string;
    steps: string[];
    vietGuide: string;
    tone: 'blue' | 'emerald' | 'amber' | 'rose';
  };
  accent: Accent;
  bottomNote?: { title: string; text: string };
}) {
  const toneCard = (tone: 'blue' | 'emerald' | 'amber' | 'rose') => {
    if (tone === 'blue') return 'border-blue-200 bg-blue-50/40';
    if (tone === 'emerald') return 'border-emerald-200 bg-emerald-50/40';
    if (tone === 'amber') return 'border-amber-200 bg-amber-50/40';
    return 'border-rose-200 bg-rose-50/40';
  };
  const toneText = (tone: 'blue' | 'emerald' | 'amber' | 'rose') => {
    if (tone === 'blue') return 'text-blue-700';
    if (tone === 'emerald') return 'text-emerald-700';
    if (tone === 'amber') return 'text-amber-700';
    return 'text-rose-700';
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-4">
        <div className="text-xs font-bold text-blue-700">{pages} · Cặp từ đối chiếu trung tâm</div>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">{stressSummary}</p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {[left, right].map((side) => (
          <div
            key={side.word}
            className={`flex flex-col justify-between rounded-xl border p-4 ${toneCard(side.tone)}`}
          >
            <div>
              <div className={`text-xs font-bold ${toneText(side.tone)}`}>{side.kicker}</div>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-display text-2xl font-extrabold text-slate-900">
                    {side.word}
                  </span>
                  <span className="ml-2.5 font-ipa text-base font-bold text-red-700">
                    {side.ipa}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakEnglish(side.word, { accent })}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe chuẩn
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(side.word, { accent, slow: true })}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Chậm
                  </button>
                </div>
              </div>

              <div className="mt-2 font-mono text-xs font-bold text-slate-800">{side.formula}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{side.reason}</p>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200/80 bg-white p-3">
              <div className="flex flex-wrap items-center gap-1.5 font-ipa text-xs font-semibold text-slate-800">
                {side.steps.map((st, idx) => (
                  <span key={`${side.word}-${idx}`} className="inline-flex items-center gap-1.5">
                    <span
                      className={
                        idx === side.steps.length - 1 ? 'font-bold text-red-700' : 'text-slate-700'
                      }
                    >
                      {st}
                    </span>
                    {idx < side.steps.length - 1 && (
                      <span className="text-slate-400" aria-hidden="true">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <div className="mt-1.5 text-[11px] text-slate-500">
                Gợi ý dấu tiếng Việt:{' '}
                <strong className="font-semibold text-slate-800">{side.vietGuide}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      {bottomNote && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-xs leading-relaxed text-slate-700">
          <div className="font-bold text-amber-800">{bottomNote.title}</div>
          <p className="mt-1">{bottomNote.text}</p>
        </div>
      )}
    </section>
  );
}

function MindmapPanel253({
  centerWord,
  branches,
  rightSlot,
}: {
  centerWord: string;
  branches: MindmapBranch253[];
  rightSlot?: React.ReactNode;
}) {
  const toneBorder = (tone: MindmapBranch253['tone']) => {
    if (tone === 'red') return 'border-rose-200 bg-rose-50/40';
    if (tone === 'amber') return 'border-amber-200 bg-amber-50/40';
    if (tone === 'emerald') return 'border-emerald-200 bg-emerald-50/40';
    return 'border-indigo-200 bg-indigo-50/40';
  };
  const toneIndex = (tone: MindmapBranch253['tone']) => {
    if (tone === 'red') return 'text-rose-700';
    if (tone === 'amber') return 'text-amber-700';
    if (tone === 'emerald') return 'text-emerald-700';
    return 'text-indigo-700';
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="text-xs font-bold text-slate-500">
        Sơ đồ tư duy 3 giây · Giải mã trọn vẹn từ mẫu
      </div>
      <div
        className={`mt-4 grid grid-cols-1 gap-5 ${
          rightSlot ? 'lg:grid-cols-12' : 'lg:grid-cols-12'
        }`}
      >
        <div
          className={`flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-900 p-5 text-center text-white ${
            rightSlot ? 'lg:col-span-3' : 'lg:col-span-4'
          }`}
        >
          <span className="text-[11px] font-semibold text-slate-400">Từ mẫu trọng tâm</span>
          <div className="mt-1 font-display text-2xl font-extrabold tracking-wide">
            {centerWord}
          </div>
          <div className="mt-2 text-xs text-slate-300">
            Nhìn nhanh {branches.length} nhánh quy luật để đọc chuẩn không cần tra từ điển
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${
            rightSlot ? 'lg:col-span-5' : 'lg:col-span-8'
          }`}
        >
          {branches.map((b) => (
            <div key={b.index} className={`rounded-xl border p-3.5 ${toneBorder(b.tone)}`}>
              <div className={`text-xs font-bold ${toneIndex(b.tone)}`}>
                {b.index}. {b.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{b.detail}</p>
            </div>
          ))}
        </div>

        {rightSlot && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-4">
            {rightSlot}
          </div>
        )}
      </div>
    </section>
  );
}

function BranchExplorer253({
  kicker,
  heading,
  branches,
  accent,
}: {
  kicker: string;
  heading: string;
  branches: ConsonantBranch253[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === selectedId) ?? branches[0];

  const toneActive = (tone: ConsonantBranch253['tone']) => {
    if (tone === 'red') return 'border-rose-500 bg-rose-50 text-rose-900';
    if (tone === 'amber') return 'border-amber-500 bg-amber-50 text-amber-900';
    if (tone === 'emerald') return 'border-emerald-500 bg-emerald-50 text-emerald-900';
    return 'border-indigo-500 bg-indigo-50 text-indigo-900';
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-3">
        <div className="text-xs font-bold text-blue-700">{kicker}</div>
        <h3 className="mt-0.5 font-display text-base font-extrabold text-slate-900">{heading}</h3>
      </div>

      <div
        className={`mt-4 grid grid-cols-1 gap-2.5 ${
          branches.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
        }`}
      >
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
                  : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="text-[11px] font-semibold opacity-80">{b.num}</div>
              <div className="mt-1 font-ipa text-xl font-extrabold">{b.sound}</div>
              <div className="mt-1 text-xs leading-snug">{b.rule}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="text-xs font-semibold text-slate-600">
          Ví dụ minh họa cho nhánh <strong className="font-ipa text-red-700">{current.sound}</strong>{' '}
          (nhấn vào từ để nghe):
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {current.examples.map((ex) => (
            <button
              key={ex.word}
              type="button"
              onClick={() => speakEnglish(ex.word, { accent })}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-left hover:border-blue-400"
            >
              <div>
                <div className="font-display text-sm font-bold text-slate-900">{ex.word}</div>
                <div className="font-ipa text-xs font-semibold text-red-700">{ex.ipa}</div>
                {ex.note && <div className="mt-0.5 text-[11px] text-slate-500">{ex.note}</div>}
              </div>
              <Volume2 className="h-4 w-4 shrink-0 text-slate-500" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// PRACTICE GRIDS TAILORED TO EACH LESSON (BÀI 72 → BÀI 78)
// =========================================================================

function YAiPracticeGrid253({
  words,
  accent,
  onDecodeWord,
}: {
  words: YAiWord253[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [filter, setFilter] = useState<'all' | 't1' | 't2' | 't3' | 't4' | 'special'>('all');
  const [hideIpa, setHideIpa] = useState(false);

  const visible = words.filter((w) => {
    if (filter === 't1') return w.table === 1;
    if (filter === 't2') return w.table === 2;
    if (filter === 't3') return w.table === 3;
    if (filter === 't4') return w.table === 4;
    if (filter === 'special') return Boolean(w.highlight);
    return true;
  });

  const ruleLabel = (rule: YAiWord253['rule']) => {
    if (rule === 'fy') return 'Đuôi [fy] → /faɪ/';
    if (rule === 'y_1pa_eo') return '[y]+1 PA+[e,o]';
    if (rule === 'y_vowel') return '[y] + Nguyên âm';
    if (rule === 'y_end') return '[y] cuối có (\')';
    return 'Cụm [ycl/ydr/yg]';
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-bold text-blue-700">
            Thực hành trọn bộ 80 từ Bài 72 (Trang 253 – 255)
          </div>
          <p className="mt-0.5 text-xs text-slate-600">
            4 bảng từ đầy đủ (Quy luật 1 đuôi [fy]: 40 từ · Quy luật 2 vị trí [y]: 40 từ). Nhấn loa
            để nghe giọng {accent === 'en-GB' ? 'Anh–Anh' : 'Anh–Mỹ'}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {[
              { id: 'all', label: 'Tất cả (80)' },
              { id: 't1', label: 'QL1 · Bảng ① (20)' },
              { id: 't2', label: 'QL1 · Bảng ② (20)' },
              { id: 't3', label: 'QL2 · Bảng ① (20)' },
              { id: 't4', label: 'QL2 · Bảng ② (20)' },
              { id: 'special', label: 'Điểm nhấn (8)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setHideIpa((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            {hideIpa ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {hideIpa ? 'Hiện phiên âm' : 'Ẩn IPA tự đọc'}
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => (
          <div
            key={`${item.table}-${item.word}`}
            className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
              item.highlight
                ? 'border-amber-300 bg-amber-50/50'
                : 'border-slate-200 bg-slate-50/40 hover:border-blue-300 hover:bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-display text-sm font-extrabold text-slate-900">
                  {item.word}
                </div>
                <div className="mt-0.5 font-ipa text-xs font-semibold text-red-700">
                  {hideIpa ? '• • • (bấm nghe)' : item.ipa}
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(item.word, { accent })}
                aria-label={`Nghe từ ${item.word}`}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-1.5 text-[11px] text-slate-500">
              <span className="truncate">{item.note ?? ruleLabel(item.rule)}</span>
              <button
                type="button"
                onClick={() => onDecodeWord(item.word)}
                className="shrink-0 font-semibold text-blue-700 hover:underline whitespace-nowrap"
              >
                Tách âm
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function IYRuleGrid253({
  words,
  accent,
  onDecodeWord,
}: {
  words: IYRuleWord253[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [ruleFilter, setRuleFilter] = useState<'all' | 'iv' | 'i_1pa_v' | 'huyen'>('all');
  const [quizMode, setQuizMode] = useState(false);
  const [picks, setPicks] = useState<Record<string, 'sac' | 'huyen'>>({});

  const visible = words.filter((w) => {
    if (ruleFilter === 'iv') return w.rule === 'iv';
    if (ruleFilter === 'i_1pa_v') return w.rule === 'i_1pa_v';
    if (ruleFilter === 'huyen') return w.toneMark === 'huyen';
    return true;
  });

  const correctCount = Object.entries(picks).filter(([word, guess]) => {
    const found = words.find((w) => w.word === word);
    return found?.toneMark === guess;
  }).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-bold text-blue-700">
            Thực hành trọn bộ 48 từ Bài 73 (Trang 257 – 258 · Chốt Phần V)
          </div>
          <p className="mt-0.5 text-xs text-slate-600">
            Bảng ①: 24 từ [i]+NA · Bảng ②: 24 từ [i]+1 PA+NA. Bật chế độ tự đoán để luyện phân biệt{' '}
            <strong>Dấu sắc (có trọng âm)</strong> vs <strong>Dấu huyền (không nhấn)</strong>!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {[
              { id: 'all', label: 'Tất cả (48)' },
              { id: 'iv', label: 'Bảng ① [i]+NA (24)' },
              { id: 'i_1pa_v', label: 'Bảng ② [i]+1PA+NA (24)' },
              { id: 'huyen', label: 'Dấu huyền (10)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRuleFilter(tab.id as typeof ruleFilter)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  ruleFilter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setQuizMode((p) => !p);
              setPicks({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              quizMode
                ? 'bg-blue-700 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {quizMode ? 'Tắt tự đoán Sắc/Huyền' : 'Tự đoán Sắc / Huyền'}
          </button>
        </div>
      </div>

      {quizMode && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/50 px-3.5 py-2.5 text-xs text-slate-700">
          <span>
            Nhìn vị trí trọng âm rồi chọn <strong>Dấu sắc</strong> (nhấn vào /aɪ/) hay{' '}
            <strong>Dấu huyền</strong> (không nhấn vào /aɪ/):
          </span>
          <span className="font-mono font-bold text-blue-800 tabular-nums">
            Đúng {correctCount}/{Object.keys(picks).length}
          </span>
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => {
          const picked = picks[item.word];
          const answered = Boolean(picked);
          const isRight = picked === item.toneMark;

          return (
            <div
              key={item.word}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                quizMode && answered
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : 'border-rose-300 bg-rose-50/50'
                  : item.toneMark === 'huyen' && !quizMode
                  ? 'border-amber-200 bg-amber-50/40'
                  : 'border-slate-200 bg-slate-50/40 hover:border-blue-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-sm font-extrabold text-slate-900">
                    {item.word}
                  </div>
                  <div className="mt-0.5 font-ipa text-xs font-semibold text-red-700">
                    {quizMode && !answered ? '• • • (chọn dấu)' : item.ipa}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(item.word, { accent })}
                  aria-label={`Nghe từ ${item.word}`}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {quizMode ? (
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {(['sac', 'huyen'] as const).map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => {
                        setPicks((prev) => ({ ...prev, [item.word]: choice }));
                        speakEnglish(item.word, { accent });
                      }}
                      className={`rounded-lg border px-2 py-1 text-[11px] font-bold transition-colors ${
                        answered && item.toneMark === choice
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : picked === choice && !isRight
                          ? 'border-rose-500 bg-rose-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400'
                      }`}
                    >
                      {choice === 'sac' ? 'Dấu sắc' : 'Dấu huyền'}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-1.5 text-[11px] text-slate-600">
                  <span className="truncate">
                    <strong
                      className={item.toneMark === 'sac' ? 'text-blue-700' : 'text-amber-800'}
                    >
                      {item.toneMark === 'sac' ? 'Sắc' : 'Huyền'}
                    </strong>{' '}
                    · {item.note}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(item.word)}
                    className="shrink-0 font-semibold text-blue-700 hover:underline whitespace-nowrap"
                  >
                    Tách âm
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

function SimpleWordGrid253({
  title,
  subtitle,
  words,
  tableLabels,
  accent,
  onDecodeWord,
}: {
  title: string;
  subtitle: string;
  words: SimpleWord253[];
  tableLabels?: { t1: string; t2?: string };
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [tableFilter, setTableFilter] = useState<'all' | 1 | 2>('all');
  const [hideIpa, setHideIpa] = useState(false);

  const visible = words.filter((w) => (tableFilter === 'all' ? true : w.table === tableFilter));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-bold text-blue-700">{title}</div>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tableLabels?.t2 && (
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              <button
                type="button"
                onClick={() => setTableFilter('all')}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                  tableFilter === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả ({words.length})
              </button>
              <button
                type="button"
                onClick={() => setTableFilter(1)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                  tableFilter === 1
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tableLabels.t1}
              </button>
              <button
                type="button"
                onClick={() => setTableFilter(2)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                  tableFilter === 2
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tableLabels.t2}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setHideIpa((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            {hideIpa ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {hideIpa ? 'Hiện IPA' : 'Ẩn IPA tự đọc'}
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => (
          <div
            key={`${item.table}-${item.word}`}
            className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
              item.highlight
                ? 'border-amber-300 bg-amber-50/50'
                : 'border-slate-200 bg-slate-50/40 hover:border-blue-300 hover:bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-display text-sm font-extrabold text-slate-900">
                  {item.word}
                </div>
                <div className="mt-0.5 font-ipa text-xs font-semibold text-red-700">
                  {hideIpa ? '• • • (bấm nghe)' : item.ipa}
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(item.word, { accent })}
                aria-label={`Nghe từ ${item.word}`}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-1.5 text-[11px] text-slate-500">
              <span className="truncate">{item.note ?? item.tag ?? '[o]+1 PA+[e] → /əʊ/'}</span>
              <button
                type="button"
                onClick={() => onDecodeWord(item.word)}
                className="shrink-0 font-semibold text-blue-700 hover:underline whitespace-nowrap"
              >
                Tách âm
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function OContrastGrid253({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  filterOptions,
}: {
  title: string;
  subtitle: string;
  words: OContrastWord253[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  filterOptions: { id: string; label: string; match: (w: OContrastWord253) => boolean }[];
}) {
  const [filterId, setFilterId] = useState<string>(filterOptions[0].id);
  const [reflexMode, setReflexMode] = useState(false);
  const [picks, setPicks] = useState<Record<string, 'ou' | 'o_short'>>({});

  const activeFilter = filterOptions.find((f) => f.id === filterId) ?? filterOptions[0];
  const visible = words.filter(activeFilter.match);

  const correctCount = Object.entries(picks).filter(([word, guess]) => {
    const found = words.find((w) => w.word === word);
    return found?.oSound === guess;
  }).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-bold text-blue-700">{title}</div>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilterId(opt.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  filterId === opt.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setReflexMode((p) => !p);
              setPicks({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              reflexMode
                ? 'bg-blue-700 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {reflexMode ? 'Tắt phản xạ /əʊ/ vs /ɒ/' : 'Tự đoán /əʊ/ hay /ɒ/'}
          </button>
        </div>
      </div>

      {reflexMode && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/50 px-3.5 py-2.5 text-xs text-slate-700">
          <span>
            Đếm số phụ âm sau <strong>[o]</strong> rồi chọn nhanh <strong>/əʊ/</strong> hay{' '}
            <strong>/ɒ/</strong> — hệ thống tự phát âm và chấm ngay:
          </span>
          <span className="font-mono font-bold text-blue-800 tabular-nums">
            Đúng {correctCount}/{Object.keys(picks).length}
          </span>
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => {
          const picked = picks[item.word];
          const answered = Boolean(picked);
          const isRight = picked === item.oSound;

          return (
            <div
              key={`${item.table}-${item.word}`}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                reflexMode && answered
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : 'border-rose-300 bg-rose-50/50'
                  : item.highlight
                  ? 'border-amber-300 bg-amber-50/50'
                  : 'border-slate-200 bg-slate-50/40 hover:border-blue-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-sm font-extrabold text-slate-900">
                    {item.word}
                  </div>
                  <div className="mt-0.5 font-ipa text-xs font-semibold text-red-700">
                    {reflexMode && !answered ? '• • • (chọn âm [o])' : item.ipa}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(item.word, { accent })}
                  aria-label={`Nghe từ ${item.word}`}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {reflexMode ? (
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {(['ou', 'o_short'] as const).map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => {
                        setPicks((prev) => ({ ...prev, [item.word]: choice }));
                        speakEnglish(item.word, { accent });
                      }}
                      className={`rounded-lg border px-2 py-1 font-ipa text-xs font-bold transition-colors ${
                        answered && item.oSound === choice
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : picked === choice && !isRight
                          ? 'border-rose-500 bg-rose-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400'
                      }`}
                    >
                      {choice === 'ou' ? '/əʊ/' : '/ɒ/'}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-1.5 text-[11px] text-slate-600">
                  <span className="truncate">
                    <strong className={item.oSound === 'ou' ? 'text-blue-700' : 'text-emerald-700'}>
                      {item.oSound === 'ou' ? '/əʊ/' : '/ɒ/'}
                    </strong>
                    {item.note
                      ? ` · ${item.note}`
                      : item.ateType === 'verb'
                      ? ' · ĐT → /eɪt/'
                      : item.ateType === 'adj_noun'
                      ? ' · TT/DT → /ət/'
                      : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(item.word)}
                    className="shrink-0 font-semibold text-blue-700 hover:underline whitespace-nowrap"
                  >
                    Tách âm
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
// MAIN VIEW COMPONENT
// =========================================================================

export default function Pages253To273View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages274To294,
}: Pages253To273ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter253Id>('p253_255');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_253_273.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_253_273[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P253_273_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;

  const goChapter = (id: Chapter253Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 7-Chapter Navigation Strip */}
      <nav
        aria-label="Chọn chặng Trang 253 đến 273"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
      >
        {CHAPTERS_253_273.map((ch, idx) => {
          const active = ch.id === activeChapter;
          const done = completedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => goChapter(ch.id)}
              className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-colors ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : done
                  ? 'border-emerald-200 bg-emerald-50/60 text-slate-900 hover:border-emerald-400'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[11px] font-semibold">
                <span className={active ? 'text-slate-300' : 'text-slate-500'}>
                  Chặng {idx + 1} · {ch.pages.replace('Trang ', 'Tr.')}
                </span>
                {done && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-emerald-300' : 'text-emerald-600'}`}
                  />
                )}
              </div>
              <div className="mt-1.5 truncate text-xs font-bold">{ch.shortTitle}</div>
            </button>
          );
        })}
      </nav>

      {/* Active Chapter Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <div className="text-xs font-semibold text-blue-700">
            {currentChapter.pages} · Chặng {chapterIdx + 1}/7
          </div>
          <h2 className="mt-1 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
            {currentChapter.title}
          </h2>
          <p className="mt-1 text-xs text-slate-600">{currentChapter.goal}</p>
        </div>

        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
            isDone
              ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isDone ? 'Đã nắm chặng này' : 'Đánh dấu đã nắm'}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1 · TRANG 253 – 255 · BÀI 72: QUY LUẬT [y] ĐỌC LÀ /aɪ/      */}
      {/* ================================================================= */}
      {activeChapter === 'p253_255' && (
        <div className="space-y-6">
          <ContrastPairBox253
            pages="Trang 253 – 255 · Bài học 72 (Phần V · Quy luật [y] → /aɪ/)"
            stressSummary="Chữ [y] khi đóng vai trò nguyên âm đọc là /aɪ/ trong 2 nhóm vàng: (1) Đuôi [fy] ở cuối từ → trọng âm cách [fy] 1 âm và [fy] đọc /faɪ/ thêm dấu huyền; (2) [y] nằm trong mẫu [y]+1 PA+[e,o], [y]+NA, hoặc [y] ở cuối mang trọng âm."
            accent={accent}
            left={{
              kicker: 'Quy luật 1 · Đuôi [fy] → /faɪ/ (dấu huyền)',
              word: 'specify',
              ipa: '/ˈspe.sɪ.faɪ/',
              formula: "Trọng âm cách [fy] 1 âm → [spe] · [fy] → /faɪ/ (huyền)",
              reason:
                'Đếm ngược từ đuôi [fy] cách 1 âm tiết [ci] rơi vào [spe]. Đuôi [fy] luôn đọc /faɪ/ hạ nhẹ bằng dấu huyền thành "fài". Tương tự: amplify, clarify, justify, notify, identify.',
              steps: ['/ˈspe/', '/ˈspe.sɪ/', '/ˈspe.sɪ.faɪ/'],
              vietGuide: 'spé-sì-fài (nhấn spé, hạ fài)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Quy luật 2 · [y] cuối có (\') / [y]+1 PA+[e,o] / [y]+NA',
              word: 'nylon',
              ipa: '/ˈnaɪ.lən/',
              formula: '[y] + 1 PA [l] + [o] ⇒ [y] đọc /aɪ/ · [on] không nhấn → /ən/',
              reason:
                'Chữ [y] hoạt động y hệt chữ [i]: khi đứng trước 1 phụ âm + [e, o] (rhyme, nylon, python, hyphen), đi cùng nguyên âm (cyan, lyon) hoặc đứng cuối có trọng âm (dry, apply, rely) thì đọc /aɪ/.',
              steps: ['/ˈnaɪ/', '/ˈnaɪ.lən/'],
              vietGuide: 'nái-lần (nái cao rõ)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Lưu ý hay Trang 254–255: Những từ có tới HAI âm /aɪ/ liên tiếp!',
              text: 'Các từ như identify /aɪˈden.tɪ.faɪ/, diversify /daɪˈvɜː.sɪ.faɪ/, dynamite /ˈdaɪ.nə.maɪt/, hydroxide /haɪˈdrɒk.saɪd/, cyanide /ˈsaɪ.ə.naɪd/ đều chứa 2 âm /aɪ/ — âm nào CÓ trọng âm thì đọc cao (dấu sắc), âm nào KHÔNG nhấn thì đọc hạ nhẹ (dấu huyền)!',
            }}
          />

          <MindmapPanel253 centerWord="[y] → /aɪ/" branches={B72_MINDMAP} />

          <YAiPracticeGrid253
            words={B72_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 256 – 258 · BÀI 73: QUY LUẬT [i, y] ĐỌC LÀ /aɪ/   */}
      {/* ================================================================= */}
      {activeChapter === 'p256_258' && (
        <div className="space-y-6">
          <ContrastPairBox253
            pages="Trang 256 · Bài học 73 — Quy luật 1: [i, y] + Nguyên âm → /aɪ/"
            stressSummary="Khi [i, y] đứng ngay trước một nguyên âm khác, [i, y] đọc là /aɪ/. Chỉ cần nhìn dấu trọng âm để chọn thanh điệu tiếng Việt: CÓ nhấn → thêm DẤU SẮC; KHÔNG nhấn → thêm DẤU HUYỀN!"
            accent={accent}
            left={{
              kicker: 'Có trọng âm tại [i]+NA → DẤU SẮC (/ˈsaɪ/)',
              word: 'society',
              ipa: '/səˈsaɪ.ə.ti/',
              formula: "Trọng âm cách [ty] 1 âm → [ci] · [i]+[e] → /ˈsaɪ/ (sắc)",
              reason:
                'Từ có đuôi [ty] nên trọng âm cách [ty] 1 âm tiết [e], rơi ngay vào [ci]. Vì [i] đứng trước nguyên âm [e] và mang trọng âm nên đọc /ˈsaɪ/ thêm DẤU SẮC thành "sái".',
              steps: ['/ˈsaɪ/', '/ˈsaɪ.ə.ti/', '/səˈsaɪ.ə.ti/'],
              vietGuide: 'sờ-sái-ờ-tì (sái bật cao)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Không nhấn tại [i]+NA → DẤU HUYỀN (/praɪ/)',
              word: 'priority',
              ipa: '/praɪˈɒ.rɪ.ti/',
              formula: "Trọng âm cách [ty] 1 âm → [o] · [pri] không nhấn → /praɪ/ (huyền)",
              reason:
                'Trọng âm cách [ty] 1 âm tiết [ri] rơi vào [o]. Âm đầu [pri] không nhấn nhưng vẫn có [i]+[o] nên đọc /praɪ/ thêm DẤU HUYỀN thành "prài" (sách Tr.256 minh họa /praɪˈɔː.rɪ.ti/, bảng Tr.257 ghi /praɪˈɒ.rɪ.ti/).',
              steps: ['/ˈɒ/', '/ˈɒ.rɪ.ti/', '/praɪˈɒ.rɪ.ti/'],
              vietGuide: 'prài-ó-rì-tì (prài hạ nhẹ, đẩy mạnh ó)',
              tone: 'amber',
            }}
          />

          <ContrastPairBox253
            pages="Trang 257 · Bài học 73 — Quy luật 2: [i, y] + 1 phụ âm + [a, e, o, y] → /aɪ/"
            stressSummary="Khép lại Phần V với quy luật mở rộng: [i, y] + 1 phụ âm + [a, e, o, y] cũng đọc là /aɪ/ (bất kể có nhấn hay không — chỉ đổi Sắc ↔ Huyền theo trọng âm)!"
            accent={accent}
            left={{
              kicker: 'Có trọng âm → DẤU SẮC (/ˈmaɪ/)',
              word: 'minor',
              ipa: '/ˈmaɪ.nə/',
              formula: '2 âm tiết có [or] cuối → nhấn [mi] · [i]+n+[o] → /ˈmaɪ/',
              reason:
                'Từ 2 âm tiết tận cùng [or] nên nhấn âm đầu [mi]. Vì có mẫu [i] + 1 phụ âm [n] + [o] nên [mi] đọc /ˈmaɪ/ thêm DẤU SẮC thành "mái", đuôi [or] không nhấn thành /ə/.',
              steps: ['/ˈmaɪ/', '/ˈmaɪ.nə/'],
              vietGuide: 'mái-nờ',
              tone: 'emerald',
            }}
            right={{
              kicker: 'Không nhấn → DẤU HUYỀN (/maɪ/)',
              word: 'minority',
              ipa: '/maɪˈnɒ.rɪ.ti/',
              formula: 'Cách [ty] 1 âm → nhấn [no] · [mi] không nhấn → /maɪ/ (huyền)',
              reason:
                'Thêm đuôi [ty] làm trọng âm dịch sang [no]. Âm đầu [mi] vẫn giữ công thức [i]+[n]+[o] → /maɪ/ nhưng vì không nhấn nên đổi sang DẤU HUYỀN thành "mài"!',
              steps: ['/ˈnɒ/', '/ˈnɒ.rɪ.ti/', '/maɪˈnɒ.rɪ.ti/'],
              vietGuide: 'mài-nó-rì-tì (cặp đôi cực hay với minor!)',
              tone: 'rose',
            }}
          />

          <MindmapPanel253 centerWord="SOCIETY · MINOR" branches={B73_MINDMAP} />

          <IYRuleGrid253
            words={B73_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 259 – 262 · PHẦN VI · BÀI 74: note – not          */}
      {/* ================================================================= */}
      {activeChapter === 'p259_262' && (
        <div className="space-y-6">
          {/* Part VI Milestone Opening Banner */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="font-mono text-xs font-bold text-amber-300">
              TRANG 259 · CHUYỂN CHƯƠNG MỚI · PHẦN VI
            </div>
            <h3 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
              QUY LUẬT NHẬN DẠNG CÁCH ĐỌC NGUYÊN ÂM [o]
            </h3>
            <p className="mt-2 max-w-3xl text-xs leading-relaxed text-slate-300">
              Chào mừng bạn hoàn thành trọn vẹn Phần V (Nguyên âm [i, y]) và bước vào Phần VI! Từ
              Bài 74 trở đi, bạn sẽ làm chủ 3 cách đọc cốt lõi của chữ <strong className="text-white">[o]</strong>{' '}
              khi mang trọng âm — chỉ cần đếm số phụ âm đứng ngay sau [o]:
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-ipa text-lg font-extrabold text-blue-300">/əʊ/</div>
                <div className="mt-1 font-bold text-white">Trường hợp 1 (Âm dài / mở)</div>
                <div className="mt-0.5 text-slate-300">
                  [o] + 1 phụ âm (trừ R) + [e, a, ing, ia] hoặc [oa] → note, coding, cola, approach.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-ipa text-lg font-extrabold text-amber-300">/ʌ/</div>
                <div className="mt-1 font-bold text-white">Trường hợp 2 (Nhóm riêng)</div>
                <div className="mt-0.5 text-slate-300">
                  Một số từ quen thuộc có [ove] hoặc danh sách riêng (love, dove, glove, some, come...).
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-ipa text-lg font-extrabold text-emerald-300">/ɒ/</div>
                <div className="mt-1 font-bold text-white">Trường hợp còn lại (Âm ngắn)</div>
                <div className="mt-0.5 text-slate-300">
                  Không thuộc 2 nhóm trên (đóng âm hoặc 2 phụ âm) → not, nodding, comma, accommodate.
                </div>
              </div>
            </div>
          </section>

          <ContrastPairBox253
            pages="Trang 260 – 261 · Bài học 74"
            stressSummary="Quy luật mở màn Phần VI cực dễ nhớ: So sánh 1 âm tiết kết thúc bằng [e] câm (note) với 1 âm tiết đóng (not) — đồng thời ôn lại quy trình 3 bước kiểm tra Phụ âm [t]!"
            accent={accent}
            left={{
              kicker: 'Trường hợp (1): [o] + 1 phụ âm (trừ R) + [e] → /əʊ/',
              word: 'note',
              ipa: '/nəʊt/',
              formula: '[o] + 1 PA [t] + [e] ⇒ [o] đọc /əʊ/ · [t] đọc /t/',
              reason:
                'Từ 1 âm tiết nên không cần xác định trọng âm. Vì có [e] đứng sau 1 phụ âm [t] (khác R), chữ [o] đọc kéo mượt thành /əʊ/ ("nâu-t").',
              steps: ['/əʊ/', '/nəʊt/'],
              vietGuide: 'nâu-t (tròn môi nhẹ /əʊ/, bật /t/ cuối)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trường hợp còn lại → [o] đọc ngắn /ɒ/',
              word: 'not',
              ipa: '/nɒt/',
              formula: 'Không có [e] mở phía sau ⇒ [o] đọc /ɒ/ · [t] đọc /t/',
              reason:
                'Vì không rơi vào trường hợp [o]+1 PA+[e] hay nhóm [ove] → /ʌ/, chữ [o] đọc gọn dứt khoát là /ɒ/ ("nót").',
              steps: ['/ɒ/', '/nɒt/'],
              vietGuide: 'nót (ngắn gọn, mở miệng tròn /ɒ/)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Bí kíp phân biệt nhanh đuôi [ove] ở Trang 260 & 262',
              text: 'Nhóm đọc /ʌ/ chỉ là một số từ quen thuộc (love, dove, glove, above, shove). Còn phần lớn từ theo đúng quy luật [o]+1 PA+[e] trong bảng thực hành Trang 262 vẫn đọc chuẩn /əʊ/: cove /kəʊv/, clove /kləʊv/, drove /drəʊv/!',
            }}
          />

          <BranchExplorer253
            kicker="Trang 260 – 261 · Quy trình 3 bước đọc Phụ âm [t]"
            heading="Kiểm tra tuần tự Bước 1 → Bước 2 → Bước 3 để không bao giờ đọc nhầm chữ [t]"
            branches={B74_CONSONANT_T_BRANCHES}
            accent={accent}
          />

          <MindmapPanel253 centerWord="NOTE" branches={B74_MINDMAP} />

          <SimpleWordGrid253
            title="Thực hành trọn bộ 40 từ Bài 74 (Trang 262)"
            subtitle="Tất cả 40 từ đều thuộc mẫu [o] + 1 phụ âm (trừ R) + [e] → /əʊ/. Chú ý các ô nổi bật có phụ âm đặc biệt: doge ([g]+e→/dʒ/), choke ([ch]→/tʃ/), cove/clove/drove (/əʊv/)."
            words={B74_PRACTICE_WORDS}
            tableLabels={{ t1: 'Bảng từ ① (20)', t2: 'Bảng từ ② (20)' }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 263 – 265 · BÀI 75: coding – nodding              */}
      {/* ================================================================= */}
      {activeChapter === 'p263_265' && (
        <div className="space-y-6">
          <ContrastPairBox253
            pages="Trang 263 – 264 · Bài học 75"
            stressSummary="Từ 2 âm tiết tận cùng [ing] luôn nhấn âm đầu tiên (1) và đuôi [ing] luôn đọc /ɪŋ/ (thêm dấu huyền). Chỉ cần đếm số phụ âm đứng giữa [o] và [ing]: 1 phụ âm (trừ R) → /əʊ/; từ 2 phụ âm trở lên → /ɒ/!"
            accent={accent}
            left={{
              kicker: '1 phụ âm trước [ing] → [o] đọc /əʊ/',
              word: 'coding',
              ipa: '/ˈkəʊ.dɪŋ/',
              formula: 'Nhấn [co] · [o] + 1 PA [d] + [ing] → /əʊ/ · [ing] → /ɪŋ/',
              reason:
                'Từ gốc "code" bỏ [e] thêm [ing] nên giữa [o] và [ing] chỉ có đúng 1 phụ âm [d] → [o] đọc /əʊ/. Chữ [c] trước [o] đọc /k/, đuôi [ing] đọc /ɪŋ/ thêm dấu huyền.',
              steps: ['/ˈkəʊ/', '/ˈkəʊ.dɪŋ/'],
              vietGuide: 'cấu-đình (cấu cao rõ, đình hạ nhẹ)',
              tone: 'blue',
            }}
            right={{
              kicker: '2 phụ âm trước [ing] → [o] đọc /ɒ/',
              word: 'nodding',
              ipa: '/ˈnɒ.dɪŋ/',
              formula: 'Nhấn [no] · [o] + 2 PA [dd] + [ing] → /ɒ/ · [ing] → /ɪŋ/',
              reason:
                'Từ gốc "nod" phải gấp đôi phụ âm thành [dd] trước khi thêm [ing] (để bảo vệ âm ngắn /ɒ/). Có 2 phụ âm giữa [o] và [ing] nên [o] đọc gọn /ɒ/!',
              steps: ['/ˈnɒ/', '/ˈnɒ.dɪŋ/'],
              vietGuide: 'nó-đình (nó ngắn gọn, đình hạ nhẹ)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: '3 "cú lừa" đếm phụ âm cực đỉnh ở Trang 265 (đừng bỏ qua!)',
              text: '1) clothing /ˈkləʊ.ðɪŋ/: viết 2 chữ [th] nhưng ghép thành 1 âm /ð/ nên vẫn đọc /əʊ/! 2) boxing /ˈbɒk.sɪŋ/ & coxing /ˈkɒk.sɪŋ/: viết 1 chữ [x] nhưng phát âm là 2 phụ âm /ks/ nên đọc /ɒ/! 3) bombing /ˈbɒ.mɪŋ/: 2 chữ [mb] đọc /ɒ/ và chữ [b] sau [m] bị câm!',
            }}
          />

          <MindmapPanel253 centerWord="CODING" branches={B75_MINDMAP} />

          <OContrastGrid253
            title="Đấu trường phản xạ 40 từ Bài 75 (Trang 265)"
            subtitle="Bảng ①: 20 từ /əʊ/ · Bảng ②: 20 từ /ɒ/. Bật chế độ Tự đoán để kiểm tra tốc độ đếm phụ âm trước [ing]!"
            words={B75_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            filterOptions={[
              { id: 'all', label: 'Tất cả (40)', match: () => true },
              { id: 'ou', label: 'Bảng ① · /əʊ/ (20)', match: (w) => w.oSound === 'ou' },
              { id: 'o_short', label: 'Bảng ② · /ɒ/ (20)', match: (w) => w.oSound === 'o_short' },
              { id: 'trap', label: 'Từ dễ nhầm (5)', match: (w) => Boolean(w.highlight) },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 266 – 268 · BÀI 76: negotiate – accommodate       */}
      {/* ================================================================= */}
      {activeChapter === 'p266_268' && (
        <div className="space-y-6">
          <ContrastPairBox253
            pages="Trang 266 – 267 · Bài học 76"
            stressSummary="Từ có đuôi [ate] → trọng âm cách [ate] 1 âm tiết. Khi trọng âm rơi vào [o]: nếu sau [o] có mẫu [o] + 1 phụ âm (trừ R) + [ia] thì [o] đọc /əʊ/ (negotiate, associate); trường hợp còn lại [o] đọc /ɒ/ (accommodate)!"
            accent={accent}
            left={{
              kicker: '[o] + 1 PA [t] + [ia] → [o] đọc /əʊ/ · [t] đọc /ʃ/',
              word: 'negotiate',
              ipa: '/nəˈɡəʊ.ʃi.eɪt/',
              formula: "Cách [ate] 1 âm → nhấn [go] · [o]+t+[ia]→/əʊ/ · [t]+[ia]→/ʃ/",
              reason:
                'Trọng âm cách [ate] 1 âm rơi vào [go]. Vì có [o]+1 PA [t]+[ia], [o] đọc /əʊ/ đồng thời [t]+[ia] bật thành /ʃ/! Là Động từ nên đuôi [ate] đọc /eɪt/.',
              steps: ['/ˈɡəʊ/', '/ˈɡəʊ.ʃi.eɪt/', '/nəˈɡəʊ.ʃi.eɪt/'],
              vietGuide: 'nờ-gấu-sì-ây-t (4 nhịp mượt)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trường hợp còn lại → [o] đọc /ɒ/ · [ate] → /eɪt/',
              word: 'accommodate',
              ipa: '/əˈkɒ.mə.deɪt/',
              formula: "Cách [ate] 1 âm → nhấn [co] · không có [ia] → [o] đọc /ɒ/",
              reason:
                'Trọng âm cách [ate] 1 âm [mo] rơi vào [co]. Sau [o] là [mm]+[o] (không phải [1 PA + ia]) nên [o] đọc ngắn /ɒ/. Là Động từ nên đuôi [ate] đọc /eɪt/.',
              steps: ['/ˈkɒ/', '/ˈkɒ.mə.deɪt/', '/əˈkɒ.mə.deɪt/'],
              vietGuide: 'ờ-có-mờ-đây-t',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Mẹo nhận diện đuôi [ate] trong bảng 38 từ Trang 268',
              text: 'Đuôi [ate] đọc /eɪt/ khi là Động từ (dominate, operate, tolerate, consolidate...) và rút gọn thành /ət/ khi là Tính từ / Danh từ (chocolate, doctorate, moderate, obstinate, associate, appropriate, approximate). Nhớ lọc xem 2 "viên ngọc /əʊ/" ẩn trong bảng: associate & appropriate!',
            }}
          />

          <MindmapPanel253
            centerWord="NEGOTIATE"
            branches={B76_MINDMAP}
            rightSlot={
              <div>
                <div className="text-xs font-bold text-blue-800">
                  2 từ đọc /əʊ/ nổi bật giữa 38 từ Trang 268
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Gặp <strong>[o] + 1 PA / [pr] + [ia]</strong> trước [ate] → [o] lập tức đổi sang{' '}
                  <strong>/əʊ/</strong>:
                </p>
                <div className="mt-3 space-y-2">
                  {[
                    {
                      word: 'associate',
                      ipa: '/əˈsəʊ.ʃi.ət/',
                      note: '[o] + 1 PA [c] + [ia] → /əʊ/ · [c]+[ia] → /ʃ/',
                    },
                    {
                      word: 'appropriate',
                      ipa: '/əˈprəʊ.pri.ət/',
                      note: '[o] + cụm [pr] + [ia] → /əʊ/ · Tính từ → /ət/',
                    },
                  ].map((item) => (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent })}
                      className="flex w-full items-center justify-between rounded-xl border border-blue-200 bg-white p-3 text-left hover:border-blue-400"
                    >
                      <div>
                        <div className="font-display text-sm font-extrabold text-slate-900">
                          {item.word}
                        </div>
                        <div className="font-ipa text-xs font-bold text-red-700">{item.ipa}</div>
                        <div className="mt-0.5 text-[11px] text-slate-500">{item.note}</div>
                      </div>
                      <Volume2 className="h-4 w-4 shrink-0 text-blue-700" />
                    </button>
                  ))}
                </div>
              </div>
            }
          />

          <OContrastGrid253
            title="Thực hành trọn bộ 38 từ đuôi [ate] Bài 76 (Trang 268)"
            subtitle="Gồm Bảng ① (20 từ), Bảng ② (12 từ) và Bảng mở rộng phía dưới (6 từ). Lọc theo từ loại để thấy rõ sự khác biệt giữa /eɪt/ (Động từ) và /ət/ (Tính/Danh từ)."
            words={B76_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            filterOptions={[
              { id: 'all', label: 'Tất cả (38)', match: () => true },
              { id: 't1', label: 'Bảng ① (20)', match: (w) => w.table === 1 },
              { id: 't2', label: 'Bảng ② (12)', match: (w) => w.table === 2 },
              { id: 't3', label: 'Bảng ③ (6)', match: (w) => w.table === 3 },
              { id: 'ou', label: 'Âm /əʊ/ (2)', match: (w) => w.oSound === 'ou' },
              { id: 'adj', label: 'Đuôi /ət/ (14)', match: (w) => w.ateType === 'adj_noun' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 269 – 271 · BÀI 77: comma – cola                  */}
      {/* ================================================================= */}
      {activeChapter === 'p269_271' && (
        <div className="space-y-6">
          <ContrastPairBox253
            pages="Trang 269 – 270 · Bài học 77"
            stressSummary="Từ 2 âm tiết có [a] ở cuối luôn nhấn âm đầu tiên, còn [a] cuối không nhấn đọc nhẹ /ə/. Chỉ cần đếm phụ âm giữa [o] và [a]: 1 phụ âm (trừ R) → /əʊ/ (cola, coma, dona); 2 phụ âm → /ɒ/ (comma, donna, vodka)!"
            accent={accent}
            left={{
              kicker: '2 phụ âm [mm] giữa [o] và [a] → [o] đọc /ɒ/',
              word: 'comma',
              ipa: '/ˈkɒ.mə/',
              formula: '2 âm tiết cuối [a] → nhấn [co] · 2 PA [mm] → /ɒ/ · [c]→/k/',
              reason:
                'Trọng âm ở âm đầu [co]. Giữa [o] và [a] có tới 2 phụ âm [mm] nên [o] rơi vào trường hợp còn lại đọc /ɒ/. Chữ [c] trước [o] đọc /k/, [a] cuối hạ nhẹ /ə/.',
              steps: ['/ˈkɒ/', '/ˈkɒ.mə/'],
              vietGuide: 'có-mờ (dấu phẩy)',
              tone: 'emerald',
            }}
            right={{
              kicker: '1 phụ âm [l] giữa [o] và [a] → [o] đọc /əʊ/',
              word: 'cola',
              ipa: '/ˈkəʊ.lə/',
              formula: '2 âm tiết cuối [a] → nhấn [co] · [o]+1 PA+[a] → /əʊ/',
              reason:
                'Trọng âm ở âm đầu [co]. Giữa [o] và [a] chỉ có đúng 1 phụ âm [l] (khác R) nên [o] đọc /əʊ/. Tương tự: sofa, soda, yoga, coma, quota!',
              steps: ['/ˈkəʊ/', '/ˈkəʊ.lə/'],
              vietGuide: 'cấu-lờ (tránh đọc thành "cô-la" cứng)',
              tone: 'blue',
            }}
            bottomNote={{
              title: 'Cặp đôi tối thiểu siêu thú vị trong bảng Trang 271 (1 chữ vs 2 chữ)',
              text: 'Hãy bấm nghe so sánh ngay: coma /ˈkəʊ.mə/ (hôn mê) vs comma /ˈkɒ.mə/ (dấu phẩy); dona /ˈdəʊ.nə/ vs donna /ˈdɒ.nə/! Và chú ý cobra /ˈkəʊ.brə/: cụm [br] đi liền vẫn giúp [o] đọc /əʊ/!',
            }}
          />

          <BranchExplorer253
            kicker="Trang 270 · Sơ đồ 4 cách đọc Phụ âm [c]"
            heading="Bấm từng nhánh để thuộc nằm lòng 4 âm của chữ [c] (/ʃ/, /s/, /k/, /tʃ/)"
            branches={B77_CONSONANT_C_BRANCHES}
            accent={accent}
          />

          <MindmapPanel253 centerWord="COLA" branches={B77_MINDMAP} />

          <OContrastGrid253
            title="Thực hành trọn bộ 40 từ Bài 77 (Trang 271)"
            subtitle="Bảng ①: 28 từ tận cùng [a] trộn xen kẽ /əʊ/ (20 từ) và /ɒ/ (8 từ) · Bảng ②: 12 từ ôn [o]+1 PA+[ing] → /əʊ/."
            words={B77_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            filterOptions={[
              { id: 'all', label: 'Tất cả (40)', match: () => true },
              { id: 't1', label: 'Bảng ① · Đuôi [a] (28)', match: (w) => w.table === 1 },
              { id: 't1_ou', label: 'Đuôi [a] → /əʊ/ (20)', match: (w) => w.table === 1 && w.oSound === 'ou' },
              { id: 't1_o', label: 'Đuôi [a] → /ɒ/ (8)', match: (w) => w.table === 1 && w.oSound === 'o_short' },
              { id: 't2', label: 'Bảng ② · Ôn [ing] (12)', match: (w) => w.table === 2 },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 272 – 273 · BÀI 78: approach – encroaching        */}
      {/* ================================================================= */}
      {activeChapter === 'p272_273' && (
        <div className="space-y-6">
          <ContrastPairBox253
            pages="Trang 272 – 273 · Bài học 78"
            stressSummary="Quy luật cực kỳ gọn gàng cho cụm [oa]: Hễ thấy [oa] trong từ → Trọng âm (') rơi ngay vào [oa] và [oa] + phụ âm (trừ R) đọc là /əʊ/! Phần còn lại không nhấn đọc lướt nhẹ ([a]→/ə/, [en]→/ɪn/, [ing]→/ɪŋ/)."
            accent={accent}
            left={{
              kicker: '[a] đầu không nhấn (/ə/) + [oa] (/əʊ/) + [ch] (/tʃ/)',
              word: 'approach',
              ipa: '/əˈprəʊtʃ/',
              formula: "Trọng âm vào [oa] (hoặc từ 2 âm tiết có [a] đầu) · [oa] → /əʊ/",
              reason:
                'Vừa khớp luật "từ có [oa] nhấn vào [oa]", vừa khớp luật "2 âm tiết có [a] đầu nhấn âm 2". Cụm [proa] đọc /ˈprəʊ/, [ch] cuối bật /tʃ/, [a] đầu hạ nhẹ /ə/.',
              steps: ['/ˈprəʊ/', '/ˈprəʊtʃ/', '/əˈprəʊtʃ/'],
              vietGuide: 'ờ-prấu-ch (bật rõ /tʃ/ cuối)',
              tone: 'blue',
            }}
            right={{
              kicker: '[en] không nhấn (/ɪn/) + [oa] (/əʊ/) + [ing] (/ɪŋ/)',
              word: 'encroaching',
              ipa: '/ɪnˈkrəʊ.tʃɪŋ/',
              formula: "Trọng âm tại [oa] → /ˈkrəʊ/ · [en]→/ɪn/ · [ing]→/ɪŋ/ (huyền)",
              reason:
                'Nhìn thấy [oa] lập tức đặt trọng âm vào [croa] đọc /ˈkrəʊ/. Tiền tố [en] không nhấn đọc /ɪn/, [ch] đọc /tʃ/, hậu tố [ing] thêm dấu huyền thành /ɪŋ/.',
              steps: ['/ˈkrəʊ/', '/ˈkrəʊ.tʃɪŋ/', '/ɪnˈkrəʊ.tʃɪŋ/'],
              vietGuide: 'ìn-crấu-chình (nhấn giữa crấu)',
              tone: 'emerald',
            }}
          />

          <MindmapPanel253 centerWord="ENCROACHING" branches={B78_MINDMAP} />

          <SimpleWordGrid253
            title="Luyện nhanh 12 từ họ [oa] → /əʊ/ (Minh họa quy luật Trang 272 – 273)"
            subtitle="Khởi đầu với 2 từ mẫu của Bài 78 (approach, encroaching) cùng 10 từ đồng quy luật [oa]+PA (trừ R) → /əʊ/ để bạn bật phản xạ ngay trước khi sang trang thực hành kế tiếp."
            words={B78_OA_DRILL_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Interactive 8-word Rapid Quiz spanning Bài 72 → Bài 78 */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Kiểm tra phản xạ 30 giây · Tổng ôn Bài 72 → Bài 78 (Trang 253 – 273)
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  8 câu hỏi tổng hợp chốt Phần V ([y, i] → /aɪ/) và mở khóa Phần VI (Nguyên âm [o])
                  — bấm chọn để nghe và chấm điểm ngay:
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {rapidScore}/{P253_273_RAPID_QUIZ.length}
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
              {P253_273_RAPID_QUIZ.map((q) => {
                const picked = rapidPicks[q.word];
                const answered = Boolean(picked);
                const isRight = picked === q.correct;
                const audioWord = q.word.includes(' vs ') ? q.word.split(' vs ')[0] : q.word;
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
                          onClick={() => speakEnglish(audioWord, { accent })}
                          aria-label={`Nghe từ ${audioWord}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-blue-700"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-2 text-xs font-medium text-slate-700">{q.prompt}</p>
                    </div>

                    <div className="mt-3">
                      <div className="grid grid-cols-1 gap-1.5">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setRapidPicks((prev) => ({ ...prev, [q.word]: opt }));
                              speakEnglish(audioWord, { accent });
                            }}
                            className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-bold transition-colors ${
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

          {/* Grand Summary Card Trang 253 - 273 */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="font-mono text-xs font-bold text-emerald-300">
              TỔNG KẾT TRANG 253 – 273 · CHỐT PHẦN V & MỞ KHÓA PHẦN VI NGUYÊN ÂM [o] (BÀI 72 → 78)
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              4 chìa khóa vàng giúp bạn làm chủ toàn bộ [y, i] → /aɪ/ & [o] → /əʊ/ vs /ɒ/!
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-blue-300">1. Chốt [y, i] → /aɪ/ (Bài 72–73)</div>
                <div className="mt-1 text-slate-200">
                  Đuôi [fy]→/faɪ/ (huyền, nhấn cách 1 âm). [i, y]+NA & [i, y]+1 PA+[a,e,o,y] → /aɪ/
                  (có trọng âm thêm SẮC: society, minor; không nhấn thêm HUYỀN: priority, minority).
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-amber-300">2. Đếm phụ âm sau [o] (Bài 74–77)</div>
                <div className="mt-1 text-slate-200">
                  [o]+1 PA (trừ R)+[e, a, ing, ia] → /əʊ/ (note, coding, negotiate, cola). Từ 2 PA
                  trở lên hoặc âm đóng → /ɒ/ (not, nodding, accommodate, comma).
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-emerald-300">3. Sơ đồ [t], [c] & Đuôi [ate]</div>
                <div className="mt-1 text-slate-200">
                  [t]→/ʃ/ (+ia,ie,io), /tʃ/ (+u nhẹ), /t/. [c]→/ʃ/ (+ia,ie,io), /s/ (+e,i,y), /k/,
                  /tʃ/ (Ý). Đuôi [ate]: Động từ→/eɪt/, Tính/Danh từ→/ət/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-rose-300">4. Cụm [oa] luôn hút trọng âm (Bài 78)</div>
                <div className="mt-1 text-slate-200">
                  Thấy [oa] → nhấn ngay vào [oa] và đọc /əʊ/ ([oa]+PA trừ R): approach /əˈprəʊtʃ/,
                  encroaching /ɪnˈkrəʊ.tʃɪŋ/. Hạ nhẹ [a]→/ə/, [en]→/ɪn/, [ing]→/ɪŋ/.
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_253_273[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/7)
        </span>

        {chapterIdx < CHAPTERS_253_273.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_253_273[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_253_273[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => (onOpenPages274To294 ? onOpenPages274To294() : onNavigate('curriculum', 'l-p6-1'))}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages274To294 ? 'Sang tiếp Trang 274 – 294 (TH Bài 78 – Bài 85)' : 'Luyện tiếp trong Lộ trình 13 Phần'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
