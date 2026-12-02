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
  B78_PRACTICE_WORDS,
  B79_IA_IE_IO_IU_BRANCHES,
  B79_MINDMAP,
  B79_PRACTICE_WORDS,
  B80_MINDMAP,
  B80_PRACTICE_WORDS,
  B81_MINDMAP,
  B81_PRACTICE_WORDS,
  B82_MINDMAP,
  B82_PRACTICE_WORDS,
  B83_CONSONANT_C_BRANCHES,
  B83_MINDMAP,
  B83_PRACTICE_WORDS,
  B84_CONSONANT_S_BRANCHES,
  B84_MINDMAP,
  B84_PRACTICE_WORDS,
  B85_CONSONANT_G_BRANCHES,
  B85_EXCEPTIONS,
  B85_MINDMAP,
  ConsonantBranch274,
  MindmapBranch274,
  OPatternWord274,
  P274_294_RAPID_QUIZ,
  SimpleWord274,
} from '../data/pages274To294Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages274To294ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages295To320?: () => void;
}

type Chapter274Id =
  | 'p274'
  | 'p275_277'
  | 'p278_280'
  | 'p281_283'
  | 'p284_286'
  | 'p287_289'
  | 'p290_292'
  | 'p293_294';

const CHAPTERS_274_294: {
  id: Chapter274Id;
  pages: string;
  shortTitle: string;
  title: string;
  goal: string;
}[] = [
  {
    id: 'p274',
    pages: 'Trang 274',
    shortTitle: 'TH Bài 78: 40 từ [oa]',
    title: 'Thực hành Bài 78: Trọn bộ 40 từ [oa] → /əʊ/ & 2 ca tách âm [o.a]',
    goal: 'Phản xạ nhanh 40 từ [oa] từ 1 đến 4 âm tiết và nhận diện 2 ca đặc biệt tách [o.a]: coalition & Croatian.',
  },
  {
    id: 'p275_277',
    pages: 'Trang 275–277',
    shortTitle: 'Bài 79: Cambodia – Colombia',
    title: 'Bài học 79: [o]+1 PA vs 2 PA+[ia] (/əʊ/ vs /ɒ/) & Sơ đồ [ia, ie, io, iu]',
    goal: 'Phân biệt Cambodia (/əʊ/) vs Colombia (/ɒ/), nắm sơ đồ 3 nhánh [ia, ie, io, iu] và thực hành 35 từ.',
  },
  {
    id: 'p278_280',
    pages: 'Trang 278–280',
    shortTitle: 'Bài 80: emotion – adoption',
    title: 'Bài học 80: [o]+1 PA vs 2 PA+[io], đuôi [tion] → /ʃən/ & 40 từ',
    goal: 'Làm chủ cặp emotion (/əʊ/) vs adoption (/ɒ/), xử lý bẫy noxious/imbroglio và nhóm trọng âm phụ Trang 280.',
  },
  {
    id: 'p281_283',
    pages: 'Trang 281–283',
    shortTitle: 'Bài 81: podium – monosodium',
    title: "Bài học 81: Đuôi [iu] LUÔN đọc /i.ə/, Trọng âm chính (') & phụ (,) + 34 từ",
    goal: 'Ghi nhớ [iu] không phụ thuộc phụ âm trước (strontium /ˈstrɒn.ti.əm/), phân biệt trọng âm phụ [mo]/ɒ/ & chính [so]/əʊ/.',
  },
  {
    id: 'p284_286',
    pages: 'Trang 284–286',
    shortTitle: 'Bài 82: monitor – professor',
    title: 'Bài học 82: Đuôi [or] (1 PA cách 1 âm vs 2 PA ngay trước, trừ [ator])',
    goal: 'Đếm phụ âm trước [or] (monitor vs professor), nhớ [or]→/ɔː/ dấu huyền (matador, corridor) và ca đặc biệt chancellor.',
  },
  {
    id: 'p287_289',
    pages: 'Trang 287–289',
    shortTitle: 'Bài 83: bankruptcy – novelty',
    title: 'Bài học 83: Từ 3 âm tiết đuôi [y], [cy] → /si/ & Sơ đồ 4 âm [c]',
    goal: 'Nhấn âm đầu tiên cho từ 3 âm tiết tận cùng [y], đọc [cy]→/si/ (dấu huyền), phân biệt [fy, py]→/aɪ/ và luyện 40 từ.',
  },
  {
    id: 'p290_292',
    pages: 'Trang 290–292',
    shortTitle: 'Bài 84: possible – responsible',
    title: 'Bài học 84: Đuôi [le] (1 PA vs 2 PA, trừ [able]) & Sơ đồ 4 âm [s]',
    goal: 'Phản xạ trọng âm 32 từ đuôi [le] (cẩn thận [t] câm trong apostle, epistle), nắm trọn 4 nhánh [s] và ôn 8 từ [ing].',
  },
  {
    id: 'p293_294',
    pages: 'Trang 293–294',
    shortTitle: 'Bài 85: confident – intelligent',
    title: 'Bài học 85: Đuôi [ent], Sơ đồ Phụ âm [g], 4 ngoại lệ [-ponent] & Tổng ôn',
    goal: 'Nắm quy luật trọng âm [ent], 3 nhánh [g] (get/begin/forget), 4 ngoại lệ component–opponent và test nhanh 8 câu.',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

function ContrastPairBox274({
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

function MindmapPanel274({
  centerWord,
  branches,
  rightSlot,
}: {
  centerWord: string;
  branches: MindmapBranch274[];
  rightSlot?: React.ReactNode;
}) {
  const toneBorder = (tone: MindmapBranch274['tone']) => {
    if (tone === 'red') return 'border-rose-200 bg-rose-50/40';
    if (tone === 'amber') return 'border-amber-200 bg-amber-50/40';
    if (tone === 'emerald') return 'border-emerald-200 bg-emerald-50/40';
    return 'border-indigo-200 bg-indigo-50/40';
  };
  const toneIndex = (tone: MindmapBranch274['tone']) => {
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
      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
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

function BranchExplorer274({
  kicker,
  heading,
  branches,
  accent,
}: {
  kicker: string;
  heading: string;
  branches: ConsonantBranch274[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === selectedId) ?? branches[0];

  const toneActive = (tone: ConsonantBranch274['tone']) => {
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
              <div className="text-[11px] font-semibold opacity-80">Nhánh {b.num}</div>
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
// PRACTICE GRIDS
// =========================================================================

function SimpleWordGrid274({
  title,
  subtitle,
  words,
  tableLabels,
  accent,
  onDecodeWord,
}: {
  title: string;
  subtitle: string;
  words: SimpleWord274[];
  tableLabels?: { t1: string; t2: string; special?: string };
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [filter, setFilter] = useState<'all' | 't1' | 't2' | 'special'>('all');
  const [hideIpa, setHideIpa] = useState(false);

  const visible = words.filter((w) => {
    if (filter === 't1') return w.table === 1;
    if (filter === 't2') return w.table === 2;
    if (filter === 'special') return Boolean(w.highlight);
    return true;
  });

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-bold text-blue-700">{title}</div>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tableLabels && (
            <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {[
                { id: 'all', label: `Tất cả (${words.length})` },
                { id: 't1', label: tableLabels.t1 },
                { id: 't2', label: tableLabels.t2 },
                ...(tableLabels.special ? [{ id: 'special', label: tableLabels.special }] : []),
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as typeof filter)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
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
                ? 'border-amber-300 bg-amber-50/60'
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
              <span className="truncate">{item.note ?? item.tag ?? '[oa] → /əʊ/'}</span>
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

function OPatternGrid274({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  filterOptions,
  quizKind = 'o_sound',
}: {
  title: string;
  subtitle: string;
  words: OPatternWord274[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  filterOptions: { id: string; label: string; match: (w: OPatternWord274) => boolean }[];
  quizKind?: 'o_sound' | 'stress_suffix' | 'hide_ipa';
}) {
  const [filterId, setFilterId] = useState<string>(filterOptions[0].id);
  const [interactiveMode, setInteractiveMode] = useState(false);
  const [picks, setPicks] = useState<Record<string, string>>({});

  const activeFilter = filterOptions.find((f) => f.id === filterId) ?? filterOptions[0];
  const visible = words.filter(activeFilter.match);

  const correctCount = Object.entries(picks).filter(([word, guess]) => {
    const found = words.find((w) => w.word === word);
    if (!found) return false;
    if (quizKind === 'o_sound') return found.oSound === guess;
    if (quizKind === 'stress_suffix') return found.stressType === guess;
    return false;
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
              setInteractiveMode((p) => !p);
              setPicks({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              interactiveMode
                ? 'bg-blue-700 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {quizKind === 'hide_ipa' ? (
              interactiveMode ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            {quizKind === 'o_sound'
              ? interactiveMode
                ? 'Tắt tự đoán /əʊ/ vs /ɒ/'
                : 'Tự đoán /əʊ/ hay /ɒ/'
              : quizKind === 'stress_suffix'
              ? interactiveMode
                ? 'Tắt tự đoán trọng âm'
                : 'Tự đoán vị trí trọng âm'
              : interactiveMode
              ? 'Hiện IPA'
              : 'Ẩn IPA tự đọc'}
          </button>
        </div>
      </div>

      {interactiveMode && quizKind !== 'hide_ipa' && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/50 px-3.5 py-2.5 text-xs text-slate-700">
          <span>
            {quizKind === 'o_sound'
              ? 'Đếm phụ âm sau [o] rồi chọn nhanh /əʊ/ hay /ɒ/ — hệ thống sẽ phát âm & chấm điểm ngay:'
              : 'Đếm số phụ âm trước đuôi để đoán trọng âm: 1 PA → Cách 1 âm · 2 PA → Ngay trước đuôi:'}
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
          const canQuizThis =
            (quizKind === 'o_sound' && (item.oSound === 'ou' || item.oSound === 'o_short')) ||
            (quizKind === 'stress_suffix' &&
              (item.stressType === 'skip_1' || item.stressType === 'right_before'));
          const expected = quizKind === 'o_sound' ? item.oSound : item.stressType ?? '';
          const isRight = picked === expected;

          return (
            <div
              key={`${item.table}-${item.word}`}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                interactiveMode && canQuizThis && answered
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : 'border-rose-300 bg-rose-50/50'
                  : item.highlight
                  ? 'border-amber-300 bg-amber-50/60'
                  : 'border-slate-200 bg-slate-50/40 hover:border-blue-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-sm font-extrabold text-slate-900">
                    {item.word}
                  </div>
                  <div className="mt-0.5 font-ipa text-xs font-semibold text-red-700">
                    {interactiveMode && (quizKind === 'hide_ipa' || (canQuizThis && !answered))
                      ? '• • • (tự kiểm tra)'
                      : item.ipa}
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

              {interactiveMode && canQuizThis ? (
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {(quizKind === 'o_sound'
                    ? [
                        { id: 'ou', label: '/əʊ/' },
                        { id: 'o_short', label: '/ɒ/' },
                      ]
                    : [
                        { id: 'skip_1', label: 'Cách 1 âm' },
                        { id: 'right_before', label: 'Ngay trước' },
                      ]
                  ).map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => {
                        setPicks((prev) => ({ ...prev, [item.word]: choice.id }));
                        speakEnglish(item.word, { accent });
                      }}
                      className={`rounded-lg border px-2 py-1 text-[11px] font-bold transition-colors ${
                        answered && expected === choice.id
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : picked === choice.id && !isRight
                          ? 'border-rose-500 bg-rose-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400'
                      }`}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-1.5 text-[11px] text-slate-600">
                  <span className="truncate">
                    {item.oSound === 'ou' && <strong className="text-blue-700">/əʊ/</strong>}
                    {item.oSound === 'o_short' && (
                      <strong className="text-emerald-700">/ɒ/</strong>
                    )}
                    {item.note
                      ? `${item.oSound !== 'other' ? ' · ' : ''}${item.note}`
                      : item.oSound === 'ou'
                      ? ' · 1 PA → /əʊ/'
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

export default function Pages274To294View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages295To320,
}: Pages274To294ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter274Id>('p274');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_274_294.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_274_294[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P274_294_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;

  const goChapter = (id: Chapter274Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 8-Chapter Navigation Strip (2 balanced rows of 4 on desktop) */}
      <nav
        aria-label="Chọn chặng Trang 274 đến 294"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {CHAPTERS_274_294.map((ch, idx) => {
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
            {currentChapter.pages} · Chặng {chapterIdx + 1}/8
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
      {/* CHẶNG 1 · TRANG 274 · THỰC HÀNH BÀI 78: 40 TỪ [oa] → /əʊ/         */}
      {/* ================================================================= */}
      {activeChapter === 'p274' && (
        <div className="space-y-6">
          <ContrastPairBox274
            pages="Trang 274 · Thực hành Bài học 78 ([oa] → /əʊ/)"
            stressSummary="Quy tắc cốt lõi của Trang 274: Hễ gặp [oa] liền nhau trong cùng 1 âm tiết thì trọng âm rơi ngay vào [oa] và đọc là /əʊ/. Riêng 2 từ dài đặc biệt trong Bảng ② (coalition & Croatian), chữ [o] và [a] TÁCH thành 2 âm tiết riêng nên trọng âm nhường cho luật [io / ia]!"
            accent={accent}
            left={{
              kicker: 'Nhóm chính (38/40 từ): [oa] liền nhau → nhấn ngay [oa] = /əʊ/',
              word: 'approachable',
              ipa: '/əˈprəʊ.tʃə.bl/',
              formula: "Trọng âm tại [oa] → /ˈprəʊ/ · [a] đầu→/ə/ · [able]→/ə.bl/",
              reason:
                'Dù từ kéo dài tới 4 âm tiết (approach → approaching → approachable), cứ thấy cụm [oa] là khóa trọng âm ngay vào [oa] đọc /əʊ/!',
              steps: ['/ˈprəʊ/', '/ˈprəʊ.tʃə.bl/', '/əˈprəʊ.tʃə.bl/'],
              vietGuide: 'ờ-prấu-chờ-bồl',
              tone: 'blue',
            }}
            right={{
              kicker: '2 ca tách âm [o.a] đáng chú ý ở Bảng ② (coalition & Croatian)',
              word: 'Croatian',
              ipa: '/krəʊˈeɪ.ʃən/',
              formula: 'Tách [Cro.a.tian] · [ia] kéo trọng âm về [a] (/ˈeɪ/) · [o]→/əʊ/',
              reason:
                'Trong "Croatian" (/krəʊˈeɪ.ʃən/) và "coalition" (/ˌkəʊ.əˈlɪ.ʃən/), chữ [o] và [a] thuộc 2 âm tiết khác nhau nên không gộp thành 1 âm [oa] — nhưng chữ [o] đứng mở vẫn đọc /əʊ/!',
              steps: ['/ˈeɪ/', '/ˈeɪ.ʃən/', '/krəʊˈeɪ.ʃən/'],
              vietGuide: 'crầu-ấy-sần (đẩy mạnh ấy)',
              tone: 'amber',
            }}
          />

          <SimpleWordGrid274
            title="Thực hành trọn bộ 40 từ [oa] Bài 78 (Trang 274)"
            subtitle="Bảng ①: 20 từ 1 âm tiết đọc gọn 1 nhịp /əʊ/ · Bảng ②: 20 từ đa âm tiết từ 1 → 4 nhịp (2 ô vàng là ca tách [o.a])."
            words={B78_PRACTICE_WORDS}
            tableLabels={{
              t1: 'Bảng ① · 1 âm tiết (20)',
              t2: 'Bảng ② · Đa âm tiết (20)',
              special: 'Tách [o.a] (2)',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 275 – 277 · BÀI 79: Cambodia – Colombia           */}
      {/* ================================================================= */}
      {activeChapter === 'p275_277' && (
        <div className="space-y-6">
          <ContrastPairBox274
            pages="Trang 275 – 276 · Bài học 79"
            stressSummary="Từ có [ia, ien, io, iu] → Trọng âm (') rơi ngay vào nguyên âm đứng trước nó. Đếm ngay số phụ âm giữa [o] và [ia]: 1 phụ âm (trừ R) → /əʊ/ (Cambodia); 2 phụ âm → /ɒ/ (Colombia)!"
            accent={accent}
            left={{
              kicker: '[o] + 1 phụ âm [d] + [ia] → [o] đọc /əʊ/',
              word: 'Cambodia',
              ipa: '/kæmˈbəʊ.di.ə/',
              formula: "Trọng âm ngay trước [ia] → [bo] · 1 PA [d] → /ˈbəʊ/ · [dia]→/di.ə/",
              reason:
                'Trọng âm rơi ngay trước [ia] là [bo]. Giữa [o] và [ia] chỉ có 1 phụ âm [d] nên [o] đọc /əʊ/. Vì [d] không nằm trong bộ [s, g, c, t] nên [ia] đọc tách 2 nhịp /i.ə/.',
              steps: ['/ˈbəʊ/', '/ˈbəʊ.di.ə/', '/kæmˈbəʊ.di.ə/'],
              vietGuide: 'kem-bấu-đi-ờ',
              tone: 'blue',
            }}
            right={{
              kicker: '[o] + 2 phụ âm [mb] + [ia] → [o] đọc /ɒ/',
              word: 'Colombia',
              ipa: '/kəˈlɒm.bi.ə/',
              formula: "Trọng âm ngay trước [ia] → [lom] · 2 PA [mb] → /ˈlɒm/ · [bia]→/bi.ə/",
              reason:
                'Trọng âm rơi ngay trước [ia] là [lom]. Giữa [o] và [ia] có 2 phụ âm [mb] nên [o] rơi vào trường hợp còn lại đọc /ɒ/. [b] không thuộc [s, g, c, t] nên [bia] đọc /bi.ə/.',
              steps: ['/ˈlɒm/', '/ˈlɒm.bi.ə/', '/kəˈlɒm.bi.ə/'],
              vietGuide: 'cờ-lóm-bi-ờ',
              tone: 'emerald',
            }}
          />

          <BranchExplorer274
            kicker="Trang 276 · Sơ đồ 3 nhánh đọc cụm [ia, ie, io, iu]"
            heading="Nhớ quy tắc vàng [s, g, c, t] để đọc đúng mọi đuôi [ia, ie, io, iu] trong 2 giây"
            branches={B79_IA_IE_IO_IU_BRANCHES}
            accent={accent}
          />

          <MindmapPanel274 centerWord="CAMBODIA" branches={B79_MINDMAP} />

          <OPatternGrid274
            title="Thực hành trọn bộ 35 từ Bài 79 (Trang 277)"
            subtitle="Bảng ① (20 từ) & Bảng ② (15 từ dài có trọng âm phụ). Chú ý 3 từ ở cuối Bảng ② (confidential, providential, consequential) có trọng âm phụ [o] đọc /ɒ/!"
            words={B79_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            filterOptions={[
              { id: 'all', label: 'Tất cả (35)', match: () => true },
              { id: 't1', label: 'Bảng ① (20)', match: (w) => w.table === 1 },
              { id: 't2', label: 'Bảng ② · Từ dài (15)', match: (w) => w.table === 2 },
              { id: 'o_short', label: 'Âm [o]→/ɒ/ (3)', match: (w) => w.oSound === 'o_short' },
              { id: 'special', label: 'Điểm nhấn (7)', match: (w) => Boolean(w.highlight) },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 278 – 280 · BÀI 80: emotion – adoption            */}
      {/* ================================================================= */}
      {activeChapter === 'p278_280' && (
        <div className="space-y-6">
          <ContrastPairBox274
            pages="Trang 278 – 279 · Bài học 80"
            stressSummary="Tương tự [ia], hễ gặp [io] thì trọng âm (') rơi ngay vào nguyên âm trước [io]. Nếu sau [o] có 1 phụ âm (trừ R) + [io] → /əʊ/ (emotion); có 2 phụ âm + [io] → /ɒ/ (adoption). Đặc biệt, [t]+[io] biến ngay thành [tion] → /ʃən/!"
            accent={accent}
            left={{
              kicker: '[o] + 1 phụ âm [t] + [io] → /əʊ/ · [tion] → /ʃən/',
              word: 'emotion',
              ipa: '/ɪˈməʊ.ʃən/',
              formula: "Trọng âm ngay trước [io] → [mo] · 1 PA [t] → /ˈməʊ/ · [e]→/ɪ/",
              reason:
                'Giữa [o] và [io] chỉ có 1 phụ âm [t] nên [mo] đọc /ˈməʊ/. Vì [io] đứng sau [t] (trong bộ [s,g,c,t]) nên [tion] gọn thành /ʃən/. [e] đầu không nhấn đọc /ɪ/.',
              steps: ['/ˈməʊ/', '/ˈməʊ.ʃən/', '/ɪˈməʊ.ʃən/'],
              vietGuide: 'ì-mấu-sần',
              tone: 'blue',
            }}
            right={{
              kicker: '[o] + 2 phụ âm [pt] + [io] → /ɒ/ · [tion] → /ʃən/',
              word: 'adoption',
              ipa: '/əˈdɒp.ʃən/',
              formula: "Trọng âm ngay trước [io] → [dop] · 2 PA [pt] → /ˈdɒp/ · [a]→/ə/",
              reason:
                'Giữa [o] và [io] có 2 phụ âm [pt] nên [o] đọc ngắn /ɒ/. Đuôi [tion] vẫn gọn /ʃən/, chữ [a] đầu không nhấn hạ nhẹ /ə/.',
              steps: ['/ˈdɒp/', '/ˈdɒp.ʃən/', '/əˈdɒp.ʃən/'],
              vietGuide: 'ờ-đóp-sần',
              tone: 'emerald',
            }}
            bottomNote={{
              title: '3 chi tiết tinh tế trong bảng 40 từ Trang 280',
              text: '1) corrosion, erosion, explosion: Nguyên âm + [s] + [io] đọc rung /ʒən/ (không phải /ʃən/)! 2) noxious & obnoxious: chữ [x] tạo 2 âm /kʃ/ nên [o] đọc ngắn /ɒ/! 3) imbroglio /ɪmˈbrəʊ.lɪ.əʊ/: từ gốc Ý có chữ [g] câm!',
            }}
          />

          <MindmapPanel274 centerWord="EMOTION" branches={B80_MINDMAP} />

          <OPatternGrid274
            title="Đấu trường 40 từ [io] Bài 80 (Trang 280)"
            subtitle="Bảng ① (20 từ) & Bảng ② (20 từ) trộn /əʊ/ (25 từ) và /ɒ/ (15 từ). Bật chế độ Tự đoán để kiểm tra tốc độ đếm 1 PA vs 2 PA trước [io]!"
            words={B80_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            filterOptions={[
              { id: 'all', label: 'Tất cả (40)', match: () => true },
              { id: 't1', label: 'Bảng ① (20)', match: (w) => w.table === 1 },
              { id: 't2', label: 'Bảng ② (20)', match: (w) => w.table === 2 },
              { id: 'ou', label: 'Âm /əʊ/ (25)', match: (w) => w.oSound === 'ou' },
              { id: 'o_short', label: 'Âm /ɒ/ (15)', match: (w) => w.oSound === 'o_short' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 281 – 283 · BÀI 81: podium – monosodium           */}
      {/* ================================================================= */}
      {activeChapter === 'p281_283' && (
        <div className="space-y-6">
          <ContrastPairBox274
            pages="Trang 281 – 282 · Bài học 81"
            stressSummary="Khép lại bộ tứ [ia, ien, io, iu] với đuôi [iu]: Trọng âm chính (') rơi ngay trước [iu], và riêng [iu] KHÔNG cần xét phụ âm đứng trước — luôn đọc tách 2 nhịp /i.ə/! Trong từ dài như monosodium, học cách xử lý đồng thời trọng âm phụ (,) đọc /ɒ/ và trọng âm chính (') đọc /əʊ/!"
            accent={accent}
            left={{
              kicker: '1 trọng âm chính (\') trước [iu] → [po] đọc /ˈpəʊ/',
              word: 'podium',
              ipa: '/ˈpəʊ.di.əm/',
              formula: "Trọng âm trước [iu] → [po] · [o]+1 PA [d]+[iu]→/əʊ/ · [iu]→/i.ə/",
              reason:
                'Giữa [o] và [iu] có 1 phụ âm [d] nên [po] đọc /ˈpəʊ/. Cụm [dium] luôn tách rõ 2 nhịp nhẹ thành /di.əm/.',
              steps: ['/ˈpəʊ/', '/ˈpəʊ.di.əm/'],
              vietGuide: 'pấu-đi-ầm',
              tone: 'blue',
            }}
            right={{
              kicker: 'Cả trọng âm phụ (,) /ɒ/ lẫn chính (\') /əʊ/ trong cùng 1 từ!',
              word: 'monosodium',
              ipa: '/ˌmɒ.nəˈsəʊ.di.əm/',
              formula: "Phụ (,) [mo]→/ˌmɒ/ (ngang) · Chính (') [so]→/ˈsəʊ/ (sắc)",
              reason:
                'Ở trọng âm chính [so] có [o]+1 PA [d]+[iu] nên đọc /ˈsəʊ/ (thêm dấu sắc). Ở trọng âm phụ [mo] không thuộc luật /əʊ/ nên đọc /ˌmɒ/ (giữ thanh ngang, không cao bằng âm chính)!',
              steps: ['/ˈsəʊ.di.əm/', '/ˌmɒ.nəˈsəʊ.di.əm/'],
              vietGuide: 'mo-nờ-sấu-đi-ầm (mo ngang, sấu cao nhất)',
              tone: 'amber',
            }}
            bottomNote={{
              title: 'Điểm sáng không thể bỏ qua ở Trang 283: osmium, strontium & opprobrium',
              text: '1) osmium /ˈɒz.mɪ.əm/ và strontium /ˈstrɒn.ti.əm/: có 2 phụ âm trước [iu] nên [o] đọc ngắn /ɒ/ — và hãy nhìn strontium: dù [iu] đứng ngay sau [t], nó vẫn đọc /ti.əm/ chứ KHÔNG thành /ʃəm/! 2) opprobrium /əˈprəʊ.brɪ.əm/: cụm [br] đi liền giúp [o] vẫn đọc /əʊ/!',
            }}
          />

          <MindmapPanel274 centerWord="PODIUM" branches={B81_MINDMAP} />

          <OPatternGrid274
            title="Thực hành trọn bộ 34 từ Bài 81 (Trang 283)"
            subtitle="Bảng ①: 18 từ đuôi [iu] (16 từ /əʊ/ vs 2 từ /ɒ/: osmium, strontium) · Bảng ②: 16 từ tổng ôn [ia, io, ing] phân biệt /əʊ/ vs /ɒ/."
            words={B81_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            filterOptions={[
              { id: 'all', label: 'Tất cả (34)', match: () => true },
              { id: 't1', label: 'Bảng ① · Đuôi [iu] (18)', match: (w) => w.table === 1 },
              { id: 't2', label: 'Bảng ② · Tổng ôn (16)', match: (w) => w.table === 2 },
              { id: 'ou', label: 'Âm /əʊ/ (24)', match: (w) => w.oSound === 'ou' },
              { id: 'o_short', label: 'Âm /ɒ/ (10)', match: (w) => w.oSound === 'o_short' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 284 – 286 · BÀI 82: monitor – professor           */}
      {/* ================================================================= */}
      {activeChapter === 'p284_286' && (
        <div className="space-y-6">
          <ContrastPairBox274
            pages="Trang 284 – 285 · Bài học 82"
            stressSummary="Quy luật đếm phụ âm cực chuẩn cho đuôi [or] (trừ các từ đuôi [ator]): Nếu trước [or] có 1 phụ âm → Trọng âm (') CÁCH [or] 1 âm tiết (monitor); nếu trước [or] có 2 phụ âm → Trọng âm (') rơi NGAY TRƯỚC [or] (professor)!"
            accent={accent}
            left={{
              kicker: 'Trước [or] có 1 phụ âm [t] → Trọng âm CÁCH [or] 1 âm',
              word: 'monitor',
              ipa: '/ˈmɒ.nɪ.tə/',
              formula: "Cách [or] 1 âm [ni] → nhấn [mo] · [o]→/ɒ/ · [or]→/ə/",
              reason:
                'Trước [or] chỉ có 1 phụ âm [t] nên nhảy cách qua âm [ni], đặt trọng âm vào [mo]. [o] không thuộc luật /əʊ/ → /ɒ/, [ni]→/nɪ/, [or] không nhấn → /ə/.',
              steps: ['/ˈmɒ/', '/ˈmɒ.nɪ/', '/ˈmɒ.nɪ.tə/'],
              vietGuide: 'mó-nì-tờ',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trước [or] có 2 phụ âm [ss] → Trọng âm NGAY TRƯỚC [or]',
              word: 'professor',
              ipa: '/prəˈfe.sə/',
              formula: "2 PA [ss] trước [or] → nhấn [fe] · [e]→/e/ · [pro]→/prə/",
              reason:
                'Trước [or] có 2 phụ âm [ss] nên trọng âm rơi ngay vào âm liền trước là [fe]. [e] không thuộc luật /iː/ → /e/; [pro] đầu và [or] cuối hạ nhẹ /ə/.',
              steps: ['/ˈfe/', '/ˈfe.sə/', '/prəˈfe.sə/'],
              vietGuide: 'prờ-fé-sờ',
              tone: 'emerald',
            }}
            bottomNote={{
              title: '2 điểm đặc biệt cần nhớ ngay ở Trang 285 – 286',
              text: '1) Một số từ có [or] không nhấn đọc dài /ɔː/ nhưng vẫn thêm DẤU HUYỀN: matador /ˈmæ.tə.dɔː/, corridor /ˈkɒ.rɪ.dɔː/. 2) Từ "chancellor" /ˈtʃæn.sə.lə/ được sách tô màu cam ở Trang 286 vì viết 2 chữ [ll] nhưng trọng âm vẫn rơi âm 1!',
            }}
          />

          <MindmapPanel274 centerWord="MONITOR" branches={B82_MINDMAP} />

          <OPatternGrid274
            title="Thực hành trọn bộ 39 từ Bài 82 (Trang 286)"
            subtitle="Bảng ①: 23 từ đuôi [or] (bật chế độ Tự đoán trọng âm để luyện phản xạ 1 PA vs 2 PA!) · Bảng ②: 16 từ ôn [o]+1 PA+[e] → /əʊ/."
            words={B82_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            quizKind="stress_suffix"
            filterOptions={[
              { id: 'all', label: 'Tất cả (39)', match: () => true },
              { id: 't1', label: 'Bảng ① · Đuôi [or] (23)', match: (w) => w.table === 1 },
              { id: 'skip', label: '1 PA → Cách 1 âm (12)', match: (w) => w.stressType === 'skip_1' },
              { id: 'right', label: '2 PA → Ngay trước (10)', match: (w) => w.stressType === 'right_before' },
              { id: 't2', label: 'Bảng ② · Ôn [o]+1PA+[e] (16)', match: (w) => w.table === 2 },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 287 – 289 · BÀI 83: bankruptcy – novelty          */}
      {/* ================================================================= */}
      {activeChapter === 'p287_289' && (
        <div className="space-y-6">
          <ContrastPairBox274
            pages="Trang 287 – 288 · Bài học 83"
            stressSummary="Từ 3 âm tiết có [y] ở cuối → Trọng âm (') rơi ngay vào ÂM ĐẦU TIÊN! Khi gặp đuôi [cy] thì [c] đứng trước [y] đọc /s/ → [cy] đọc /si/ thêm dấu huyền. (Lưu ý riêng các từ có đuôi [fy, py] thì [y] đọc thành /aɪ/!)"
            accent={accent}
            left={{
              kicker: '3 âm tiết đuôi [y] → nhấn âm 1 [ban] · [cy] → /si/',
              word: 'bankruptcy',
              ipa: '/ˈbæŋ.krəpt.si/',
              formula: "Nhấn [ban] (/ˈbæŋ/) · [n]+/k/→/ŋ/ · [u]→/ə/ · [cy]→/si/ (huyền)",
              reason:
                'Từ 3 âm tiết tận cùng [y] → nhấn âm đầu [ban]. [a] không thuộc luật /eɪ/ nên đọc /æ/; [n] trước /k/ đọc /ŋ/; [u] không nhấn thành /ə/; [cy] đọc /si/ thêm dấu huyền.',
              steps: ['/ˈbæŋ/', '/ˈbæŋ.krəpt/', '/ˈbæŋ.krəpt.si/'],
              vietGuide: 'béng-crợp-t-sì',
              tone: 'blue',
            }}
            right={{
              kicker: '3 âm tiết đuôi [y] → nhấn âm 1 [no] · [o] → /ɒ/',
              word: 'novelty',
              ipa: '/ˈnɒ.vəl.ti/',
              formula: "Nhấn [no] (/ˈnɒ/) · [e] không nhấn→/ə/ · [ty]→/ti/ (huyền)",
              reason:
                'Từ 3 âm tiết tận cùng [y] → nhấn âm đầu [no]. [o] không thuộc quy luật /əʊ/ nên đọc /ɒ/; [vel] không nhấn hạ nhẹ /vəl/; [ty] cuối đọc /ti/ thêm dấu huyền.',
              steps: ['/ˈnɒ/', '/ˈnɒ.vəl/', '/ˈnɒ.vəl.ti/'],
              vietGuide: 'nó-vồl-tì',
              tone: 'emerald',
            }}
          />

          <BranchExplorer274
            kicker="Trang 288 · Sơ đồ 4 cách đọc Phụ âm [c] (nhấn mạnh nhánh [cy] → /si/)"
            heading="Bấm từng nhánh để phân biệt ngay [cy] → /si/ (policy, prophecy) với [c]+a/o → /k/"
            branches={B83_CONSONANT_C_BRANCHES}
            accent={accent}
          />

          <MindmapPanel274 centerWord="BANKRUPTCY" branches={B83_MINDMAP} />

          <OPatternGrid274
            title="Thực hành trọn bộ 40 từ Bài 83 (Trang 289)"
            subtitle="Bảng ①: 32 từ 3 âm tiết đuôi [y] nhấn âm đầu ([a]→/æ/, [o]→/ɒ/, nổi bật 6 từ đuôi [cy]→/si/ và honesty có [h] câm) · Bảng ②: 8 từ ôn [ing] /əʊ/ vs /ɒ/."
            words={B83_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            quizKind="hide_ipa"
            filterOptions={[
              { id: 'all', label: 'Tất cả (40)', match: () => true },
              { id: 't1_a', label: 'Bảng ① · [a]→/æ/ (19)', match: (w) => w.table === 1 && w.oSound === 'other' },
              { id: 't1_o', label: 'Bảng ① · [o]→/ɒ/ (13)', match: (w) => w.table === 1 && w.oSound === 'o_short' },
              { id: 'cy', label: 'Đuôi [cy] & [h] câm (7)', match: (w) => Boolean(w.highlight) },
              { id: 't2', label: 'Bảng ② · Ôn [ing] (8)', match: (w) => w.table === 2 },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 290 – 292 · BÀI 84: possible – responsible        */}
      {/* ================================================================= */}
      {activeChapter === 'p290_292' && (
        <div className="space-y-6">
          <ContrastPairBox274
            pages="Trang 290 – 291 · Bài học 84"
            stressSummary="Quy luật đuôi [le] (trừ các từ kết thúc bằng [able]): Trước [le] có 1 phụ âm → Trọng âm (') CÁCH [le] 1 âm tiết (possible, responsible); trước [le] có 2 phụ âm → Trọng âm (') rơi NGAY TRƯỚC [le] (dismantle, example, apostle)!"
            accent={accent}
            left={{
              kicker: 'Trước [le] có 1 phụ âm [b] → Cách [le] 1 âm ([po])',
              word: 'possible',
              ipa: '/ˈpɒ.sɪ.bəl/',
              formula: "Cách [le] 1 âm [si] → nhấn [po] · [o]→/ɒ/ · [ss]→/s/",
              reason:
                'Trước [le] chỉ có 1 phụ âm [b] nên trọng âm nhảy cách qua [si], rơi vào [po] (/ˈpɒ/). Hai chữ [ss] giống nhau phiên âm gộp lấy 1 âm /s/, đuôi [ble] đọc /bəl/.',
              steps: ['/ˈpɒ/', '/ˈpɒ.sɪ/', '/ˈpɒ.sɪ.bəl/'],
              vietGuide: 'pó-sì-bồl',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trước [le] có 1 phụ âm [b] → Cách [le] 1 âm ([pon])',
              word: 'responsible',
              ipa: '/rɪsˈpɒn.sɪ.bəl/',
              formula: "Cách [le] 1 âm [si] → nhấn [pon] · [o]→/ɒ/ · [s]→/s/",
              reason:
                'Tương tự possible: trước [le] có 1 phụ âm [b] → nhấn cách 1 âm ngay tại [pon] (/ˈpɒn/). Cả 2 chữ [s] đều rơi vào nhánh (4) giữ nguyên /s/!',
              steps: ['/ˈpɒn/', '/ˈpɒn.sɪ.bəl/', '/rɪsˈpɒn.sɪ.bəl/'],
              vietGuide: 'rìs-pón-sì-bồl',
              tone: 'emerald',
            }}
            bottomNote={{
              title: '2 cặp từ cực đắt giá trong bảng 32 từ Trang 292',
              text: '1) Cặp [t] câm trong [stle]: apostle /əˈpɒ.səl/ và epistle /ɪˈpɪ.səl/ (2 PA [st] kéo trọng âm ngay trước [le], đồng thời [t] im lặng hoàn toàn!). 2) So sánh [s] giữa 2 NA đọc rung /z/ (visible, invisible, divisible, resistible) vs [ss] đọc /s/ (possible, permissible)!',
            }}
          />

          <BranchExplorer274
            kicker="Trang 291 · Sơ đồ 4 cách đọc Phụ âm [s]"
            heading="Phân biệt chuẩn 4 âm của chữ [s]: /ʃ/, /ʒ/, /z/ và /s/ (kèm quy tắc gộp [ss] → /s/)"
            branches={B84_CONSONANT_S_BRANCHES}
            accent={accent}
          />

          <MindmapPanel274 centerWord="POSSIBLE" branches={B84_MINDMAP} />

          <OPatternGrid274
            title="Thực hành trọn bộ 40 từ Bài 84 (Trang 292)"
            subtitle="Bảng ①: 32 từ đuôi [le] (bật chế độ Tự đoán trọng âm để luyện phản xạ 1 PA vs 2 PA trước [le]!) · Bảng ②: 8 từ ôn [o]+2 PA+[ing] → /ɒ/."
            words={B84_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            quizKind="stress_suffix"
            filterOptions={[
              { id: 'all', label: 'Tất cả (40)', match: () => true },
              { id: 't1', label: 'Bảng ① · Đuôi [le] (32)', match: (w) => w.table === 1 },
              { id: 'skip', label: '1 PA → Cách 1 âm (21)', match: (w) => w.stressType === 'skip_1' },
              { id: 'right', label: '2 PA → Ngay trước (11)', match: (w) => w.stressType === 'right_before' },
              { id: 't2', label: 'Bảng ② · Ôn [ing]→/ɒ/ (8)', match: (w) => w.table === 2 },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 8 · TRANG 293 – 294 · BÀI 85: confident – intelligent       */}
      {/* ================================================================= */}
      {activeChapter === 'p293_294' && (
        <div className="space-y-6">
          <ContrastPairBox274
            pages="Trang 293 – 294 · Bài học 85"
            stressSummary="Quy luật đuôi [ent] y hệt đuôi [or] & [le]: Trước [ent] có 1 phụ âm hoặc nguyên âm → Trọng âm (') CÁCH [ent] 1 âm tiết (confident, intelligent); trước [ent] có 2 phụ âm → Trọng âm (') rơi NGAY TRƯỚC [ent]! Đuôi [ent] không nhấn luôn đọc gọn /ənt/."
            accent={accent}
            left={{
              kicker: 'Trước [ent] có 1 phụ âm [d] → Cách [ent] 1 âm ([con])',
              word: 'confident',
              ipa: '/ˈkɒn.fɪ.dənt/',
              formula: "Cách [ent] 1 âm [fi] → nhấn [con] · [o]→/ɒ/ · [ent]→/ənt/",
              reason:
                'Trước [ent] chỉ có 1 phụ âm [d] nên trọng âm nhảy cách qua [fi], rơi vào [con]. [o] không thuộc luật /əʊ/ → /ɒ/, [fi] không nhấn → /fɪ/, [dent] → /dənt/.',
              steps: ['/ˈkɒn/', '/ˈkɒn.fɪ/', '/ˈkɒn.fɪ.dənt/'],
              vietGuide: 'cón-fì-đần-t',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trước [ent] có 1 phụ âm [g] → Cách [ent] 1 âm ([te]) · [g]+e→/dʒ/',
              word: 'intelligent',
              ipa: '/ɪnˈte.lɪ.dʒənt/',
              formula: "Cách [ent] 1 âm [li] → nhấn [te] · [e]→/e/ · [g]+e→/dʒ/",
              reason:
                'Trước [ent] có 1 phụ âm [g] nên trọng âm nhảy cách qua [li], rơi vào [te] (/ˈte/). Đặc biệt, chữ [g] đứng trước [e] bật thành /dʒ/ nên [gent] đọc /dʒənt/!',
              steps: ['/ˈte/', '/ˈte.lɪ.dʒənt/', '/ɪnˈte.lɪ.dʒənt/'],
              vietGuide: 'ìn-té-lì-giần-t',
              tone: 'emerald',
            }}
          />

          <BranchExplorer274
            kicker="Trang 294 · Sơ đồ 3 nhánh đọc Phụ âm [g]"
            heading="Ghi nhớ nhanh [g] + [e, i, y] → /dʒ/, còn lại → /ɡ/ và đúng 3 ngoại lệ quen thuộc"
            branches={B85_CONSONANT_G_BRANCHES}
            accent={accent}
          />

          <MindmapPanel274
            centerWord="CONFIDENT"
            branches={B85_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  4 Từ ngoại lệ họ [-ponent] (Trang 294)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Trước [ent] chỉ có 1 PA [n] nhưng 4 từ họ <strong>[-ponent]</strong> lại nhấn ngay
                  trước [ent] tại <strong>[po] → /ˈpəʊ.nənt/</strong>:
                </p>
                <div className="mt-3 space-y-2">
                  {B85_EXCEPTIONS.map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="flex w-full items-center justify-between rounded-xl border border-amber-200 bg-amber-50/60 p-2.5 text-left hover:border-amber-400"
                    >
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-sm font-extrabold text-slate-900">
                            {ex.word}
                          </span>
                          <span className="font-ipa text-xs font-bold text-red-700">{ex.ipa}</span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-600">
                          {ex.meaning} · {ex.note}
                        </div>
                      </div>
                      <Volume2 className="h-4 w-4 shrink-0 text-amber-700" />
                    </button>
                  ))}
                </div>
              </div>
            }
          />

          {/* Interactive 8-word Rapid Quiz spanning Bài 78 → Bài 85 */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Kiểm tra phản xạ 30 giây · Tổng ôn Bài 78 → Bài 85 (Trang 274 – 294)
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  8 câu hỏi tổng hợp trọn bộ [oa], [ia/io/iu], đuôi [or, y, le, ent] và các ca ngoại
                  lệ kinh điển — bấm chọn để nghe và chấm điểm ngay:
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {rapidScore}/{P274_294_RAPID_QUIZ.length}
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
              {P274_294_RAPID_QUIZ.map((q) => {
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
                          aria-label={`Nghe từ ${q.word}`}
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
                              speakEnglish(q.word, { accent });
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

          {/* Grand Summary Card Trang 274 - 294 */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="font-mono text-xs font-bold text-emerald-300">
              TỔNG KẾT TRANG 274 – 294 · BỨT TỐC PHẦN VI NGUYÊN ÂM [o] (TH BÀI 78 → BÀI 85)
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              4 công thức vàng xuyên suốt 272 từ thực hành & ngoại lệ từ Trang 274 đến 294!
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-blue-300">1. Cụm [oa] & Bộ tứ [ia, ie, io, iu]</div>
                <div className="mt-1 text-slate-200">
                  [oa] liền âm → nhấn ngay /əʊ/ (trừ tách [o.a]: coalition, Croatian). Trước
                  [ia, io, iu]: 1 PA → /əʊ/ (Cambodia, emotion, podium); 2 PA → /ɒ/ (Colombia,
                  adoption, osmium). Riêng [iu] LUÔN /i.ə/!
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-amber-300">2. Bộ 3 đuôi đếm PA: [or], [le], [ent]</div>
                <div className="mt-1 text-slate-200">
                  Cùng 1 quy tắc siêu gọn: Trước đuôi có 1 PA (hoặc NA) → CÁCH 1 âm (monitor,
                  possible, confident); có 2 PA → NGAY TRƯỚC đuôi (professor, apostle, dismantle).
                  Trừ [ator], [able], chancellor & họ [-ponent]!
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-emerald-300">3. Từ 3 âm tiết đuôi [y] (Bài 83)</div>
                <div className="mt-1 text-slate-200">
                  Nhấn ngay âm đầu tiên (bankruptcy, novelty, honesty [h] câm). Đuôi [cy] đọc /si/
                  thêm dấu huyền; nhớ tách riêng đuôi [fy, py] đọc /aɪ/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-rose-300">4. Bộ 3 sơ đồ phụ âm [c], [s], [g]</div>
                <div className="mt-1 text-slate-200">
                  [c]+e,i,y→/s/ · [s] giữa 2 NA→/z/ (visible) còn [ss]→/s/ (possible) · [g]+e,i,y→/dʒ/
                  (intelligent) trừ 3 ngoại lệ get, begin, forget.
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_274_294[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/8)
        </span>

        {chapterIdx < CHAPTERS_274_294.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_274_294[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_274_294[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => (onOpenPages295To320 ? onOpenPages295To320() : onNavigate('curriculum', 'l-p6-2'))}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages295To320 ? 'Sang tiếp Trang 295 – 320 (TH Bài 85 – Bài 94)' : 'Luyện tiếp trong Lộ trình 13 Phần'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
