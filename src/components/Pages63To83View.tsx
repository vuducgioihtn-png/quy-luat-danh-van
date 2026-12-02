import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  P64_E_RULE1_I,
  P64_E_RULE2_SCHWA_OR_I,
  P65_E_RULE3_SHORT_E,
  P66_E_PRACTICE,
  P68_I_RULE1_SHORT_I,
  P69_I_RULE2_SCHWA_OR_I,
  P69_I_RULE3_AI,
  P71_I_PRACTICE,
  P73_O_RULE1_SCHWA,
  P74_O_RULE2_OU,
  P74_O_RULE3_SHORT_O,
  P75_O_PRACTICE,
  P77_U_RULE_GROUPS,
  P80_U_PRACTICE,
  P82_Y_RULE1_I,
  P82_Y_RULE2_AI,
  P83_Y_PRACTICE,
  PART2_MASTER_SUMMARY,
  UnstressedVowelExample,
  UnstressedVowelPracticeItem,
} from '../data/pages63To83Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages63To83ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages84To104: () => void;
}

type Chapter63Id = 'p63_66' | 'p67_71' | 'p72_75' | 'p76_80' | 'p81_83';

const CHAPTERS_63_83: {
  id: Chapter63Id;
  pages: string;
  vowelTag: string;
  shortTitle: string;
  fullTitle: string;
}[] = [
  {
    id: 'p63_66',
    pages: 'Trang 63 – 66',
    vowelTag: 'Bài 12 · [e]',
    shortTitle: 'Bài 12 · Âm [e] nhẹ',
    fullTitle: 'Bài học 12: 3 Quy luật đọc [e] KHÔNG nhấn trọng âm (/ɪ/, /ə/, /e/)',
  },
  {
    id: 'p67_71',
    pages: 'Trang 67 – 71',
    vowelTag: 'Bài 13 · [i]',
    shortTitle: 'Bài 13 · Âm [i] nhẹ',
    fullTitle: 'Bài học 13: 3 Quy luật đọc [i] KHÔNG nhấn trọng âm (/ɪ/, /ə/, /aɪ/)',
  },
  {
    id: 'p72_75',
    pages: 'Trang 72 – 75',
    vowelTag: 'Bài 14 · [o]',
    shortTitle: 'Bài 14 · Âm [o] nhẹ',
    fullTitle: 'Bài học 14: 3 Quy luật đọc [o] KHÔNG nhấn trọng âm (/ə/, /əʊ/, /ɒ/)',
  },
  {
    id: 'p76_80',
    pages: 'Trang 76 – 80',
    vowelTag: 'Bài 15 · [u]',
    shortTitle: 'Bài 15 · Âm [u] nhẹ',
    fullTitle: 'Bài học 15: 6 Quy luật đọc [u] KHÔNG nhấn trọng âm (/ə/, /uː/, /ʌ/, /jʊ/, /juː/, /ʊ/)',
  },
  {
    id: 'p81_83',
    pages: 'Trang 81 – 83',
    vowelTag: 'Bài 16 · [y]',
    shortTitle: 'Bài 16 · [y] & Tổng kết',
    fullTitle: 'Bài học 16: Quy luật đọc [y] KHÔNG nhấn & Bảng tổng hợp trọn Phần II',
  },
];

function ExampleCardGrid({
  examples,
  accent,
  onDecodeWord,
}: {
  examples: UnstressedVowelExample[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  return (
    <div
      className={`mt-4 grid grid-cols-1 gap-3 ${
        examples.length <= 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'
      }`}
    >
      {examples.map((ex) => (
        <div
          key={ex.word}
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-display text-lg font-extrabold text-slate-900">{ex.word}</div>
                <div className="font-ipa text-sm font-bold text-blue-700">{ex.ipa}</div>
                {ex.altIpa && (
                  <div className="font-ipa text-xs font-medium text-slate-500">
                    hoặc {ex.altIpa}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => speakEnglish(ex.word, { accent })}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-blue-300 hover:text-blue-700"
                  title={`Nghe từ ${ex.word}`}
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish(ex.word, { accent, slow: true })}
                  className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-1.5 py-1 text-[10px] font-bold text-slate-600 hover:text-blue-700"
                  title="Nghe chậm 0.6x"
                >
                  0.6x
                </button>
              </div>
            </div>

            <div className="mt-2.5 space-y-1 text-xs text-slate-600">
              <div>• {ex.stressedNote}</div>
              <div>
                • {ex.targetPart} →{' '}
                <strong className="font-ipa text-sky-700">{ex.ipaResult}</strong>
              </div>
            </div>

            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{ex.detail}</p>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
            <div>
              <span className="font-semibold text-emerald-700">{ex.vietGuide}</span>
              <span className="ml-1.5 text-[11px] text-slate-400">({ex.meaning})</span>
            </div>
            <button
              type="button"
              onClick={() => onDecodeWord(ex.word)}
              className="text-[11px] font-semibold text-blue-700 hover:underline"
            >
              Giải mã
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function InteractivePracticeBoard({
  title,
  subtitle,
  items,
  accent,
  initialAnswers,
}: {
  title: string;
  subtitle: string;
  items: UnstressedVowelPracticeItem[];
  accent: Accent;
  initialAnswers?: Record<string, string>;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers || {});
  const [showAllExplain, setShowAllExplain] = useState(false);

  const score = items.filter((it) => answers[it.word] === it.correctOption).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-bold text-red-700 uppercase">{title}</div>
          <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
            Đúng {score}/{items.length} từ
          </span>
          <button
            type="button"
            onClick={() => setShowAllExplain((v) => !v)}
            className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100"
          >
            {showAllExplain ? 'Ẩn giải thích' : 'Xem giải thích'}
          </button>
          <button
            type="button"
            onClick={() => {
              const filled: Record<string, string> = {};
              items.forEach((it) => {
                filled[it.word] = it.correctOption;
              });
              setAnswers(filled);
              setShowAllExplain(true);
            }}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Điền đáp án
          </button>
          <button
            type="button"
            onClick={() => {
              setAnswers(initialAnswers || {});
              setShowAllExplain(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Làm lại
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const chosen = answers[item.word];
          const isRight = chosen === item.correctOption;
          return (
            <div
              key={item.word}
              className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                chosen
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-red-200 bg-red-50/40'
                  : 'border-slate-200 bg-[#F8FAFC]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-display text-base font-extrabold text-slate-900">
                        {item.word}
                      </span>
                      {item.isBonus && (
                        <span className="font-mono text-[10px] font-bold text-amber-700">
                          ÔN TẬP
                        </span>
                      )}
                    </div>
                    <div className="font-ipa text-xs font-semibold text-blue-700">{item.ipa}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.word, { accent })}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                    title={`Nghe từ ${item.word}`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-2.5 space-y-1 text-[11px] text-slate-600">
                  <div className="flex justify-between">
                    <span>Trọng âm:</span>
                    <span className="font-semibold text-slate-900">
                      {item.stressedLabel}{' '}
                      <span className="font-ipa text-red-700">{item.stressedIpa}</span>
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Âm cần xác định:</span>
                    <span className="font-semibold text-sky-700">{item.targetLabel}</span>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.options.map((opt) => {
                    const selected = chosen === opt;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                    if (selected && opt === item.correctOption) {
                      cls = 'border-emerald-600 bg-emerald-600 text-white';
                    } else if (selected && opt !== item.correctOption) {
                      cls = 'border-red-500 bg-red-600 text-white';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [item.word]: opt }))}
                        className={`flex-1 min-w-[52px] rounded-lg border px-2 py-1.5 font-ipa text-xs font-bold transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 border-t border-slate-200/70 pt-2 text-[11px] text-slate-600">
                {showAllExplain || chosen ? (
                  <p className="leading-relaxed">{item.explain}</p>
                ) : (
                  <span>Nghĩa: {item.meaning}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Pages63To83View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages84To104,
}: Pages63To83ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter63Id>('p63_66');

  // Rule tabs per chapter
  const [eTab, setETab] = useState<'r1' | 'r2' | 'r3'>('r1');
  const [iTab, setITab] = useState<'r1' | 'r2' | 'r3'>('r1');
  const [oTab, setOTab] = useState<'r1' | 'r2' | 'r3'>('r1');
  const [uTab, setUTab] = useState<'u1' | 'u2' | 'u3' | 'u4' | 'u5' | 'u6'>('u1');
  const [yTab, setYTab] = useState<'r1' | 'r2'>('r1');

  const chapterIdx = CHAPTERS_63_83.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_63_83[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter63Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentUGroup =
    P77_U_RULE_GROUPS.find((g) => g.id === uTab) || P77_U_RULE_GROUPS[0];

  return (
    <div className="space-y-6">
      {/* 5-Stage Horizontal Stepper (Trang 63 -> Trang 83) */}
      <nav
        aria-label="Chọn chặng từ Trang 63 đến Trang 83"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5"
      >
        {CHAPTERS_63_83.map((ch, idx) => {
          const active = ch.id === activeChapter;
          const done = completedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => goChapter(ch.id)}
              className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-bold ${
                    active ? 'text-blue-300' : 'text-blue-700'
                  }`}
                >
                  {ch.pages}
                </span>
                {done ? (
                  <CheckCircle2
                    className={`h-4 w-4 ${active ? 'text-emerald-400' : 'text-emerald-600'}`}
                  />
                ) : (
                  <span className="font-mono text-[11px] font-semibold text-slate-400">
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
              Phần II · {currentChapter.vowelTag} · Chặng {chapterIdx + 1} / 5
            </span>
          </div>
          <h2 className="mt-0.5 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
            {currentChapter.fullTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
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
      {/* CHẶNG 1 · TRANG 63 – 66: BÀI 12 · [e] KHÔNG NHẤN TRỌNG ÂM          */}
      {/* ================================================================= */}
      {activeChapter === 'p63_66' && (
        <div className="space-y-6">
          {/* Quick Formula Card */}
          <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <div className="font-ipa text-lg font-extrabold text-sky-800">QL #1: [e] → /ɪ/</div>
              <div className="mt-0.5 text-xs font-bold text-slate-900">Khi [e] ở âm tiết ĐẦU tiên</div>
              <p className="mt-1 text-xs text-slate-600">
                Đọc thêm dấu huyền <strong>[i – huyền – ì]</strong> (vd: <em>event, beside, develop</em>).
              </p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4">
              <div className="font-ipa text-lg font-extrabold text-blue-800">QL #2: [e] → /ə/ · /ɪ/</div>
              <div className="mt-0.5 text-xs font-bold text-slate-900">Khi [e] ở GIỮA hoặc CUỐI</div>
              <p className="mt-1 text-xs text-slate-600">
                Thường đọc nhẹ thành <strong>/ə/ [ờ]</strong> hoặc <strong>/ɪ/ [ì]</strong> (vd: <em>camera, general, elephant</em>).
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
              <div className="font-ipa text-lg font-extrabold text-amber-800">QL #3: [e] → /e/</div>
              <div className="mt-0.5 text-xs font-bold text-slate-900">Gặp cụm [ec, ep, ex]</div>
              <p className="mt-1 text-xs text-slate-600">
                Giữ nguyên <strong>/e/</strong> nhưng hạ giọng dấu huyền <strong>[è]</strong> (vd: <em>concept, complex, architect</em>).
              </p>
            </div>
          </section>

          {/* Interactive Rule Switcher */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700 uppercase">
                  Trang 63 – 65 · Ví dụ chuẩn sách theo từng quy luật [e]
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Mẹo tổng kết Trang 65: <strong>[e] không nhấn → /ə/ hoặc /ɪ/</strong>; luôn thêm dấu huyền khi đọc!
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setETab('r1')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    eTab === 'r1'
                      ? 'bg-sky-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #1: Đầu từ (/ɪ/)
                </button>
                <button
                  type="button"
                  onClick={() => setETab('r2')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    eTab === 'r2'
                      ? 'bg-blue-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #2: Giữa/Cuối (/ə/, /ɪ/)
                </button>
                <button
                  type="button"
                  onClick={() => setETab('r3')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    eTab === 'r3'
                      ? 'bg-amber-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #3: Cụm [ec, ep, ex] (/e/)
                </button>
              </div>
            </div>

            <ExampleCardGrid
              examples={
                eTab === 'r1'
                  ? P64_E_RULE1_I
                  : eTab === 'r2'
                  ? P64_E_RULE2_SCHWA_OR_I
                  : P65_E_RULE3_SHORT_E
              }
              accent={accent}
              onDecodeWord={onDecodeWord}
            />
          </section>

          <InteractivePracticeBoard
            key="p66"
            title="Trang 66 · Thực hành Bài 12: Xác định phiên âm [e] không nhấn (9 từ)"
            subtitle="Chọn ký hiệu phiên âm đúng (/ɪ/, /ə/ hoặc /e/) cho chữ [e] không nhấn trọng âm ở mỗi từ:"
            items={P66_E_PRACTICE}
            accent={accent}
            initialAnswers={{ decide: '/ɪ/' }}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 67 – 71: BÀI 13 · [i] KHÔNG NHẤN TRỌNG ÂM          */}
      {/* ================================================================= */}
      {activeChapter === 'p67_71' && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <div className="font-ipa text-lg font-extrabold text-sky-800">QL #1: [i] → /ɪ/</div>
              <div className="mt-0.5 text-xs font-bold text-slate-900">
                Đầu từ · [ic, id, it, ip, ig] · [ive] · [ing]
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Đọc <strong>[i – huyền – ì]</strong>. Đuôi <code>[ive] → /ɪv/</code>, <code>[ing] → /ɪŋ/</code>.
              </p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4">
              <div className="font-ipa text-lg font-extrabold text-blue-800">QL #2: [i] → /ə/ · /ɪ/</div>
              <div className="mt-0.5 text-xs font-bold text-slate-900">Khi [i] không ở âm đầu tiên</div>
              <p className="mt-1 text-xs text-slate-600">
                Đều chấp nhận <strong>/ə/</strong> hoặc <strong>/ɪ/</strong> (vd: <em>confident, ministry, ability, original</em>).
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
              <div className="font-ipa text-lg font-extrabold text-emerald-800">QL #3: [i] → /aɪ/</div>
              <div className="mt-0.5 text-xs font-bold text-slate-900">
                [i + 1 PA + e] hoặc trước [br, cr, dr, pr]
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Thêm dấu huyền đọc <strong>[ai – huyền – ài]</strong> (vd: <em>idea, identify, identity, Liberian</em>).
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700 uppercase">
                  Trang 67 – 70 · Ví dụ chuẩn sách theo 3 quy luật [i]
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Tổng kết Trang 70: <code>/ɪ/</code> đọc <strong>[ì]</strong> · <code>/aɪ/</code> đọc <strong>[ài]</strong> khi không nhấn trọng âm.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setITab('r1')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    iTab === 'r1'
                      ? 'bg-sky-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #1: /ɪ/ (Đầu &amp; đuôi chuẩn)
                </button>
                <button
                  type="button"
                  onClick={() => setITab('r2')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    iTab === 'r2'
                      ? 'bg-blue-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #2: /ə/ hoặc /ɪ/
                </button>
                <button
                  type="button"
                  onClick={() => setITab('r3')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    iTab === 'r3'
                      ? 'bg-emerald-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #3: /aɪ/ (ài)
                </button>
              </div>
            </div>

            <ExampleCardGrid
              examples={
                iTab === 'r1'
                  ? P68_I_RULE1_SHORT_I
                  : iTab === 'r2'
                  ? P69_I_RULE2_SCHWA_OR_I
                  : P69_I_RULE3_AI
              }
              accent={accent}
              onDecodeWord={onDecodeWord}
            />
          </section>

          <InteractivePracticeBoard
            key="p71"
            title="Trang 71 · Thực hành Bài 13: Viết phiên âm [i] và [a] không nhấn (9 từ)"
            subtitle="Chọn tổ hợp phiên âm chuẩn cho các âm không nhấn trọng âm trong 9 từ Trang 71:"
            items={P71_I_PRACTICE}
            accent={accent}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 72 – 75: BÀI 14 · [o] KHÔNG NHẤN TRỌNG ÂM          */}
      {/* ================================================================= */}
      {activeChapter === 'p72_75' && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4">
              <div className="font-ipa text-lg font-extrabold text-sky-800">QL #1: [o] → /ə/</div>
              <div className="mt-0.5 text-xs font-bold text-slate-900">Quy tắc mặc định phổ biến nhất</div>
              <p className="mt-1 text-xs text-slate-600">
                Đọc <strong>[ơ – huyền – ờ]</strong> (vd: <em>icon, confirm, producer, abandon</em>).
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
              <div className="font-ipa text-lg font-extrabold text-emerald-800">QL #2: [o] → /əʊ/</div>
              <div className="mt-0.5 text-xs font-bold text-slate-900">
                Cuối từ · Đi với [l] · [o + 1 PA + e]
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Thêm dấu huyền <strong>[âu – huyền – ầu]</strong> (vd: <em>casino, buffalo, Apollo, episode</em>).
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
              <div className="font-ipa text-lg font-extrabold text-amber-800">QL #3: [o] → /ɒ/</div>
              <div className="mt-0.5 text-xs font-bold text-slate-900">Gặp cụm [oc, ol, op]</div>
              <p className="mt-1 text-xs text-slate-600">
                Thêm dấu huyền <strong>[o – huyền – ò]</strong> (vd: <em>October, alcohol, laptop, catalogue</em>).
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700 uppercase">
                  Trang 72 – 75 · Ví dụ chuẩn sách theo 3 quy luật [o]
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Mẹo tránh lỗi phổ biến: Không đọc <em>confirm</em> là "con-phơm" mà đọc nhẹ <strong>cờn-phơm</strong> (/kənˈfɜːm/)!
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setOTab('r1')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    oTab === 'r1'
                      ? 'bg-sky-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #1: /ə/ (Mặc định)
                </button>
                <button
                  type="button"
                  onClick={() => setOTab('r2')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    oTab === 'r2'
                      ? 'bg-emerald-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #2: /əʊ/ (Cuối · +l · o+PA+e)
                </button>
                <button
                  type="button"
                  onClick={() => setOTab('r3')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    oTab === 'r3'
                      ? 'bg-amber-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #3: /ɒ/ ([oc, ol, op])
                </button>
              </div>
            </div>

            <ExampleCardGrid
              examples={
                oTab === 'r1'
                  ? P73_O_RULE1_SCHWA
                  : oTab === 'r2'
                  ? P74_O_RULE2_OU
                  : P74_O_RULE3_SHORT_O
              }
              accent={accent}
              onDecodeWord={onDecodeWord}
            />
          </section>

          <InteractivePracticeBoard
            key="p75"
            title="Trang 75 · Thực hành Bài 14: Chọn phiên âm đúng của [o] không nhấn"
            subtitle="6 từ chuẩn bảng Trang 75 + 2 từ ôn nhanh QL #2 & #3 (lưu ý đặc biệt từ domestic!):"
            items={P75_O_PRACTICE}
            accent={accent}
            initialAnswers={{ second: '/ə/' }}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 76 – 80: BÀI 15 · [u] KHÔNG NHẤN (6 QUY LUẬT)      */}
      {/* ================================================================= */}
      {activeChapter === 'p76_80' && (
        <div className="space-y-6">
          {/* 6-Rule Interactive Selector Matrix */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="border-b border-slate-100 pb-4">
              <div className="text-xs font-bold text-red-700 uppercase">
                Trang 76 – 79 · Bản đồ 6 Quy luật đọc [u] KHÔNG nhấn trọng âm
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Chữ <strong>[u]</strong> có nhiều dạng nhất trong Phần II — bấm vào từng thẻ quy luật bên dưới để xem công thức nhận diện cực dễ nhớ:
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {P77_U_RULE_GROUPS.map((g) => {
                  const active = g.id === uTab;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setUTab(g.id)}
                      className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                        active
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`font-ipa text-base font-extrabold ${
                          active ? 'text-amber-300' : 'text-blue-700'
                        }`}
                      >
                        {g.ipaBadge}
                      </span>
                      <span className="mt-0.5 text-[11px] font-bold">{g.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {currentUGroup.title}
                </h3>
                <span className="font-mono text-xs font-bold text-sky-800">
                  ▽ {currentUGroup.vietToneTip}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-700">{currentUGroup.formula}</p>
            </div>

            <ExampleCardGrid
              examples={currentUGroup.examples}
              accent={accent}
              onDecodeWord={onDecodeWord}
            />

            {/* Quick Cheat Strip matching Trang 79 Tổng kết */}
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 text-xs text-slate-700">
              <div className="font-bold text-emerald-800 uppercase">
                Trang 79 · Mẹo nhớ nhanh 5 dòng Tổng kết [u]
              </div>
              <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  • Mặc định: <strong className="font-ipa text-sky-700">/ə/</strong> (<em>album, lotus</em>)
                </div>
                <div>
                  • Sau <strong>l, r, tr, ch, j</strong>: <strong className="font-ipa text-blue-700">/uː/</strong> (<em>prudential, absolute</em>)
                </div>
                <div>
                  • <strong>+2 PA</strong> hoặc tiền tố <strong>[un]</strong>: <strong className="font-ipa text-amber-700">/ʌ/</strong> (<em>unhappy, bankrupt</em>)
                </div>
                <div>
                  • <strong>u + 1 PA + e</strong>: <strong className="font-ipa text-emerald-700">/juː/</strong> (<em>attitude, produce</em>)
                </div>
                <div>
                  • Hậu tố <strong>[ful]</strong>: <strong className="font-ipa text-purple-700">/fʊl/</strong> (<em>beautiful, faithful</em>)
                </div>
                <div>
                  • Giữa từ <strong>+1 PA</strong>: <strong className="font-ipa text-red-700">/jʊ/</strong> (<em>ambulance, deputy</em>)
                </div>
              </div>
            </div>
          </section>

          <InteractivePracticeBoard
            key="p80"
            title="Trang 80 · Thực hành Bài 15: Chọn đúng phiên âm cho [u] không nhấn (9 từ)"
            subtitle="Áp dụng ngay 6 quy luật vừa học để giải chính xác toàn bộ bảng 9 từ Trang 80:"
            items={P80_U_PRACTICE}
            accent={accent}
            initialAnswers={{ deputy: '/jʊ/' }}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 81 – 83: BÀI 16 · [y] & BẢNG TỔNG HỢP PHẦN II     */}
      {/* ================================================================= */}
      {activeChapter === 'p81_83' && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-5">
              <div className="font-ipa text-xl font-extrabold text-sky-800">QL #1: [y] → /ɪ/</div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                Quy tắc mặc định cho hầu hết mọi từ có [y] không nhấn
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Thêm dấu huyền đọc <strong>[i – huyền – ì]</strong> (vd: <em>happy, bicycle, industry, activity</em>).
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
              <div className="font-ipa text-xl font-extrabold text-emerald-800">QL #2: [y] → /aɪ/</div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                Chỉ cần nhớ 2 dấu hiệu: Đuôi [fy] hoặc mẫu [y + 1 PA + e]
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Thêm dấu huyền đọc <strong>[ai – huyền – ài]</strong> (vd: <em>identify, classify, megabyte, analyse</em>).
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700 uppercase">
                  Trang 81 – 83 · Ví dụ chuẩn sách cho Bài 16 ([y] không nhấn)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Cực kỳ dễ nhớ — chỉ có đúng 2 lựa chọn: <strong>/ɪ/ [ì]</strong> hoặc <strong>/aɪ/ [ài]</strong>!
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setYTab('r1')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    yTab === 'r1'
                      ? 'bg-sky-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #1: [y] → /ɪ/ (ì)
                </button>
                <button
                  type="button"
                  onClick={() => setYTab('r2')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    yTab === 'r2'
                      ? 'bg-emerald-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #2: [fy] &amp; [y+PA+e] → /aɪ/ (ài)
                </button>
              </div>
            </div>

            <ExampleCardGrid
              examples={yTab === 'r1' ? P82_Y_RULE1_I : P82_Y_RULE2_AI}
              accent={accent}
              onDecodeWord={onDecodeWord}
            />
          </section>

          <InteractivePracticeBoard
            key="p83"
            title="Trang 83 · Thực hành Bài 16: Chọn /ɪ/ hay /aɪ/ cho chữ [y] không nhấn"
            subtitle="6 từ chuẩn bảng Trang 83 + 2 từ ôn mẫu [y + 1 phụ âm + e]:"
            items={P83_Y_PRACTICE}
            accent={accent}
            initialAnswers={{ agency: '/ɪ/' }}
          />

          {/* Master Visual Cheat Sheet for ALL 6 Vowels of Phần II */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Bản đồ 10 giây · Trọn bộ Phần II (Bài 11 → Bài 16)
                </div>
                <h3 className="mt-1 font-display text-lg font-extrabold">
                  6 Nguyên âm [a, e, i, o, u, y] KHÔNG nhấn trọng âm trong một bảng duy nhất
                </h3>
              </div>
              <span className="font-mono text-xs text-sky-300">
                ▽ Luôn thêm Dấu Huyền khi đọc!
              </span>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-400">
                    <th className="py-2 pr-3 font-semibold">Nguyên âm</th>
                    <th className="py-2 pr-3 font-semibold">Mặc định (Đa số)</th>
                    <th className="py-2 pr-3 font-semibold">Trường hợp nhận diện đặc biệt</th>
                    <th className="py-2 font-semibold">Từ neo dễ nhớ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {PART2_MASTER_SUMMARY.map((row) => (
                    <tr key={row.letter}>
                      <td className="py-2.5 pr-3 font-display text-sm font-extrabold text-amber-300">
                        {row.letter}{' '}
                        <span className="font-sans text-[11px] font-normal text-slate-400">
                          ({row.lesson})
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-ipa font-bold text-sky-300">
                        {row.defaultIpa}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-200">{row.specialCases}</td>
                      <td className="py-2.5 italic text-slate-400">{row.anchorWords}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* Bottom Prev / Next Chapter Bar */}
      <div className="flex items-center justify-between border-t border-slate-200 pt-5">
        <button
          type="button"
          disabled={chapterIdx <= 0}
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_63_83[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/5)
        </span>

        {chapterIdx < CHAPTERS_63_83.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_63_83[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Chặng tiếp ({CHAPTERS_63_83[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenPages84To104}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Học tiếp Trang 84 – 104 (Bài 17 – Bài 23)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
