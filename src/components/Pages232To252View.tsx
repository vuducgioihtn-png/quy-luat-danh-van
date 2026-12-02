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
  B65_MINDMAP,
  B65_PRACTICE_WORDS,
  B66_MINDMAP,
  B66_PRACTICE_WORDS,
  B67_CONSONANT_S_BRANCHES,
  B67_MINDMAP,
  B67_PRACTICE_WORDS,
  B68_EXCEPTIONS,
  B68_MINDMAP,
  B68_PRACTICE_WORDS,
  B69_MINDMAP,
  B69_PRACTICE_WORDS,
  B70_CONSONANT_X_BRANCHES,
  B70_EXCEPTIONS,
  B70_MINDMAP,
  B70_PRACTICE_WORDS,
  B71_MINDMAP,
  B71_PRACTICE_WORDS,
  ClusterAiWord232,
  ConsonantBranch232,
  ExWord232,
  MindmapBranch232,
  OusWord232,
  P232_252_RAPID_QUIZ,
  SimpleWord232,
} from '../data/pages232To252Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages232To252ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages253To273?: () => void;
}

type Chapter232Id =
  | 'p232_234'
  | 'p235_238'
  | 'p239_241'
  | 'p242_244'
  | 'p245_247'
  | 'p248_250'
  | 'p251_252';

const CHAPTERS_232_252: {
  id: Chapter232Id;
  pages: string;
  shortTitle: string;
  title: string;
  goal: string;
}[] = [
  {
    id: 'p232_234',
    pages: 'Trang 232–234',
    shortTitle: 'Bài 65: exercise – standardize',
    title: 'Bài học 65: Đuôi [ise, ize, yse] → /aɪz/ (dấu huyền) & Trọng âm cách 1 âm',
    goal: 'Đặt trọng âm cách [ise, ize, yse] 1 âm, đọc đuôi /aɪz/ thêm dấu huyền (exercise, standardize) và luyện 40 từ.',
  },
  {
    id: 'p235_238',
    pages: 'Trang 235–238',
    shortTitle: 'Bài 66: continuous – ridiculous',
    title: 'Bài học 66: Đuôi [ous] (1 PA/NA vs 2 PA) → /əs/ & 69 từ thực hành',
    goal: 'Phân biệt nhanh 1 PA/NA trước [ous] (continuous, ridiculous) vs 2 PA (horrendous, tremendous) và ôn 24 từ [ing].',
  },
  {
    id: 'p239_241',
    pages: 'Trang 239–241',
    shortTitle: 'Bài 67: inessential – inquisition',
    title: "Bài học 67: Trọng âm chính (') & phụ (,) + Sơ đồ 4 âm [s] & [qu]→/kw/",
    goal: 'Luyện đọc từ trọng âm chính ra sau trước, phân biệt [ss]→/s/ vs [s]→/z/ và làm chủ 18 từ siêu dài có trọng âm phụ.',
  },
  {
    id: 'p242_244',
    pages: 'Trang 242–244',
    shortTitle: 'Bài 68: resign – designing',
    title: 'Bài học 68: Tiền tố [de, re], Cụm [ign] → /aɪn/ ([g] câm) & Ngoại lệ',
    goal: 'Ghi nhớ [ign] ở âm nhấn đọc /aɪn/ ([g] câm: align, design, resign), tránh bẫy signal/signature và luyện 40 từ.',
  },
  {
    id: 'p245_247',
    pages: 'Trang 245–247',
    shortTitle: 'Bài 69: enlighten – endeavour',
    title: 'Bài học 69: Tiền tố [en] (3 âm tiết), Cụm [igh] → /aɪ/ ([gh] câm)',
    goal: 'Nhấn âm 2 sau [en], đọc gọn [igh]→/aɪ/ ([gh] câm), phân biệt [ea]→/e/ (endeavour) và thực hành 40 từ [igh].',
  },
  {
    id: 'p248_250',
    pages: 'Trang 248–250',
    shortTitle: 'Bài 70: excite – existing',
    title: 'Bài học 70: Tiền tố [ex] & Sơ đồ 3 cách đọc Phụ âm [x] (/ɡˈz/, /kˈs/, /ks/)',
    goal: 'Làm chủ sơ đồ [x] (exist/exempt → /ɡˈz/ vs excite/extend → /kˈs/), nhớ 3 ngoại lệ exit/expert/extra và luyện 28 từ.',
  },
  {
    id: 'p251_252',
    pages: 'Trang 251–252',
    shortTitle: 'Bài 71: [i, y] + [br, dr, cr, pr]',
    title: 'Bài học 71: Quy luật [i, y] + [br, dr, cr, pr] → /aɪ/ (Dấu sắc vs Dấu huyền)',
    goal: 'Phân biệt library (dấu sắc) vs librarian (dấu huyền) qua 20 từ [ibr, ydr, icr, ypr] và bài kiểm tra nhanh Bài 65–71.',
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

function ContrastPairBox232({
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

function MindmapPanel232({
  centerWord,
  branches,
  rightSlot,
}: {
  centerWord: string;
  branches: MindmapBranch232[];
  rightSlot?: React.ReactNode;
}) {
  const badgeColor = (tone: MindmapBranch232['tone']) => {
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
            <div className="flex shrink-0 items-center justify-center rounded-xl border-2 border-slate-900 bg-slate-900 px-5 py-4 text-center font-display text-lg font-extrabold tracking-wide text-white sm:w-44">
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

function BranchExplorer232({
  kicker,
  heading,
  branches,
  accent,
}: {
  kicker: string;
  heading: string;
  branches: ConsonantBranch232[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === selectedId) ?? branches[0];

  const toneActive = (tone: ConsonantBranch232['tone']) => {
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

      <div
        className={`mt-4 grid grid-cols-1 gap-3 ${
          branches.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'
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
          <span className="text-[11px] text-slate-500">Bấm từng từ để nghe chuẩn Anh–Mỹ</span>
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

// Generic Word Grid for Bài 65, 67, 68, 69
function SimpleWordGrid232({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
}: {
  title: string;
  subtitle: string;
  words: SimpleWord232[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels: { id: 0 | 1 | 2; label: string }[];
}) {
  const [tableFilter, setTableFilter] = useState<0 | 1 | 2>(1);
  const [hideIpa, setHideIpa] = useState(false);

  const visible = tableFilter === 0 ? words : words.filter((w) => w.table === tableFilter);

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
        {visible.map((item) => (
          <div
            key={item.word}
            className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
              item.highlight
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

            {(item.tag || item.note) && (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-slate-100 pt-1.5 text-[11px]">
                {item.tag && <span className="font-semibold text-blue-700">{item.tag}</span>}
                {item.note && <span className="text-slate-600">{item.note}</span>}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// Practice Grid for Bài 66 ([ous] 1 PA/NA vs 2 PA + Bảng ③ [ing] /ɪ/ vs /aɪ/)
function OusPracticeGrid232({
  words,
  accent,
  onDecodeWord,
}: {
  words: OusWord232[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [filter, setFilter] = useState<0 | 1 | 2 | 3 | 4>(1);
  const [hideIpa, setHideIpa] = useState(false);

  const visible =
    filter === 0
      ? words
      : filter === 4
      ? words.filter((w) => w.pattern === '2_pa')
      : words.filter((w) => w.table === filter);

  const patternMeta = (p: OusWord232['pattern']) => {
    if (p === '2_pa') return { label: '2 PA → ngay trước [ous]', color: 'text-amber-800' };
    if (p === '1_pa_or_v') return { label: '1 PA/NA → cách [ous] 1 âm', color: 'text-blue-700' };
    if (p === 'ing_ai') return { label: '1 PA+[ing] → /aɪ/', color: 'text-emerald-700' };
    return { label: '2 PA+[ing] → /ɪ/', color: 'text-slate-600' };
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
            Thực hành Trang 237 – 238 · 45 từ đuôi [ous] & 24 từ ôn [ing] (/ɪ/ vs /aɪ/)
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Bấm nút <strong>&ldquo;5 từ 2 PA trước [ous]&rdquo;</strong> để soi nhanh các từ nhấn sát
            trước [ous] (<em>horrendous, ambidextrous, momentous, stupendous, tremendous</em>) so với
            40 từ nhấn cách 1 âm!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {(
              [
                { id: 1, label: 'Bảng ① (24 từ)' },
                { id: 2, label: 'Bảng ② (21 từ)' },
                { id: 3, label: 'Bảng ③ ([ing] · 24 từ)' },
                { id: 4, label: '5 từ 2 PA trước [ous]' },
                { id: 0, label: 'Tất cả (69 từ)' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  filter === t.id
                    ? t.id === 4
                      ? 'bg-amber-700 text-white'
                      : 'bg-slate-900 text-white'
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
            {hideIpa ? 'Hiện phiên âm' : 'Che phiên âm'}
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => {
          const meta = patternMeta(item.pattern);
          return (
            <div
              key={item.word}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                item.pattern === '2_pa'
                  ? 'border-amber-200 bg-amber-50/40 hover:border-amber-400'
                  : item.pattern === 'ing_ai'
                  ? 'border-emerald-200 bg-emerald-50/35 hover:border-emerald-400'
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

              <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-slate-100 pt-1.5 text-[11px]">
                <span className={`font-semibold ${meta.color}`}>{meta.label}</span>
                {item.note && <span className="text-slate-500">{item.note}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Interactive [ex] /ɡˈz/ vs /kˈs/ Reflex Grid (Bài 70 · Trang 250)
function ExReflexGrid232({
  words,
  accent,
  onDecodeWord,
}: {
  words: ExWord232[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [quizMode, setQuizMode] = useState(false);
  const [filter, setFilter] = useState<'all' | 'gz' | 'ks'>('all');
  const [picks, setPicks] = useState<Record<string, 'gz' | 'ks'>>({});

  const visible = filter === 'all' ? words : words.filter((w) => w.xSound === filter);
  const answeredCount = Object.keys(picks).length;
  const correctCount = Object.entries(picks).filter(([w, p]) => {
    const item = words.find((x) => x.word === w);
    return item && item.xSound === p;
  }).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
            Thực hành Trang 250 · 28 từ tiền tố [ex] phản xạ /ɡˈz/ vs /kˈs/
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Nhìn ngay chữ đứng sau <strong>[x]</strong>: nếu là <strong>nguyên âm</strong> (exist,
            exempt, exempting) → đọc rung <strong>/ɡˈz/</strong>; nếu là <strong>phụ âm</strong> →
            đọc bật <strong>/kˈs/</strong>!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {(
              [
                { id: 'all', label: 'Tất cả (28 từ)' },
                { id: 'gz', label: 'Nhóm /ɡˈz/ (3 từ)' },
                { id: 'ks', label: 'Nhóm /kˈs/ (25 từ)' },
              ] as const
            ).map((t) => (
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
          </div>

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
            {quizMode ? 'Đang tự đoán /ɡˈz/ vs /kˈs/' : 'Tự đoán /ɡˈz/ vs /kˈs/'}
          </button>
        </div>
      </div>

      {quizMode && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/60 px-3.5 py-2.5 text-xs">
          <span className="font-medium text-blue-900">
            Soi chữ đứng sau [x]: nguyên âm → <strong>/ɡˈz/</strong> · phụ âm →{' '}
            <strong>/kˈs/</strong>!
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
          const isRight = picked === item.xSound;
          return (
            <div
              key={item.word}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                quizMode && answered
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-rose-300 bg-rose-50/40'
                  : item.xSound === 'gz' && !quizMode
                  ? 'border-rose-200 bg-rose-50/35 hover:border-rose-400'
                  : 'border-slate-200 bg-slate-50/40 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-base font-extrabold text-slate-900">
                    {item.word}
                  </div>
                  {!quizMode || answered ? (
                    <div className="mt-0.5 font-ipa text-xs font-bold text-red-700">{item.ipa}</div>
                  ) : (
                    <div className="mt-0.5 text-[11px] text-slate-400">Chọn /ɡˈz/ hay /kˈs/</div>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.word, { accent })}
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

              {quizMode ? (
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'gz', label: '/ɡˈz/' },
                      { id: 'ks', label: '/kˈs/' },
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
                        answered && item.xSound === opt.id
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
              ) : (
                <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-slate-100 pt-1.5 text-[11px]">
                  <span
                    className={`font-ipa font-bold ${
                      item.xSound === 'gz' ? 'text-rose-700' : 'text-blue-700'
                    }`}
                  >
                    {item.xSound === 'gz' ? '[x] → /ɡˈz/' : '[x] → /kˈs/'}
                  </span>
                  <span className="text-slate-600">{item.vowelRule}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// Practice Grid for Bài 71 ([i, y] + [br, dr, cr, pr] → /aɪ/ · Dấu sắc vs Dấu huyền)
function ClusterAiGrid232({
  words,
  accent,
  onDecodeWord,
}: {
  words: ClusterAiWord232[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [toneFilter, setToneFilter] = useState<'all' | 'sac' | 'huyen' | 'ngang'>('all');
  const [hideIpa, setHideIpa] = useState(false);

  const visible = toneFilter === 'all' ? words : words.filter((w) => w.toneMark === toneFilter);

  const toneBadge = (t: ClusterAiWord232['toneMark']) => {
    if (t === 'sac') return { text: 'Nhấn (\') → Dấu sắc', cls: 'text-blue-700' };
    if (t === 'huyen') return { text: 'Không nhấn → Dấu huyền', cls: 'text-amber-800' };
    return { text: 'Trọng âm phụ (,) → Dấu ngang', cls: 'text-purple-700' };
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <h3 className="font-display text-base font-extrabold text-slate-900 sm:text-lg">
            Thực hành Trang 252 · 20 từ [i, y] + [br, dr, cr, pr] → /aɪ/
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Lọc riêng 4 từ <strong>Dấu huyền</strong> (<em>vibrate, fibrosis, librarian, vibrator</em>)
            để cảm nhận rõ sự khác biệt giai điệu so với 15 từ <strong>Dấu sắc</strong> (
            <em>library, vibrant, fibre, hydro, micro, cyprus</em>)!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {(
              [
                { id: 'all', label: 'Tất cả (20 từ)' },
                { id: 'sac', label: 'Dấu sắc (15 từ)' },
                { id: 'huyen', label: 'Dấu huyền (4 từ)' },
                { id: 'ngang', label: 'Phụ ngang (1 từ)' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setToneFilter(t.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  toneFilter === t.id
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
            {hideIpa ? 'Hiện phiên âm' : 'Che phiên âm'}
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => {
          const tb = toneBadge(item.toneMark);
          return (
            <div
              key={item.word}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                item.toneMark === 'huyen'
                  ? 'border-amber-200 bg-amber-50/40 hover:border-amber-400'
                  : item.toneMark === 'ngang'
                  ? 'border-purple-200 bg-purple-50/40 hover:border-purple-400'
                  : 'border-slate-200 bg-slate-50/40 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-base font-extrabold text-slate-900">
                      {item.word}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-slate-500">
                      [{item.cluster}]
                    </span>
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

              <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-slate-100 pt-1.5 text-[11px]">
                <span className={`font-semibold ${tb.cls}`}>{tb.text}</span>
                {item.note && <span className="text-slate-500">{item.note}</span>}
              </div>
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

export default function Pages232To252View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages253To273,
}: Pages232To252ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter232Id>('p232_234');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_232_252.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_232_252[chapterIdx];
  const isCompleted = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter232Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const rapidScore = P232_252_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;

  return (
    <div className="space-y-6">
      {/* Chapter Stepper Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div>
            <div className="text-xs font-bold text-blue-700">
              PHẦN V (tiếp) · Nguyên âm [i] · 7 chặng trực quan (Trang 232 – 252)
            </div>
            <p className="mt-0.5 text-xs text-slate-600">
              Hoàn thành{' '}
              <strong className="font-mono text-emerald-700 tabular-nums">
                {completedChapters.length}/{CHAPTERS_232_252.length}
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
          {CHAPTERS_232_252.map((ch, idx) => {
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
      {/* CHẶNG 1 · TRANG 232 – 234 · BÀI 65: exercise – standardize        */}
      {/* ================================================================= */}
      {activeChapter === 'p232_234' && (
        <div className="space-y-6">
          <ContrastPairBox232
            pages="Trang 232 – 233 · Bài học 65"
            stressSummary="Từ có đuôi [ise], [ize] hoặc [yse] ở cuối → trọng âm (') LUÔN cách chúng 1 âm tiết! Chính bản thân đuôi [ise, ize, yse] có công thức [i] + 1 PA + [e] nên đọc là /aɪz/, và vì KHÔNG nhấn trọng âm nên đọc thêm DẤU HUYỀN!"
            accent={accent}
            left={{
              kicker: 'Cách [ise] 1 âm → [e] (/e/) · [ise] → /aɪz/',
              word: 'exercise',
              ipa: '/ˈek.sə.saɪz/',
              formula: 'Nhấn [ek] (/e/) · [er] nhẹ→/ə/ · [ise]→/aɪz/ (huyền)',
              reason:
                'Lùi cách [ise] 1 âm là [e] đầu tiên → không ở luật /iː/ nên đọc /e/. [x] sau trọng âm đọc /ks/, [er] không nhấn đọc /ə/, đuôi [ise] đọc /saɪz/ thêm dấu huyền.',
              steps: ['/ˈek/', '/ˈek.sə/', '/ˈek.sə.saɪz/'],
              vietGuide: 'éc-sờ-sài-z (hạ giọng nhẹ ở sài-z)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Cách [ize] 1 âm → [stan] (/æ/) · [ize] → /aɪz/',
              word: 'standardize',
              ipa: '/ˈstæn.də.daɪz/',
              formula: 'Nhấn [stan] (/æ/) · [ar] nhẹ→/ə/ · [ize]→/aɪz/ (huyền)',
              reason:
                'Lùi cách [ize] 1 âm là [stan] → [a] không thuộc luật /eɪ/ nên đọc /æ/. Âm giữa [dar] nhẹ giảm thành /də/, đuôi [ize] đọc /daɪz/ thêm dấu huyền.',
              steps: ['/ˈstæn/', '/ˈstæn.də/', '/ˈstæn.də.daɪz/'],
              vietGuide: 'stén-đờ-đài-z (nhấn mạnh âm 1)',
              tone: 'amber',
            }}
          />

          <MindmapPanel232 centerWord="EXERCISE" branches={B65_MINDMAP} />

          <SimpleWordGrid232
            title="Thực hành Trang 234 · 24 từ [ise/yse] (Bảng ①) & 16 từ ôn [or, ate, ic] (Bảng ②)"
            subtitle="Chú ý từ nổi bật paradise (/ˈpæ.rə.daɪs/) kết thúc bằng âm /s/ không rung (khác với 23 động từ đuôi /aɪz/), và Bảng ② giúp bạn ôn lại 3 đuôi siêu quan trọng [or], [ate], [ic]!"
            words={B65_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① ([ise/yse] · 24 từ)' },
              { id: 2, label: 'Bảng ② (Ôn [or, ate, ic] · 16 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 235 – 238 · BÀI 66: continuous – ridiculous       */}
      {/* ================================================================= */}
      {activeChapter === 'p235_238' && (
        <div className="space-y-6">
          <ContrastPairBox232
            pages="Trang 235 – 236 · Bài học 66"
            stressSummary="Từ có đuôi [ous] ở cuối → chia 2 trường hợp quen thuộc: Trước [ous] có 1 phụ âm HOẶC nguyên âm → trọng âm CÁCH [ous] 1 âm tiết; có 2 phụ âm → trọng âm NGAY TRƯỚC [ous]! Đuôi [ous] không nhấn LUÔN đọc /əs/."
            accent={accent}
            left={{
              kicker: 'Trước [ous] có nguyên âm [u] → Cách [ous] 1 âm',
              word: 'continuous',
              ipa: '/kənˈtɪ.nju.əs/',
              formula: 'Nhấn [ti] (/ɪ/) · [nuous] → /nju.əs/ · [con] → /kən/',
              reason:
                'Trước [ous] là nguyên âm [u] → trọng âm nhảy lùi cách [ous] 1 âm rơi vào [ti]. Vì [i] thuộc TH(3) nên đọc gọn /ɪ/. Đuôi [ous] giảm nhẹ thành /əs/.',
              steps: ['/ˈtɪ/', '/ˈtɪ.nju.əs/', '/kənˈtɪ.nju.əs/'],
              vietGuide: 'cần-tí-niù-ờs (nhấn gọn âm 2)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trước [ous] có 1 PA [l] → Cách [ous] 1 âm',
              word: 'ridiculous',
              ipa: '/rɪˈdɪ.kju.ləs/',
              formula: 'Nhấn [di] (/ɪ/) · [lous] → /ləs/ · [ri] → /rɪ/',
              reason:
                'Trước [ous] chỉ có 1 phụ âm [l] → trọng âm cách [ous] 1 âm rơi vào [di] (/ˈdɪ/). Tiền tố [ri] nhẹ thêm dấu huyền /rɪ/, đuôi [lous] đọc /ləs/.',
              steps: ['/ˈdɪ/', '/ˈdɪ.kju.ləs/', '/rɪˈdɪ.kju.ləs/'],
              vietGuide: 'rì-đí-kiù-lờs (nhấn gọn đí)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Cập nhật Bảng 3 trường hợp đọc [i] (Trang 235)',
              text: 'TH(1): [i] + 1 PA (trừ R) + [e, ing] → /aɪ/ · TH(2): [ign] nhấn trọng âm → /aɪ/ (sẽ học kỹ ở Bài 68!) · TH(3): Trường hợp còn lại → /ɪ/.',
            }}
          />

          <MindmapPanel232 centerWord="CONTINUOUS" branches={B66_MINDMAP} />

          <OusPracticeGrid232
            words={B66_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 239 – 241 · BÀI 67: inessential – inquisition     */}
      {/* ================================================================= */}
      {activeChapter === 'p239_241' && (
        <div className="space-y-6">
          <ContrastPairBox232
            pages="Trang 239 – 240 · Bài học 67"
            stressSummary="Với từ dài 4–5 âm tiết có [ia, ien, io, iu]: Trọng âm chính (') nằm ngay trước cụm đó, còn Trọng âm phụ (,) nằm cách trọng âm chính 1 âm về phía đầu từ! Bí quyết tập đọc Trang 240: LUÔN đọc từ trọng âm chính ra phía sau trước, rồi mới ghép nửa đầu!"
            accent={accent}
            left={{
              kicker: "Chính (') ở [sen] · Phụ (,) ở [i] · [ss] → /s/",
              word: 'inessential',
              ipa: '/ˌɪ.nɪˈsen.ʃəl/',
              formula: "Đọc /ˈsen.ʃəl/ trước → ghép phụ ngang /ˌɪ.nɪ/ → /ˌɪ.nɪˈsen.ʃəl/",
              reason:
                "Ngay trước [ia] là [sen] → trọng âm chính ('), cách 1 âm là [i] → trọng âm phụ (,) đọc ngang. Chữ [ss] thuộc TH(4) giữ nguyên /s/, đuôi [tial] đọc /ʃəl/.",
              steps: ['/ˈsen.ʃəl/', '/ˌɪ.nɪ/', '/ˌɪ.nɪˈsen.ʃəl/'],
              vietGuide: 'i (ngang) – nì (huyền) – sén (sắc) – shồl (huyền)',
              tone: 'blue',
            }}
            right={{
              kicker: "Chính (') ở [si] · Phụ (,) ở [in] · [s] → /z/",
              word: 'inquisition',
              ipa: '/ˌɪn.kwɪˈzɪ.ʃən/',
              formula: "Đọc /ˈzɪ.ʃən/ trước → ghép /ˌɪn.kwɪ/ · [qu]→/kw/ · [s]→/z/",
              reason:
                "Ngay trước [io] là [si] → trọng âm chính ('), cách 1 âm là [in] → trọng âm phụ (,). Vì [s] kẹp giữa 2 nguyên âm [i]–[i] nên đọc rung /z/, và [qu] đọc /kw/.",
              steps: ['/ˈzɪ.ʃən/', '/ˌɪn.kwɪ/', '/ˌɪn.kwɪˈzɪ.ʃən/'],
              vietGuide: 'in (ngang) – quì (huyền) – zí (sắc) – shần (huyền)',
              tone: 'emerald',
            }}
          />

          <BranchExplorer232
            kicker="Trang 240 · Sơ đồ 4 cách đọc Phụ âm [s] (kèm [qu] → /kw/)"
            heading="Soi vị trí chữ [s] để không nhầm /ʃ/, /ʒ/, /z/ và /s/ trong từ dài"
            branches={B67_CONSONANT_S_BRANCHES}
            accent={accent}
          />

          <MindmapPanel232 centerWord="INQUISITION" branches={B67_MINDMAP} />

          <SimpleWordGrid232
            title="Thực hành Trang 241 · 18 từ dài có Trọng âm phụ (,) & 16 từ [io]"
            subtitle="Mẹo luyện Bảng ① cực hiệu quả: đọc dứt khoát phần từ dấu (') về cuối trước, sau đó mới gắn phần dấu (,) đọc thanh NGANG ở đầu!"
            words={B67_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① (18 từ Trọng âm phụ)' },
              { id: 2, label: 'Bảng ② (16 từ [io])' },
              { id: 0, label: 'Tất cả (34 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 242 – 244 · BÀI 68: resign – designing ([ign])    */}
      {/* ================================================================= */}
      {activeChapter === 'p242_244' && (
        <div className="space-y-6">
          <ContrastPairBox232
            pages="Trang 242 – 243 · Bài học 68"
            stressSummary="Từ 2 âm tiết có [de, re] ở đầu (resign) HOẶC từ 3 âm tiết có [de, re] + nguyên âm + [ing] (designing) → trọng âm (') rơi ở âm tiết thứ 2! Khi [ign] nhận trọng âm: [i] đọc /aɪ/ và phụ âm [g] hoàn toàn CÂM ⇒ [ign] đọc /aɪn/!"
            accent={accent}
            left={{
              kicker: '[re] đầu (2 âm tiết) → nhấn [si] · [ign] → /aɪn/',
              word: 'resign',
              ipa: '/rɪˈzaɪn/',
              formula: 'Nhấn [sign] → [g] CÂM → /ˈzaɪn/ · [s] giữa 2 NA → /z/',
              reason:
                'Từ 2 âm tiết có tiền tố [re] → nhấn âm 2 [sign]. Chứa [ign] ở âm nhấn nên [i] đọc /aɪ/, [g] câm hoàn toàn. Chữ [s] giữa [e] và [i] đọc rung /z/, [re] nhẹ đọc /rɪ/.',
              steps: ['/ˈzaɪn/', '/rɪˈzaɪn/'],
              vietGuide: 'rì-zái-n (tuyệt đối không đọc chữ g!)',
              tone: 'blue',
            }}
            right={{
              kicker: '[de] + NA + [ing] (3 âm tiết) → nhấn [si]',
              word: 'designing',
              ipa: '/dɪˈzaɪ.nɪŋ/',
              formula: 'Nhấn [sign] → /ˈzaɪ/ · [de]→/dɪ/ · [ning]→/nɪŋ/',
              reason:
                'Từ 3 âm tiết dạng [de]+NA+[ing] → nhấn âm 2. Cụm [ign] đọc /aɪn/ ([g] câm), [s] giữa 2 nguyên âm đọc /z/, tiền tố [de] đọc nhẹ /dɪ/ và đuôi [ning] hạ dấu huyền.',
              steps: ['/ˈzaɪ.nɪŋ/', '/dɪˈzaɪ.nɪŋ/'],
              vietGuide: 'đì-zái-nình (mượt mà không vướng g)',
              tone: 'amber',
            }}
          />

          <MindmapPanel232
            centerWord="DESIGNING"
            branches={B68_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  Ngoại lệ Trang 242 ([g] KHÔNG câm!)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Khi thêm đuôi <em>-al, -ature</em> thành 2 từ cực quen dưới đây, chữ{' '}
                  <strong>[g] sống lại đọc rõ /ɡ/</strong> và [i] trở về <strong>/ɪ/</strong>:
                </p>
                <div className="mt-3 space-y-2.5">
                  {B68_EXCEPTIONS.map((ex) => (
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

          <SimpleWordGrid232
            title="Thực hành Trang 244 · 20 từ [ign] → /aɪn/ (Bảng ①) & 20 từ ôn [ing] → /ɪ/ (Bảng ②)"
            subtitle="So sánh trực tiếp gia đình [ign] câm [g] (align, assign, benign, consign, design, malign, resign, sign) với 20 động từ [i] + 2 PA + [ing] đọc gọn /ɪ/ ở Bảng ②!"
            words={B68_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { id: 1, label: 'Bảng ① ([ign] /aɪn/ · 20 từ)' },
              { id: 2, label: 'Bảng ② (Ôn [ing] /ɪ/ · 20 từ)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 245 – 247 · BÀI 69: enlighten – endeavour ([igh]) */}
      {/* ================================================================= */}
      {activeChapter === 'p245_247' && (
        <div className="space-y-6">
          <ContrastPairBox232
            pages="Trang 245 – 246 · Bài học 69"
            stressSummary="Từ 3 âm tiết có tiền tố [en] ở đầu → trọng âm (') LUÔN rơi ở âm tiết thứ hai! Tổ hợp [igh] luôn đọc /aɪ/ với [gh] là âm câm (silent sound); tiền tố [en] không nhấn đọc /ɪn/ (thêm dấu huyền), còn [our] không nhấn đọc /ə/."
            accent={accent}
            left={{
              kicker: '[en] đầu (3 âm) → nhấn [ligh] · [igh] → /aɪ/ ([gh] câm)',
              word: 'enlighten',
              ipa: '/ɪnˈlaɪ.tən/',
              formula: 'Nhấn [ligh] → /ˈlaɪ/ · [en] đầu → /ɪn/ · [ten] → /tən/',
              reason:
                'Từ 3 âm tiết bắt đầu bằng [en] → nhấn âm 2 [ligh]. Cụm [igh] đọc /aɪ/ ([gh] câm hoàn toàn). Tiền tố [en] không nhấn thêm dấu huyền đọc /ɪn/, đuôi [ten] giảm thành /tən/.',
              steps: ['/ˈlaɪ/', '/ˈlaɪ.tən/', '/ɪnˈlaɪ.tən/'],
              vietGuide: 'ìn-lái-tần (nhấn rõ lái)',
              tone: 'blue',
            }}
            right={{
              kicker: '[en] đầu (3 âm) → nhấn [dea] · [ea] → /e/',
              word: 'endeavour',
              ipa: '/ɪnˈde.və/',
              formula: 'Nhấn [dea] → /ˈde/ · [en] → /ɪn/ · [our] → /ə/',
              reason:
                'Từ 3 âm tiết có [en] ở đầu → nhấn âm 2 [dea]. Cụm [ea] nằm trong danh sách đọc ngắn /e/ (Bài 56). Tiền tố [en] đọc /ɪn/, đuôi [our] không nhấn đọc nhẹ /ə/.',
              steps: ['/ˈde/', '/ˈde.və/', '/ɪnˈde.və/'],
              vietGuide: 'ìn-đé-vờ (nhấn gọn đé)',
              tone: 'amber',
            }}
          />

          <MindmapPanel232 centerWord="ENLIGHTEN" branches={B69_MINDMAP} />

          <SimpleWordGrid232
            title="Thực hành Trang 247 · Trọn bộ 40 từ cụm [igh] → /aɪ/ ([gh] câm)"
            subtitle="Chú ý từ in cam nổi bật trong sách: insight (/ˈɪn.saɪt/ — nhấn âm 1 như các danh từ ghép midnight, highway, highlight!), cùng 2 phụ âm câm kinh điển wright ([w] câm) và knight ([k] câm)!"
            words={B69_PRACTICE_WORDS}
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
      {/* CHẶNG 6 · TRANG 248 – 250 · BÀI 70: excite – existing ([ex], [x]) */}
      {/* ================================================================= */}
      {activeChapter === 'p248_250' && (
        <div className="space-y-6">
          <ContrastPairBox232
            pages="Trang 248 – 249 · Bài học 70"
            stressSummary="Từ 2 âm tiết có [ex] ở đầu (excite) HOẶC từ 3 âm tiết có [ex] + nguyên âm + [ing] (existing) → trọng âm (') rơi ở âm tiết thứ 2! Đặc biệt: nhìn ngay chữ đứng sau [x] để quyết định [x] đọc rung /ɡˈz/ hay bật /kˈs/!"
            accent={accent}
            left={{
              kicker: 'Sau [x] là phụ âm [c] → [x] đọc /kˈs/ · [i] → /aɪ/',
              word: 'excite',
              ipa: '/ɪkˈsaɪt/',
              formula: 'Nhấn [ci] (/aɪ/) · [x] không giữa 2 NA → /kˈs/',
              reason:
                'Từ 2 âm tiết có [ex] → nhấn âm 2 [ci]. [i] + 1 PA [t] + [e] nên [i] đọc /aɪ/. Vì sau [x] là phụ âm [c] (không phải nguyên âm) nên [x] đọc /kˈs/.',
              steps: ['/ˈsaɪ/', '/ˈsaɪt/', '/ɪkˈsaɪt/'],
              vietGuide: 'ìk-sái-t (bật rõ /k/ rồi /s/)',
              tone: 'blue',
            }}
            right={{
              kicker: '[x] kẹp giữa 2 nguyên âm [e]–[i] → [x] đọc /ɡˈz/',
              word: 'existing',
              ipa: '/ɪɡˈzɪs.tɪŋ/',
              formula: 'Nhấn [i] thứ 2 (/ɪ/) · [x] giữa 2 NA trước (\') → /ɡˈz/',
              reason:
                'Từ 3 âm tiết dạng [ex]+NA+[ing] → nhấn âm 2. [i] không thuộc luật /aɪ/ nên đọc /ɪ/. Vì [x] đứng trước trọng âm và kẹp giữa 2 nguyên âm [e]–[i] nên đọc rung /ɡˈz/!',
              steps: ['/ˈzɪs/', '/ˈzɪs.tɪŋ/', '/ɪɡˈzɪs.tɪŋ/'],
              vietGuide: 'ìg-zís-tình (êm rung /ɡz/)',
              tone: 'emerald',
            }}
          />

          <BranchExplorer232
            kicker="Trang 249 · Sơ đồ 3 cách đọc Phụ âm [x]"
            heading="Bí quyết 3 giây giải mã mọi chữ [x] trong tiếng Anh (/ɡˈz/, /kˈs/, /ks/)"
            branches={B70_CONSONANT_X_BRANCHES}
            accent={accent}
          />

          <MindmapPanel232
            centerWord="EXCITE"
            branches={B70_MINDMAP}
            rightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  3 Từ ngoại lệ Trang 249 (Nhấn âm 1!)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  3 từ 2 âm tiết có [ex] ở đầu nhưng lại nhấn âm 1 — kéo theo [x] đứng sau trọng âm
                  nên đọc <strong>/ks/</strong>:
                </p>
                <div className="mt-3 space-y-2">
                  {B70_EXCEPTIONS.map((ex) => (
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

          <ExReflexGrid232
            words={B70_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 251 – 252 · BÀI 71: [i, y] + [br, dr, cr, pr]     */}
      {/* ================================================================= */}
      {activeChapter === 'p251_252' && (
        <div className="space-y-6">
          <ContrastPairBox232
            pages="Trang 251 – 252 · Bài học 71"
            stressSummary="Quy luật vàng mở rộng cho âm /aɪ/: Hễ thấy [i, y] đứng ngay trước 1 trong 4 cụm [br, dr, cr, pr] ⇒ [i, y] LUÔN đọc là /aɪ/ (bất kể có nhấn trọng âm hay không)! Chỉ khác thanh điệu tiếng Việt: CÓ nhấn → thêm DẤU SẮC; KHÔNG nhấn → thêm DẤU HUYỀN!"
            accent={accent}
            left={{
              kicker: '[ibr] CÓ nhấn trọng âm → /ˈlaɪ/ (Dấu sắc)',
              word: 'library',
              ipa: '/ˈlaɪ.brə.ri/',
              formula: '3 âm tiết có [y] cuối → nhấn [li] · [ibr] → /ˈlaɪ/ (sắc)',
              reason:
                'Từ 3 âm tiết tận cùng [y] nên trọng âm rơi âm đầu [li]. Vì có cụm [ibr], [i] đọc /aɪ/ và thêm DẤU SẮC thành "lái". Hai âm sau [bra.ry] hạ nhẹ /brə.ri/.',
              steps: ['/ˈlaɪ/', '/ˈlaɪ.brə.ri/'],
              vietGuide: 'lái-brờ-rì (lái cao rõ)',
              tone: 'blue',
            }}
            right={{
              kicker: '[ibr] KHÔNG nhấn trọng âm → /laɪ/ (Dấu huyền)',
              word: 'librarian',
              ipa: '/laɪˈbreə.ri.ən/',
              formula: 'Chứa [ia] → nhấn [ra] · [li] không nhấn → /laɪ/ (huyền)',
              reason:
                'Từ có [ia] nên trọng âm rơi ngay trước [ia] là [ra] (/ˈbreə/). Âm đầu [li] không nhấn nhưng vẫn có cụm [ibr] nên đọc /aɪ/ thêm DẤU HUYỀN thành "lài"!',
              steps: ['/ˈbreə/', '/laɪˈbreə.ri.ən/'],
              vietGuide: 'lài-bré-rì-ần (lài hạ nhẹ, đẩy mạnh bré)',
              tone: 'amber',
            }}
            bottomNote={{
              title: 'Thêm ví dụ chuẩn Trang 251 với cụm [ydr] — hydro /ˈhaɪ.drəʊ/',
              text: 'Từ "hydro" có trọng âm trước [o] cuối từ (nhấn [hy]), kết hợp cụm [ydr] nên [hy] đọc /ˈhaɪ/ thêm dấu sắc → "hái-đrầu". Tương tự với micro ([icr] → /ˈmaɪ.krəʊ/) và cyprus ([ypr] → /ˈsaɪ.prəs/)!',
            }}
          />

          <MindmapPanel232 centerWord="LIBRARY" branches={B71_MINDMAP} />

          <ClusterAiGrid232
            words={B71_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Interactive 8-word Rapid Quiz spanning Bài 65 → Bài 71 */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Kiểm tra phản xạ 30 giây · Tổng ôn Bài 65 → Bài 71 (Trang 232 – 252)
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  8 câu hỏi chọn lọc qua cả 7 quy luật vừa học — bấm chọn để nghe và chấm điểm ngay:
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {rapidScore}/{P232_252_RAPID_QUIZ.length}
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
              {P232_252_RAPID_QUIZ.map((q) => {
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

          {/* Grand Summary Card Trang 232 - 252 */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="font-mono text-xs font-bold text-emerald-300">
              TỔNG KẾT TRANG 232 – 252 · TRỌN BỘ 4 BÍ KÍP ĐỌC /aɪ/ & PHỤ ÂM [x], [s] (BÀI 65 → 71)
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              4 công thức nhận diện [i, y] → /aɪ/ siêu tốc & 2 sơ đồ phụ âm đỉnh cao!
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-blue-300">1. Đuôi [ise/ize/yse] & [ous]</div>
                <div className="mt-1 text-slate-200">
                  [ise, ize, yse]: nhấn cách 1 âm, đuôi đọc /aɪz/ (huyền). [ous]→/əs/: 1 PA/NA cách 1
                  âm (continuous), 2 PA ngay trước (horrendous).
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-amber-300">2. Cặp âm câm [ign] & [igh]</div>
                <div className="mt-1 text-slate-200">
                  [ign]→/aɪn/ ([g] câm: resign, design; trừ signal/signature). [igh]→/aɪ/ ([gh] câm:
                  enlighten, delight, insight).
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-emerald-300">3. Phụ âm [x] & [s]</div>
                <div className="mt-1 text-slate-200">
                  [x]: giữa 2 NA trước (&apos;)→/ɡˈz/ (exist, exempt), còn lại→/kˈs/ hoặc /ks/ (trừ
                  exit, expert, extra nhấn âm 1). [s] giữa 2 NA→/z/.
                </div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <div className="font-bold text-rose-300">4. [i, y] + [br, dr, cr, pr]</div>
                <div className="mt-1 text-slate-200">
                  Luôn đọc /aɪ/! Có trọng âm thêm DẤU SẮC (library, hydro); không nhấn thêm DẤU HUYỀN
                  (librarian, vibrate, fibrosis).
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_232_252[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/7)
        </span>

        {chapterIdx < CHAPTERS_232_252.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_232_252[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_232_252[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages253To273
                ? onOpenPages253To273()
                : onNavigate('curriculum', 'l-p5-2')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages253To273
              ? 'Sang tiếp Trang 253 – 273 (Bài 72 – 78)'
              : 'Luyện tiếp trong Lộ trình 13 Phần'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
