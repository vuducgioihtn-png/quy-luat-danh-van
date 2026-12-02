import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Grid2x2,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  BOOK_THREE_GOALS_P21,
  DICT_LOOKUP_P22,
  DRILL_12_WORDS_P28_P32,
  FULL_TONE_BLEND_P40_41,
  ONE_VS_MULTI_P27,
  PRACTICE_P22_CARDS,
  PRACTICE_P38_WORDS,
  PRACTICE_SYLLABLE_P25,
  STRESS_READING_EXAMPLES_P34_37,
  STRESS_SHOWCASE_P26_27,
  SYLLABLE_CASES_P24,
  UNSTRESSED_BREAKDOWN_P30_31,
} from '../data/pages21To41Data';
import { Accent, speakEnglish } from '../utils/speech';
import SyllablePitchVisual from './SyllablePitchVisual';
import { AppTab } from './Navbar';

interface Pages21To41ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages42To62: () => void;
}

type Chapter21Id = 'p21_22' | 'p23_25' | 'p26_28' | 'p29_32' | 'p33_38' | 'p39_41';

const CHAPTERS_21_41: {
  id: Chapter21Id;
  pages: string;
  shortTitle: string;
  fullTitle: string;
}[] = [
  {
    id: 'p21_22',
    pages: 'Trang 21 – 22',
    shortTitle: 'Thực hành Bài 2 & IPA',
    fullTitle: 'Bảng IPA tổng quan & Thực hành nhận biết phiên âm (plan, make, future, success)',
  },
  {
    id: 'p23_25',
    pages: 'Trang 23 – 25',
    shortTitle: 'Bài 3 · Đếm Âm tiết',
    fullTitle: 'Bài học 3: Quy tắc đếm số lượng âm tiết qua nguyên âm phiên âm',
  },
  {
    id: 'p26_28',
    pages: 'Trang 26 – 28',
    shortTitle: "Bài 4 · Dấu Trọng âm (')",
    fullTitle: "Bài học 4: Nhận biết dấu hiệu Trọng âm (') & Luyện tập 12 từ Trang 28",
  },
  {
    id: 'p29_32',
    pages: 'Trang 29 – 32',
    shortTitle: 'Bài 5 · Âm không nhấn',
    fullTitle: 'Bài học 5: Tách Âm nhấn vs Âm KHÔNG nhấn & Thực hành 12 từ Trang 32',
  },
  {
    id: 'p33_38',
    pages: 'Trang 33 – 38',
    shortTitle: 'Bài 6 · Đọc Trọng âm',
    fullTitle: 'Bài học 6: Trọng âm Đầu/Giữa thêm Dấu Sắc ↑ vs Cuối từ Kéo Dài →',
  },
  {
    id: 'p39_41',
    pages: 'Trang 39 – 41',
    shortTitle: 'Bài 7 · Thêm Dấu Huyền',
    fullTitle: 'Bài học 7: Cách đọc Âm KHÔNG nhấn (thêm Dấu Huyền ↓) & Ghép hoàn chỉnh',
  },
];

export default function Pages21To41View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages42To62,
}: Pages21To41ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter21Id>('p21_22');

  // Chặng p21_22 state
  const [revealedDict, setRevealedDict] = useState<Record<string, boolean>>({});

  // Chặng p23_25 state
  const [activeSylCase, setActiveSylCase] = useState<'equal' | 'different' | 'special_y'>('different');
  const [sylPicks, setSylPicks] = useState<Record<string, number>>({});

  // Chặng p26_28 state (12-word stress drill)
  const [stressAnswers, setStressAnswers] = useState<Record<string, number>>({ thinking: 0 });
  const [showAllStress, setShowAllStress] = useState(false);

  // Chặng p29_32 state (12-word unstressed drill — multi-select)
  const [unstressedPicks, setUnstressedPicks] = useState<Record<string, number[]>>({
    thinking: [1],
  });
  const [checkedUnstressed, setCheckedUnstressed] = useState(false);

  // Chặng p33_38 state
  const [stressPosTab, setStressPosTab] = useState<'start_mid' | 'end'>('start_mid');
  const [hideP38Answers, setHideP38Answers] = useState(true);
  const [revealedP38, setRevealedP38] = useState<Record<string, boolean>>({ being: true });

  // Chặng p39_41 state
  const [blendWordIdx, setBlendWordIdx] = useState(1); // default to famous
  const [blendLayer, setBlendLayer] = useState<'stressed' | 'unstressed' | 'full'>('full');

  const chapterIdx = CHAPTERS_21_41.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_21_41[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const activeCaseObj =
    SYLLABLE_CASES_P24.find((c) => c.id === activeSylCase) || SYLLABLE_CASES_P24[0];
  const activeBlendWord = FULL_TONE_BLEND_P40_41[blendWordIdx];

  const goChapter = (id: Chapter21Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleUnstressedSyllable = (word: string, sylIdx: number) => {
    setCheckedUnstressed(false);
    setUnstressedPicks((prev) => {
      const curr = prev[word] || [];
      const next = curr.includes(sylIdx)
        ? curr.filter((i) => i !== sylIdx)
        : [...curr, sylIdx].sort((a, b) => a - b);
      return { ...prev, [word]: next };
    });
  };

  const isUnstressedWordCorrect = (word: string, expected: number[]) => {
    const picked = unstressedPicks[word] || [];
    if (picked.length !== expected.length) return false;
    return expected.every((v, idx) => picked[idx] === v);
  };

  const stressDrillScore = DRILL_12_WORDS_P28_P32.filter(
    (w) => stressAnswers[w.word] === w.stressedIndex
  ).length;

  const unstressedDrillScore = DRILL_12_WORDS_P28_P32.filter((w) =>
    isUnstressedWordCorrect(w.word, w.unstressedIndices)
  ).length;

  return (
    <div className="space-y-6">
      {/* 6-Stage Horizontal Stepper (Trang 21 -> Trang 41) */}
      <nav
        aria-label="Chọn chặng từ Trang 21 đến Trang 41"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
      >
        {CHAPTERS_21_41.map((ch, idx) => {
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
            <span>Phần I · Chặng {chapterIdx + 1} / 6</span>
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
      {/* CHẶNG 1 · TRANG 21 – 22: THỰC HÀNH BÀI 2 & BẢNG IPA                */}
      {/* ================================================================= */}
      {activeChapter === 'p21_22' && (
        <div className="space-y-6">
          {/* Page 21: 3 Goals + Shortcut to full 44 IPA Chart */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
              {BOOK_THREE_GOALS_P21.map((g) => (
                <div
                  key={g.num}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="font-mono text-xs font-bold text-red-700">MỤC TIÊU {g.num}</div>
                  <h3 className="mt-1 font-display text-sm font-bold text-slate-900">{g.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{g.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-blue-200 bg-blue-50/70 p-5 lg:col-span-4">
              <div>
                <div className="text-xs font-bold text-blue-800 uppercase">
                  Trang 21 · Bảng phiên âm IPA
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  Làm quen 44 ký hiệu âm thanh chuẩn quốc tế (12 đơn · 8 đôi · 24 phụ âm)
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('ipa')}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Grid2x2 className="h-4 w-4" />
                Mở Bảng 44 Âm IPA có loa phát âm
              </button>
            </div>
          </section>

          {/* Page 22 Part 1: 4 Worked Phonetic Recognition Cards */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="text-xs font-bold text-red-700 uppercase">
              Trang 22 · Thực hành 1: Nhận biết từ vựng và phiên âm Tiếng Anh
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PRACTICE_P22_CARDS.map((card) => (
                <div
                  key={card.word}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-display text-2xl font-extrabold text-slate-900">
                          {card.word}
                        </span>
                        <span className="ml-2 font-ipa text-base font-bold text-blue-700">
                          {card.ipa}
                        </span>
                        <div className="text-xs text-slate-500">{card.meaning}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(card.word, { accent })}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <ul className="mt-3 space-y-1.5 border-t border-slate-200 pt-3 text-xs text-slate-700">
                      {card.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-bold text-emerald-700">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(card.word)}
                    className="mt-3 text-left text-xs font-semibold text-blue-700 hover:underline"
                  >
                    Phân tích chi tiết "{card.word}" →
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Page 22 Part 2: Interactive Dictionary Self-Check */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="text-xs font-bold text-blue-700 uppercase">
              Trang 22 · Thực hành 2: Tra &amp; kiểm tra phiên âm 3 từ khóa
            </div>
            <p className="mt-1 text-sm font-medium text-slate-700">
              “How to <strong>plan</strong> for a <strong>success</strong>ful future — I really want
              to make it in <strong>life</strong>, but I don&apos;t know how!”
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {DICT_LOOKUP_P22.map((item) => {
                const shown = Boolean(revealedDict[item.word]);
                return (
                  <div
                    key={item.word}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl font-extrabold text-slate-900">
                        {item.word}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {shown ? (
                      <div className="mt-3 space-y-1">
                        <div className="font-ipa text-lg font-bold text-blue-700">{item.ipa}</div>
                        <div className="text-xs font-semibold text-red-700">Đọc: {item.viet}</div>
                        <div className="text-xs text-slate-600">{item.note}</div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedDict((prev) => ({ ...prev, [item.word]: true }))
                        }
                        className="mt-3 w-full rounded-lg border border-dashed border-blue-300 bg-white py-2.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                      >
                        Bấm để lật xem phiên âm chuẩn
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Mẹo tra từ điển Trang 22: Vào <strong>dictionary.cambridge.org</strong> → gõ từ cần
              tra → quan sát dòng phiên âm đặt giữa hai dấu gạch chéo /.../.
            </p>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 23 – 25: BÀI 3 SỐ LƯỢNG ÂM TIẾT                    */}
      {/* ================================================================= */}
      {activeChapter === 'p23_25' && (
        <div className="space-y-6">
          {/* Golden Rule Box (Trang 23) */}
          <section className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white sm:p-6">
            <div className="text-xs font-bold text-blue-300 uppercase">
              Trang 23 · Quy tắc vàng đếm số âm tiết
            </div>
            <p className="mt-2 font-display text-lg font-extrabold leading-snug sm:text-xl">
              “Nhìn vào <span className="text-amber-300 underline decoration-amber-400">PHIÊN ÂM</span> thấy có bao nhiêu nguyên âm thì từ đó có bấy nhiêu âm tiết!”
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                { word: 'pen', ipa: '/pen/', count: '1 nguyên âm → 1 âm tiết' },
                { word: 'pencil', ipa: '/ˈpen.səl/', count: '2 nguyên âm → 2 âm tiết' },
                { word: 'calendar', ipa: '/ˈkæ.lən.də/', count: '3 nguyên âm → 3 âm tiết' },
              ].map((ex) => (
                <button
                  key={ex.word}
                  type="button"
                  onClick={() => speakEnglish(ex.word, { accent })}
                  className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-left transition-colors hover:bg-white/15"
                >
                  <div>
                    <span className="font-display text-base font-bold text-white">{ex.word}</span>
                    <span className="ml-2 font-ipa text-xs text-blue-200">{ex.ipa}</span>
                    <div className="mt-0.5 text-[11px] text-emerald-300">{ex.count}</div>
                  </div>
                  <Volume2 className="h-4 w-4 text-slate-300" />
                </button>
              ))}
            </div>
          </section>

          {/* Page 24: 3 Classic Cases Interactive Switcher */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  So sánh 3 Trường hợp đếm âm tiết (Trang 24)
                </h3>
                <p className="text-xs text-slate-500">
                  Đặc biệt chú ý Trường hợp 2: mặt chữ và phiên âm lệch nhau rất nhiều!
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SYLLABLE_CASES_P24.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveSylCase(c.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeSylCase === c.id
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm font-semibold text-slate-700">{activeCaseObj.subtitle}</p>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {activeCaseObj.rows.map((row) => (
                <div
                  key={row.word}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-display text-2xl font-extrabold text-slate-900">
                          {row.word}
                        </div>
                        <div className="font-ipa text-sm font-bold text-blue-700">{row.ipa}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(row.word, { accent })}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 space-y-2 border-t border-slate-200 pt-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Nguyên âm mặt chữ:</span>
                        <span className="font-mono font-bold text-slate-800">
                          {row.letterVowelCount} ({row.letterVowels})
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Nguyên âm phiên âm:</span>
                        <span className="font-ipa font-bold text-red-700">
                          {row.ipaVowels.join(' · ')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 border border-slate-200">
                        <span className="font-semibold text-slate-600">Kết luận:</span>
                        <span className="font-display font-extrabold text-emerald-700">
                          {row.syllableCount} âm tiết
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] leading-relaxed text-slate-600">{row.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Page 25: Interactive Syllable Counting Drill */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 25 · Thực hành tương tác: Chọn đúng số âm tiết
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  Nhìn phiên âm và bấm chọn số âm tiết (1, 2 hay 3) cho 4 từ chuẩn trong sách!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSylPicks({})}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Làm lại
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PRACTICE_SYLLABLE_P25.map((item) => {
                const picked = sylPicks[item.word];
                const answered = picked !== undefined;
                const right = picked === item.answer;
                return (
                  <div
                    key={item.word}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-display text-xl font-extrabold text-slate-900">
                          {item.word}
                        </span>
                        <span className="ml-2 font-ipa text-sm font-bold text-blue-700">
                          {item.ipa}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex gap-2">
                      {[1, 2, 3].map((n) => {
                        const isThis = picked === n;
                        const btnStyle = !answered
                          ? 'border-slate-200 bg-white text-slate-700 hover:border-blue-400'
                          : n === item.answer
                          ? 'border-emerald-500 bg-emerald-600 text-white'
                          : isThis
                          ? 'border-red-500 bg-red-600 text-white'
                          : 'border-slate-200 bg-white text-slate-400';
                        return (
                          <button
                            key={n}
                            type="button"
                            onClick={() =>
                              setSylPicks((prev) => ({ ...prev, [item.word]: n }))
                            }
                            className={`flex-1 rounded-lg border py-2 text-xs font-bold transition-colors ${btnStyle}`}
                          >
                            {n} âm tiết
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div
                        className={`mt-3 rounded-lg border px-3 py-2 text-xs ${
                          right
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                            : 'border-red-200 bg-red-50 text-red-900'
                        }`}
                      >
                        <strong>{right ? '✓ Chính xác! ' : '✕ Chưa đúng! '}</strong>
                        {item.explain}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 26 – 28: BÀI 4 DẤU HIỆU TRỌNG ÂM (')               */}
      {/* ================================================================= */}
      {activeChapter === 'p26_28' && (
        <div className="space-y-6">
          {/* Concept Strip + 3 Showcase Cards (Trang 26 – 27) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-4 border-b border-slate-100 pb-5 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="text-xs font-bold text-blue-700 uppercase">Trọng âm là gì?</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  <strong>&ldquo;Âm&rdquo;</strong> là âm tiết · <strong>&ldquo;Trọng&rdquo;</strong> là quan trọng →{' '}
                  <strong>Trọng âm</strong> là âm tiết quan trọng nhất của từ.
                </p>
              </div>
              <div className="rounded-xl border border-red-200 bg-red-50/50 p-4">
                <div className="text-xs font-bold text-red-700 uppercase">Dấu hiệu nhận biết</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-800">
                  Nhìn vào phiên âm: âm nào có dấu <strong className="font-mono text-base text-red-700">(&apos;)</strong> đứng ngay phía trước thì âm đó được nhấn trọng âm!
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="text-xs font-bold text-emerald-800 uppercase">1 âm tiết vs ≥ 2 âm tiết</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-800">
                  Từ 1 âm tiết <strong>không có dấu (&apos;)</strong> (whole). Từ 2 âm tiết trở lên <strong>luôn có trọng âm</strong> (building, educate).
                </p>
              </div>
            </div>

            {/* 3 Oxford-style Showcase Words */}
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {STRESS_SHOWCASE_P26_27.map((item) => (
                <div
                  key={item.word}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-display text-2xl font-extrabold text-slate-900">
                          {item.word}
                        </span>
                        <span className="ml-2 text-xs italic text-slate-500">{item.pos}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-1 space-y-0.5 font-ipa text-xs font-semibold">
                      <div className="text-blue-700">UK {item.ukIpa}</div>
                      <div className="text-red-700">US {item.usIpa}</div>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-700">{item.explain}</p>
                  </div>

                  <div className="mt-3 rounded-lg border border-slate-100 bg-white p-2.5">
                    <SyllablePitchVisual syllables={item.syllables} compact />
                  </div>
                </div>
              ))}
            </div>

            {/* Whole / Building / Educate quick strip */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {ONE_VS_MULTI_P27.map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => speakEnglish(w.word, { accent })}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white px-4 py-3 text-left hover:border-blue-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-slate-900">{w.word}</span>
                    <span className="font-ipa text-xs font-bold text-blue-700">{w.ipa}</span>
                  </div>
                  <span className="mt-1 text-[11px] text-slate-600">{w.note}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Page 28: Interactive 12-Word Stress Identification Game */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 28 · Thực hành 12 từ: Nhìn dấu (&apos;) và bấm chọn âm NHẤN trọng âm
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Trích đoạn đọc Trang 28: <em>&ldquo;Thinking about a future for yourself — Find a place where you can think without being disturbed...&rdquo;</em>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng: {stressDrillScore}/12
                </span>
                <button
                  type="button"
                  onClick={() => setShowAllStress((v) => !v)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {showAllStress ? 'Ẩn đáp án' : 'Hiện tất cả đáp án'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStressAnswers({ thinking: 0 });
                    setShowAllStress(false);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DRILL_12_WORDS_P28_P32.map((item) => {
                const picked = stressAnswers[item.word];
                const isRevealed = showAllStress || picked !== undefined;
                const isRight = picked === item.stressedIndex;
                return (
                  <div
                    key={item.word}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {item.word}
                        </span>
                        <span className="ml-2 font-ipa text-xs font-semibold text-blue-700">
                          {item.ipa}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.syllableLabels.map((syl, idx) => {
                        const isTarget = idx === item.stressedIndex;
                        const isPicked = picked === idx;
                        let style =
                          'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                        if (isRevealed) {
                          if (isTarget) {
                            style = 'border-emerald-600 bg-emerald-600 text-white';
                          } else if (isPicked && !isTarget) {
                            style = 'border-red-500 bg-red-600 text-white';
                          }
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setStressAnswers((prev) => ({ ...prev, [item.word]: idx }))
                            }
                            className={`flex-1 rounded-lg border px-2 py-1.5 text-xs font-bold transition-colors ${style}`}
                          >
                            Âm {idx + 1}: {syl}
                          </button>
                        );
                      })}
                    </div>

                    {picked !== undefined && (
                      <div
                        className={`mt-2 text-[11px] font-semibold ${
                          isRight ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {isRight
                          ? `✓ Đúng! Dấu (') đứng ở âm ${item.stressedIndex + 1}.`
                          : `✕ Chưa đúng — nhìn dấu (') nằm ở âm ${item.stressedIndex + 1}!`}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 29 – 32: BÀI 5 ÂM KHÔNG NHẤN TRỌNG ÂM              */}
      {/* ================================================================= */}
      {activeChapter === 'p29_32' && (
        <div className="space-y-6">
          {/* Page 29-31 Visual Contrast Breakdown */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-sm text-sky-950">
              <strong className="text-sky-800">▽ QUY TẮC BÀI 5 (TRANG 29): </strong>
              Nhìn vào phiên âm, tìm âm có dấu <strong>(&apos;)</strong> trước. Toàn bộ các âm tiết{' '}
              <strong>KHÔNG có dấu (&apos;) ở trước</strong> đều là <strong>Âm KHÔNG nhấn trọng âm</strong>!
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {UNSTRESSED_BREAKDOWN_P30_31.map((item) => (
                <div
                  key={item.word}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-display text-xl font-extrabold text-slate-900">
                        {item.word}
                      </div>
                      <div className="font-ipa text-sm font-bold text-blue-700">{item.ipa}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent })}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 space-y-2">
                    {item.parts.map((pt, i) => (
                      <div
                        key={i}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
                          pt.isStressed
                            ? 'border-red-200 bg-red-50 text-red-950'
                            : 'border-sky-200 bg-white text-slate-700'
                        }`}
                      >
                        <div>
                          <span className="font-bold">{pt.label}:</span>{' '}
                          <span className="font-ipa font-semibold">{pt.text}</span>
                        </div>
                        <span
                          className={`font-bold ${
                            pt.isStressed ? 'text-red-700' : 'text-sky-700'
                          }`}
                        >
                          {pt.isStressed ? '▲ NHẤN' : '▽ KHÔNG NHẤN'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Page 32: Interactive 12-Word UNSTRESSED Syllable Selector */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-sky-700 uppercase">
                  Trang 32 · Thực hành 12 từ: Chọn TẤT CẢ các âm KHÔNG nhấn trọng âm
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  Mẹo: Với từ 3–4 âm tiết (successful, necessity, distraction), hãy bấm chọn ĐỦ 2–3 âm không nhấn rồi bấm Kiểm tra!
                </p>
              </div>
              <div className="flex items-center gap-2">
                {checkedUnstressed && (
                  <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                    Đúng: {unstressedDrillScore}/12
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setCheckedUnstressed(true)}
                  className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Kiểm tra cả 12 từ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUnstressedPicks({ thinking: [1] });
                    setCheckedUnstressed(false);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DRILL_12_WORDS_P28_P32.map((item) => {
                const picked = unstressedPicks[item.word] || [];
                const ok = isUnstressedWordCorrect(item.word, item.unstressedIndices);
                return (
                  <div
                    key={item.word}
                    className={`rounded-xl border p-3.5 ${
                      checkedUnstressed
                        ? ok
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-amber-300 bg-amber-50/40'
                        : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {item.word}
                        </span>
                        <span className="ml-2 font-ipa text-xs font-semibold text-blue-700">
                          {item.ipa}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.syllableLabels.map((syl, idx) => {
                        const isSelected = picked.includes(idx);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => toggleUnstressedSyllable(item.word, idx)}
                            className={`flex-1 rounded-lg border px-2 py-1.5 text-xs font-bold transition-colors ${
                              isSelected
                                ? 'border-sky-600 bg-sky-600 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
                            }`}
                          >
                            Âm {idx + 1}: {syl}
                          </button>
                        );
                      })}
                    </div>

                    {checkedUnstressed && (
                      <div
                        className={`mt-2 flex items-center gap-1.5 text-[11px] font-semibold ${
                          ok ? 'text-emerald-700' : 'text-amber-800'
                        }`}
                      >
                        {ok ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5 shrink-0 text-red-600" />
                        )}
                        <span>
                          Đáp án: Âm {item.unstressedIndices.map((i) => i + 1).join(', ')} không nhấn
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 33 – 38: BÀI 6 QUY TẮC ĐỌC TRỌNG ÂM                */}
      {/* ================================================================= */}
      {activeChapter === 'p33_38' && (
        <div className="space-y-6">
          {/* Page 33: Visual Rhythm Comparison (Tiếng Việt bằng nhau vs Tiếng Anh cao-thấp) */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-bold text-slate-500 uppercase">
                Trang 33 · Tiếng Việt: Đọc đồng đều từng tiếng
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                {['Tôi', '=', 'học', '=', 'tiếng', '=', 'Anh'].map((t, i) => (
                  <span
                    key={i}
                    className={
                      t === '='
                        ? 'font-mono text-xs font-bold text-slate-400'
                        : 'rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-800'
                    }
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-600">
                Trong tiếng Việt các âm tiết đều rõ ràng và ngang nhau, không có âm nào phải đọc cao vượt trội hơn âm khác.
              </p>
            </div>

            <div className="rounded-2xl border border-red-200 bg-red-50/40 p-5">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 33 · Tiếng Anh: Có âm CAO (nhấn) &amp; âm THẤP (lướt)
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish('banana', { accent })}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe &ldquo;banana&rdquo;
                </button>
              </div>
              <div className="mt-4 flex items-end justify-center gap-3">
                <div className="flex flex-col items-center">
                  <span className="rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-sky-700">
                    ba (bờ ↓)
                  </span>
                </div>
                <div className="flex flex-col items-center -translate-y-2.5">
                  <span className="rounded-lg border-2 border-red-500 bg-red-600 px-4 py-2 text-sm font-extrabold text-white shadow-sm">
                    NA (ná ↑)
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-sky-700">
                    na (nờ ↓)
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-700">
                Âm [a] thứ hai đọc <strong>cao và dài</strong> hẳn lên, hai âm [a] còn lại hạ thấp xuống!
              </p>
            </div>
          </section>

          {/* Pages 34 – 37: Interactive 2-Rule Switcher (Đầu/Giữa: Dấu Sắc vs Cuối: Kéo Dài) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  2 Quy tắc vàng đọc Trọng âm (Trang 34 – 37)
                </h3>
                <p className="text-xs text-slate-500">
                  Chuyển qua lại 2 thẻ bên phải để so sánh trực tiếp cách đọc + nghe giọng mẫu
                </p>
              </div>

              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setStressPosTab('start_mid')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    stressPosTab === 'start_mid'
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  1. Đầu / Giữa từ → ▲ THÊM DẤU SẮC
                </button>
                <button
                  type="button"
                  onClick={() => setStressPosTab('end')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    stressPosTab === 'end'
                      ? 'bg-emerald-700 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  2. Cuối từ → → KÉO DÀI (KHÔNG SẮC)
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {STRESS_READING_EXAMPLES_P34_37.filter((e) => e.type === stressPosTab).map((ex) => (
                <div
                  key={ex.word}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-2xl font-extrabold text-slate-900">
                          {ex.word}
                        </span>
                        <span className="font-ipa text-sm font-bold text-blue-700">{ex.ipa}</span>
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs">
                        <span className="font-semibold text-slate-600">Minh họa sách:</span>
                        <span
                          className={`font-display text-sm font-extrabold ${
                            ex.type === 'start_mid' ? 'text-red-700' : 'text-emerald-700'
                          }`}
                        >
                          {ex.vietIllustration}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.word, { accent })}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.word, { accent, slow: true })}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-[11px] font-bold text-slate-600 hover:text-blue-700"
                      >
                        0.6x
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-slate-600">{ex.ruleText}</p>
                  <div className="mt-3 rounded-lg border border-slate-100 bg-white p-2.5">
                    <SyllablePitchVisual syllables={ex.syllables} compact />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Page 38: Practice 8 Words with Self-Check */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 38 · Thực hành 8 từ nhận biết âm nhấn &amp; đọc thêm dấu sắc
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  “Being in a quiet place will also help you think on your own...” — tự đọc trước rồi bấm xem đáp án + nghe loa!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHideP38Answers((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                {hideP38Answers ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                {hideP38Answers ? 'Hiện tất cả đáp án' : 'Ẩn để tự đọc'}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PRACTICE_P38_WORDS.map((item) => {
                const shown = !hideP38Answers || Boolean(revealedP38[item.word]);
                return (
                  <div
                    key={item.word}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-display text-lg font-extrabold text-slate-900">
                          {item.word}
                        </div>
                        <div className="font-ipa text-xs font-semibold text-blue-700">
                          {item.ipa}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {shown ? (
                      <div className="mt-3 border-t border-slate-200 pt-2 text-xs">
                        <div>
                          Âm nhấn:{' '}
                          <strong className="font-ipa text-red-700">{item.stressedIpa}</strong>
                        </div>
                        <div className="mt-0.5 font-semibold text-slate-800">
                          Đọc ghép: {item.viet}
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedP38((prev) => ({ ...prev, [item.word]: true }))
                        }
                        className="mt-3 w-full rounded-lg border border-dashed border-slate-300 bg-white py-1.5 text-xs font-semibold text-slate-600 hover:border-blue-400 hover:text-blue-700"
                      >
                        Xem âm nhấn
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 39 – 41: BÀI 7 THÊM DẤU HUYỀN & GHÉP HOÀN CHỈNH   */}
      {/* ================================================================= */}
      {activeChapter === 'p39_41' && (
        <div className="space-y-6">
          {/* 3-Step Formula Banner (Trang 40) */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-red-200 bg-red-50/60 p-4">
              <div className="font-mono text-xs font-bold text-red-700">BƯỚC 1</div>
              <h3 className="mt-1 font-display text-sm font-bold text-slate-900">
                Nhận biết âm NHẤN trọng âm
              </h3>
              <p className="mt-1 text-xs text-slate-700">
                Tìm dấu (&apos;) → đầu/giữa từ thêm <strong>DẤU SẮC (↑)</strong>.
              </p>
            </div>
            <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4">
              <div className="font-mono text-xs font-bold text-sky-700">BƯỚC 2</div>
              <h3 className="mt-1 font-display text-sm font-bold text-slate-900">
                Nhận biết các âm KHÔNG nhấn
              </h3>
              <p className="mt-1 text-xs text-slate-700">
                Tất cả các âm còn lại không có dấu (&apos;) đứng trước.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
              <div className="font-mono text-xs font-bold text-emerald-700">BƯỚC 3</div>
              <h3 className="mt-1 font-display text-sm font-bold text-slate-900">
                Thêm DẤU HUYỀN (↓) vào âm không nhấn
              </h3>
              <p className="mt-1 text-xs text-slate-700">
                Đặc biệt: <strong>/ə/</strong> đọc là <strong>[ ờ ]</strong> (ơ – huyền – ờ),{' '}
                <strong>/ɪ/</strong> đọc là <strong>[ ì ]</strong>!
              </p>
            </div>
          </section>

          {/* Interactive 3-Word Tone Mixer (mini, famous, elephant — Trang 40–41) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Phòng ghép ngữ điệu Sắc + Huyền (Trang 40 – 41)
                </h3>
                <p className="text-xs text-slate-500">
                  Chọn 1 trong 3 từ mẫu và bật từng lớp âm để cảm nhận độ tương phản cao–thấp
                </p>
              </div>

              <div className="flex gap-1.5">
                {FULL_TONE_BLEND_P40_41.map((w, idx) => (
                  <button
                    key={w.word}
                    type="button"
                    onClick={() => setBlendWordIdx(idx)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      idx === blendWordIdx
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {w.word}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Interactive Visual Stage */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-display text-3xl font-extrabold text-slate-900">
                      {activeBlendWord.word}
                    </div>
                    <div className="font-ipa text-lg font-bold text-blue-700">
                      {activeBlendWord.ipa}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => speakEnglish(activeBlendWord.word, { accent })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      <Volume2 className="h-4 w-4" />
                      Nghe chuẩn
                    </button>
                    <button
                      type="button"
                      onClick={() => speakEnglish(activeBlendWord.word, { accent, slow: true })}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      0.6x
                    </button>
                  </div>
                </div>

                {/* Layer toggle */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'stressed', label: '1. Soi Âm nhấn (Sắc ↑)' },
                      { id: 'unstressed', label: '2. Soi Âm không nhấn (Huyền ↓)' },
                      { id: 'full', label: '3. Ghép hoàn chỉnh' },
                    ] as { id: 'stressed' | 'unstressed' | 'full'; label: string }[]
                  ).map((layer) => (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setBlendLayer(layer.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        blendLayer === layer.id
                          ? 'bg-blue-700 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {layer.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-slate-100 bg-white p-4">
                  <SyllablePitchVisual syllables={activeBlendWord.syllables} />
                </div>

                <div className="mt-4 text-center">
                  <span className="text-xs font-semibold text-slate-500 uppercase">
                    Cách đọc hoàn chỉnh theo sách:
                  </span>
                  <div className="mt-1 font-display text-2xl font-extrabold text-red-700">
                    {activeBlendWord.combined}
                  </div>
                </div>
              </div>

              {/* Right Contextual Explanation Deck */}
              <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
                <div
                  className={`rounded-xl border p-4 transition-all ${
                    blendLayer === 'stressed' || blendLayer === 'full'
                      ? 'border-red-300 bg-red-50/70'
                      : 'border-slate-200 bg-slate-50 opacity-50'
                  }`}
                >
                  <div className="text-xs font-bold text-red-700 uppercase">
                    ▲ PHẦN NHẤN TRỌNG ÂM (DẤU SẮC)
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-ipa text-lg font-extrabold text-slate-900">
                      {activeBlendWord.stressed.ipa}
                    </span>
                    <span className="text-slate-400">→</span>
                    <span className="font-display text-lg font-extrabold text-red-700">
                      [ {activeBlendWord.stressed.viet} ]
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-700">{activeBlendWord.stressed.rule}</p>
                </div>

                <div
                  className={`rounded-xl border p-4 transition-all ${
                    blendLayer === 'unstressed' || blendLayer === 'full'
                      ? 'border-sky-300 bg-sky-50/70'
                      : 'border-slate-200 bg-slate-50 opacity-50'
                  }`}
                >
                  <div className="text-xs font-bold text-sky-700 uppercase">
                    ▽ PHẦN KHÔNG NHẤN (DẤU HUYỀN)
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-ipa text-lg font-extrabold text-slate-900">
                      {activeBlendWord.unstressed.ipa}
                    </span>
                    <span className="text-slate-400">→</span>
                    <span className="font-display text-lg font-extrabold text-sky-700">
                      [ {activeBlendWord.unstressed.viet} ]
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-700">{activeBlendWord.unstressed.rule}</p>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs leading-relaxed text-emerald-950">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-800 uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    Tổng kết Trang 41
                  </div>
                  <p className="mt-1">
                    <strong>Âm nhấn trọng âm</strong> (đầu/giữa từ): thêm <strong>dấu sắc</strong>.{' '}
                    <strong>Âm không nhấn trọng âm</strong>: thêm <strong>dấu huyền</strong> (đặc
                    biệt /ə/ luôn là &ldquo;ờ&rdquo;). Bạn đã sẵn sàng làm chủ Bảng 44 Âm IPA và
                    Lộ trình 13 Phần!
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Bottom Prev / Next Chapter Navigation */}
      <div className="flex items-center justify-between border-t border-slate-200 pt-5">
        <button
          type="button"
          disabled={chapterIdx <= 0}
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_21_41[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/6)
        </span>

        {chapterIdx < CHAPTERS_21_41.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_21_41[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Chặng tiếp ({CHAPTERS_21_41[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenPages42To62}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Học tiếp Trang 42 – 62 (Bài 8 – Bài 11)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
