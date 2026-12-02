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
  P42_ELEPHANT_DATA,
  P43_PASSAGE,
  P43_UNSTRESSED_DRILL,
  P44_INTRO_WORDS,
  P45_COMPARE_CARDS,
  P46_IPA_GROUPS,
  P47_IPA_CLASSIFY_WORDS,
  P48_WHY_WRITE_IPA,
  P49_RIGHT_WRONG_CASES,
  P50_RULE2_EXAMPLES,
  P50_RULE3_EXAMPLES,
  P50_STRESS_PLACEMENT_DRILL,
  P51_CLUSTER_2_EXAMPLES,
  P51_CONSONANT_CLUSTERS,
  P52_CLUSTER_3_EXAMPLES,
  P52_NON_CLUSTER_EXAMPLES,
  P55_SPLIT_RULE1_EXAMPLES,
  P56_SPLIT_CLUSTER_EXAMPLES,
  P57_SPLIT_NON_CLUSTER_EXAMPLES,
  P58_PASSAGE,
  P58_SPLIT_DRILL,
  P60_RULE1_SCHWA_A,
  P61_RULE2_AE_A,
  P62_PRACTICE_ITEMS,
  P62_RULE3_EI_A,
} from '../data/pages42To62Data';
import { Accent, speakEnglish } from '../utils/speech';
import SyllablePitchVisual from './SyllablePitchVisual';
import { AppTab } from './Navbar';

interface Pages42To62ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages63To83: () => void;
}

type Chapter42Id = 'p42_43' | 'p44_47' | 'p48_53' | 'p54_58' | 'p59_62';

const CHAPTERS_42_62: {
  id: Chapter42Id;
  pages: string;
  partLabel: string;
  shortTitle: string;
  fullTitle: string;
}[] = [
  {
    id: 'p42_43',
    pages: 'Trang 42 – 43',
    partLabel: 'Phần I · Bài 7',
    shortTitle: 'Tổng kết & TH 12 từ',
    fullTitle: 'Tổng kết Bài 7 (elephant) & Thực hành 12 từ nhận diện âm không nhấn',
  },
  {
    id: 'p44_47',
    pages: 'Trang 44 – 47',
    partLabel: 'Phần I · Bài 8',
    shortTitle: 'Bài 8 · Bảng phiên âm',
    fullTitle: 'Bài học 8: Vì sao cần Phiên âm IPA & Thực hành phân loại Nguyên âm – Phụ âm',
  },
  {
    id: 'p48_53',
    pages: 'Trang 48 – 53',
    partLabel: 'Phần I · Bài 9',
    shortTitle: "Bài 9 · Đặt dấu (')",
    fullTitle: "Bài học 9: 4 Quy luật đặt dấu Trọng âm (') & Bảng Nhóm Phụ Âm",
  },
  {
    id: 'p54_58',
    pages: 'Trang 54 – 58',
    partLabel: 'Phần I · Bài 10',
    shortTitle: 'Bài 10 · Tách âm (.)',
    fullTitle: 'Bài học 10: Quy luật Tách âm (.) & Thực hành tách 7 từ Trang 58',
  },
  {
    id: 'p59_62',
    pages: 'Trang 59 – 62',
    partLabel: 'Phần II · Bài 11',
    shortTitle: 'Bài 11 · Âm [a] nhẹ',
    fullTitle: 'Phần II · Bài học 11: 3 Quy luật đọc [a] KHÔNG nhấn trọng âm (/ə/, /æ/, /eɪ/)',
  },
];

export default function Pages42To62View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages63To83,
}: Pages42To62ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter42Id>('p42_43');

  // Chặng 1 (Trang 42-43) states
  const [p43Picks, setP43Picks] = useState<Record<string, number[]>>({ being: [1] });
  const [p43Checked, setP43Checked] = useState(false);

  // Chặng 2 (Trang 44-47) states
  const [p47WordIdx, setP47WordIdx] = useState(0);
  const [p47Roles, setP47Roles] = useState<Record<number, 'vowel' | 'consonant'>>({});
  const [p47Checked, setP47Checked] = useState(false);

  // Chặng 3 (Trang 48-53) states
  const [p49Idx, setP49Idx] = useState(0);
  const [p49Revealed, setP49Revealed] = useState(true);
  const [p50RuleTab, setP50RuleTab] = useState<'r2_3' | 'r4_cluster' | 'r4_non_cluster'>('r4_cluster');
  const [p50DrillIdx, setP50DrillIdx] = useState(0);
  const [p50PickedSlot, setP50PickedSlot] = useState<number | null>(null);

  // Chặng 4 (Trang 54-58) states
  const [p55RuleTab, setP55RuleTab] = useState<'rule1' | 'rule2_cluster' | 'rule2_non'>('rule1');
  const [p58WordIdx, setP58WordIdx] = useState(0);
  const [p58Gaps, setP58Gaps] = useState<number[]>([]);
  const [p58Checked, setP58Checked] = useState(false);

  // Chặng 5 (Trang 59-62) states
  const [p60RuleTab, setP60RuleTab] = useState<'schwa' | 'ae' | 'ei'>('schwa');
  const [p62Answers, setP62Answers] = useState<Record<string, '/ə/' | '/æ/' | '/eɪ/'>>({
    amaze: '/ə/',
  });
  const [p62ShowExplain, setP62ShowExplain] = useState(false);

  const chapterIdx = CHAPTERS_42_62.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_42_62[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter42Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Chặng 1 helpers ---
  const toggleP43Syl = (word: string, sylIdx: number) => {
    if (p43Checked) return;
    setP43Picks((prev) => {
      const cur = prev[word] || [];
      const next = cur.includes(sylIdx)
        ? cur.filter((x) => x !== sylIdx)
        : [...cur, sylIdx].sort((a, b) => a - b);
      return { ...prev, [word]: next };
    });
  };

  const p43CorrectCount = P43_UNSTRESSED_DRILL.filter((item) => {
    const picked = (p43Picks[item.word] || []).slice().sort((a, b) => a - b);
    const target = item.unstressedIndices.slice().sort((a, b) => a - b);
    return picked.length === target.length && picked.every((v, i) => v === target[i]);
  }).length;

  // --- Chặng 2 helpers ---
  const currentP47Word = P47_IPA_CLASSIFY_WORDS[p47WordIdx];
  const handleSelectP47Word = (idx: number) => {
    setP47WordIdx(idx);
    setP47Roles({});
    setP47Checked(false);
  };
  const handleCycleP47Token = (tokIdx: number) => {
    if (p47Checked) return;
    setP47Roles((prev) => {
      const cur = prev[tokIdx];
      if (!cur) return { ...prev, [tokIdx]: 'vowel' };
      if (cur === 'vowel') return { ...prev, [tokIdx]: 'consonant' };
      const copy = { ...prev };
      delete copy[tokIdx];
      return copy;
    });
  };
  const handleAutoFillP47 = () => {
    const filled: Record<number, 'vowel' | 'consonant'> = {};
    currentP47Word.tokens.forEach((t, i) => {
      filled[i] = t.role;
    });
    setP47Roles(filled);
    setP47Checked(true);
  };
  const p47CorrectTokens = currentP47Word.tokens.filter(
    (t, i) => p47Roles[i] === t.role
  ).length;

  // --- Chặng 3 helpers ---
  const currentP49 = P49_RIGHT_WRONG_CASES[p49Idx];
  const currentP50Drill = P50_STRESS_PLACEMENT_DRILL[p50DrillIdx];

  // --- Chặng 4 helpers ---
  const currentP58Word = P58_SPLIT_DRILL[p58WordIdx];
  const handleSelectP58Word = (idx: number) => {
    setP58WordIdx(idx);
    setP58Gaps([]);
    setP58Checked(false);
  };
  const handleToggleP58Gap = (gapIdx: number) => {
    if (p58Checked) return;
    setP58Gaps((prev) =>
      prev.includes(gapIdx) ? prev.filter((g) => g !== gapIdx) : [...prev, gapIdx].sort((a, b) => a - b)
    );
  };
  const p58IsExact =
    p58Gaps.length === currentP58Word.correctGaps.length &&
    p58Gaps.every((g, i) => g === currentP58Word.correctGaps[i]);

  // --- Chặng 5 helpers ---
  const p62Score = P62_PRACTICE_ITEMS.filter(
    (item) => p62Answers[item.word] === item.correctIpa
  ).length;

  return (
    <div className="space-y-6">
      {/* 5-Stage Horizontal Stepper (Trang 42 -> Trang 62) */}
      <nav
        aria-label="Chọn chặng từ Trang 42 đến Trang 62"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5"
      >
        {CHAPTERS_42_62.map((ch, idx) => {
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
              {currentChapter.partLabel} · Chặng {chapterIdx + 1} / 5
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
      {/* CHẶNG 1 · TRANG 42 – 43: TỔNG KẾT BÀI 7 & THỰC HÀNH 12 TỪ          */}
      {/* ================================================================= */}
      {activeChapter === 'p42_43' && (
        <div className="space-y-6">
          {/* Page 42: Elephant Worked Breakdown + Golden Summary */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-blue-700 uppercase">
                    Trang 42 · Mẫu phân tích 3 âm tiết
                  </div>
                  <div className="mt-1 flex items-baseline gap-3">
                    <h3 className="font-display text-3xl font-extrabold text-slate-900">
                      {P42_ELEPHANT_DATA.word}
                    </h3>
                    <span className="font-ipa text-lg font-semibold text-blue-700">
                      {P42_ELEPHANT_DATA.ipa}
                    </span>
                    <span className="text-xs text-slate-500">({P42_ELEPHANT_DATA.meaning})</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakEnglish('elephant', { accent })}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe chuẩn
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish('elephant', { accent, slow: true })}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Chậm 0.6x
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <SyllablePitchVisual
                  syllables={[
                    { text: 'e', ipa: "'e", vietTone: 'é', stress: 'primary' },
                    { text: 'le', ipa: 'lɪ', vietTone: 'lì', stress: 'unstressed' },
                    { text: 'phant', ipa: 'fənt', vietTone: 'phờn.th', stress: 'unstressed' },
                  ]}
                />
              </div>

              <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-700">
                {P42_ELEPHANT_DATA.steps.map((st, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-0.5 font-mono text-[11px] font-bold text-blue-700">
                      {idx + 1}.
                    </span>
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Golden Summary Box from Page 42 */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="text-xs font-bold text-emerald-700 uppercase">
                  Trang 42 · Tổng kết vàng Phần Dấu Tiếng Việt
                </div>
                <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
                  2 Quy tắc ghép dấu áp dụng cho mọi từ nhiều âm tiết
                </h3>

                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-red-200 bg-red-50/60 p-4">
                    <div className="text-xs font-bold text-red-700 uppercase">
                      ▲ Âm NHẤN trọng âm (có dấu &apos;)
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      Đọc cao lên — thêm <span className="text-red-700">DẤU SẮC</span>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      (Riêng trọng âm đứng cuối từ thì kéo dài giọng, không thêm sắc)
                    </p>
                  </div>

                  <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
                    <div className="text-xs font-bold text-sky-700 uppercase">
                      ▽ Các âm KHÔNG nhấn trọng âm
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      Hạ thấp giọng — thêm <span className="text-sky-700">DẤU HUYỀN</span>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Đặc biệt âm <span className="font-ipa font-bold">/ə/</span> đọc nhẹ giống chữ{' '}
                      <strong className="text-slate-800">[ờ]</strong> tiếng Việt.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600">
                <span>
                  Đọc liền mạch:{' '}
                  <strong className="font-display text-sm text-slate-900">
                    {P42_ELEPHANT_DATA.vietReadFull}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => onDecodeWord('elephant')}
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Mở Giải mã từ →
                </button>
              </div>
            </div>
          </section>

          {/* Page 43: Passage + Interactive 12-Word Unstressed Drill */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="max-w-3xl">
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 43 · Thực hành nhận biết âm KHÔNG nhấn trọng âm (12 từ)
                </div>
                <p className="mt-2 text-sm leading-relaxed font-medium text-slate-800">
                  “{P43_PASSAGE.en}”
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{P43_PASSAGE.vi}</p>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(P43_PASSAGE.en, { accent })}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Volume2 className="h-3.5 w-3.5 text-blue-700" />
                Nghe đoạn văn
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-600">
                <strong>Hướng dẫn:</strong> Bấm chọn tất cả các{' '}
                <strong className="text-sky-700">âm KHÔNG nhấn trọng âm</strong> (có thể chọn 1 hoặc 2 âm trên mỗi từ) rồi bấm <strong>Kiểm tra</strong>.
              </p>
              <div className="flex items-center gap-2">
                {p43Checked && (
                  <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                    Đúng {p43CorrectCount}/12 từ
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setP43Checked(true)}
                  className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Kiểm tra 12 từ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const all: Record<string, number[]> = {};
                    P43_UNSTRESSED_DRILL.forEach((it) => {
                      all[it.word] = [...it.unstressedIndices];
                    });
                    setP43Picks(all);
                    setP43Checked(true);
                  }}
                  className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100"
                >
                  Xem đáp án
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setP43Picks({ being: [1] });
                    setP43Checked(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {P43_UNSTRESSED_DRILL.map((item) => {
                const picked = p43Picks[item.word] || [];
                const isExact =
                  picked.length === item.unstressedIndices.length &&
                  picked.every((v) => item.unstressedIndices.includes(v));
                return (
                  <div
                    key={item.word}
                    className={`flex flex-col justify-between rounded-xl border p-3.5 transition-colors ${
                      p43Checked
                        ? isExact
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-red-200 bg-red-50/30'
                        : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-display text-base font-extrabold text-slate-900">
                            {item.word}
                          </div>
                          <div className="font-ipa text-xs font-semibold text-blue-700">
                            {item.ipa}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(item.word, { accent })}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                          title={`Nghe từ ${item.word}`}
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.syllables.map((s, sIdx) => {
                          const selected = picked.includes(sIdx);
                          let btnStyle =
                            'border-slate-200 bg-white text-slate-700 hover:border-sky-300';
                          if (selected && !p43Checked) {
                            btnStyle = 'border-sky-600 bg-sky-600 text-white';
                          } else if (p43Checked) {
                            const shouldBePicked = !s.stressed;
                            if (selected && shouldBePicked) {
                              btnStyle = 'border-emerald-600 bg-emerald-600 text-white';
                            } else if (selected && !shouldBePicked) {
                              btnStyle = 'border-red-500 bg-red-100 text-red-800 line-through';
                            } else if (!selected && shouldBePicked) {
                              btnStyle = 'border-sky-400 bg-sky-50 text-sky-900 ring-1 ring-sky-300';
                            } else {
                              btnStyle = 'border-red-200 bg-red-50/50 text-red-700';
                            }
                          }
                          return (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() => toggleP43Syl(item.word, sIdx)}
                              className={`rounded-lg border px-2.5 py-1.5 font-ipa text-xs font-bold transition-all ${btnStyle}`}
                            >
                              {s.stressed ? `'${s.text}` : s.text}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-3 border-t border-slate-200/80 pt-2 text-[11px] text-slate-600">
                      {p43Checked ? (
                        <div>
                          <div className="font-semibold text-slate-800">
                            Đọc: <span className="text-blue-700">{item.fullVietGuide}</span>
                          </div>
                          <div className="mt-0.5 text-slate-500">{item.note}</div>
                        </div>
                      ) : (
                        <span>
                          Nghĩa: <strong className="text-slate-700">{item.meaning}</strong>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 44 – 47: BÀI 8 · BẢNG PHIÊN ÂM TIẾNG ANH           */}
      {/* ================================================================= */}
      {activeChapter === 'p44_47' && (
        <div className="space-y-6">
          {/* Page 44-45: Vietnamese vs English 3-step visual flow */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="text-xs font-bold text-blue-700 uppercase">
              Trang 44 – 45 · Khác biệt cốt lõi giữa Tiếng Việt và Tiếng Anh
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
              Vì sao tiếng Việt nhìn chữ là đọc được, còn tiếng Anh BẮT BUỘC có Phiên âm?
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Vietnamese flow */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
                <div className="text-xs font-bold text-emerald-800 uppercase">
                  Tiếng Việt · 1 chữ cái = 1 cách đọc cố định
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-slate-900">
                    Chữ viết
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                  <span className="rounded-lg border border-dashed border-emerald-300 bg-emerald-100/70 px-3 py-2 text-emerald-800">
                    Không cần phiên âm
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                  <span className="rounded-lg border border-amber-300 bg-white px-3 py-2 text-slate-900">
                    Cách đọc
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-lg bg-white p-2 border border-slate-200">
                    <div className="font-bold text-slate-900">[a] → [a]</div>
                  </div>
                  <div className="rounded-lg bg-white p-2 border border-slate-200">
                    <div className="font-bold text-slate-900">[t] → [t]</div>
                  </div>
                  <div className="rounded-lg bg-white p-2 border border-slate-200">
                    <div className="font-bold text-slate-900">[qu] → [qu]</div>
                  </div>
                </div>
              </div>

              {/* English flow */}
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="text-xs font-bold text-blue-800 uppercase">
                  Tiếng Anh · Chữ viết khác Cách đọc
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-slate-900">
                    Chữ viết
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                  <span className="rounded-lg bg-blue-700 px-3.5 py-2 text-white shadow-xs">
                    Phiên âm IPA
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                  <span className="rounded-lg border border-amber-300 bg-white px-3 py-2 text-slate-900">
                    Cách đọc chuẩn
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                  {P44_INTRO_WORDS.map((w) => (
                    <button
                      key={w.word}
                      type="button"
                      onClick={() => speakEnglish(w.word, { accent })}
                      className="flex flex-col items-center rounded-lg border border-slate-200 bg-white p-2 hover:border-blue-300"
                    >
                      <span className="font-bold text-slate-900">{w.word}</span>
                      <span className="font-ipa text-[11px] text-blue-700">{w.ipa}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Page 45-46: 2 Striking Contrast Cards (apple/maple & money/hungry) */}
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {P45_COMPARE_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="text-xs font-bold text-red-700 uppercase">{card.badge}</div>
                  <h4 className="mt-0.5 font-display text-sm font-bold text-slate-900">
                    {card.title}
                  </h4>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {[card.left, card.right].map((side) => (
                      <div
                        key={side.word}
                        className="rounded-xl border border-slate-200 bg-white p-3.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-lg font-extrabold text-slate-900">
                            {side.word}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakEnglish(side.word, { accent })}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-blue-700"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="font-ipa text-xs font-bold text-blue-700">{side.ipa}</div>
                        <div className="mt-2 text-xs font-semibold text-red-700">{side.sound}</div>
                        <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                          {side.meaning}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2.5 text-xs text-slate-600">{card.takeaway}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Page 46: 3-Zone Visual IPA Board Overview */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-blue-700 uppercase">
                  Trang 46 · Cấu trúc 3 khu vực của Bảng Phiên âm Tiếng Anh
                </div>
                <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                  Nhớ nhanh 3 nhóm âm thanh: Nguyên âm đơn · Nguyên âm đôi · Phụ âm
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('ipa')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                <Grid2x2 className="h-3.5 w-3.5" />
                Mở Bảng 44 Âm IPA có âm thanh
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-xl border border-red-200 bg-red-50/40 p-4 lg:col-span-4">
                <div className="text-xs font-bold text-red-700 uppercase">
                  1. Nguyên âm đơn (12 âm)
                </div>
                <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                  {P46_IPA_GROUPS.monophthongs.map((sym) => (
                    <div
                      key={sym}
                      className="flex h-10 items-center justify-center rounded-lg border border-red-200/80 bg-white font-ipa text-sm font-bold text-red-800"
                    >
                      {sym}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 lg:col-span-3">
                <div className="text-xs font-bold text-amber-800 uppercase">
                  2. Nguyên âm đôi (7–8 âm)
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  {P46_IPA_GROUPS.diphthongs.map((sym) => (
                    <div
                      key={sym}
                      className="flex h-10 items-center justify-center rounded-lg border border-amber-200/80 bg-white font-ipa text-sm font-bold text-amber-900"
                    >
                      {sym}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 lg:col-span-5">
                <div className="text-xs font-bold text-emerald-800 uppercase">
                  3. Phụ âm (24 âm)
                </div>
                <div className="mt-2.5 grid grid-cols-8 gap-1.5">
                  {P46_IPA_GROUPS.consonants.map((sym) => (
                    <div
                      key={sym}
                      className="flex h-9 items-center justify-center rounded-lg border border-emerald-200/80 bg-white font-ipa text-xs font-bold text-emerald-900"
                    >
                      {sym}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Page 47: Interactive IPA Vowel vs Consonant Classifier (6 words) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 47 · Thực hành tương tác 6 từ: Nhìn phiên âm, phân biệt Nguyên âm &amp; Phụ âm
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Bấm vào từng ký hiệu IPA bên dưới để đổi trạng thái: <strong>1 chạm = Nguyên âm (Đỏ)</strong> · <strong>2 chạm = Phụ âm (Xanh lá)</strong>.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {P47_IPA_CLASSIFY_WORDS.map((w, idx) => (
                  <button
                    key={w.word}
                    type="button"
                    onClick={() => handleSelectP47Word(idx)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      idx === p47WordIdx
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {w.word}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-2xl font-extrabold text-slate-900">
                    {currentP47Word.word}
                  </span>
                  <span className="font-ipa text-base font-bold text-blue-700">
                    {currentP47Word.ipa}
                  </span>
                  <span className="text-xs text-slate-500">({currentP47Word.meaning})</span>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(currentP47Word.word, { accent })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe từ
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {currentP47Word.tokens.map((tok, idx) => {
                  const chosen = p47Roles[idx];
                  const isCorrect = p47Checked && chosen === tok.role;
                  const isWrong = p47Checked && chosen !== tok.role;

                  let style = 'border-slate-300 bg-white text-slate-800 hover:border-slate-500';
                  if (chosen === 'vowel') {
                    style = 'border-red-500 bg-red-50 text-red-800';
                  } else if (chosen === 'consonant') {
                    style = 'border-emerald-600 bg-emerald-50 text-emerald-800';
                  }
                  if (isWrong) {
                    style = 'border-red-600 bg-red-100 text-red-900 ring-2 ring-red-300';
                  } else if (isCorrect) {
                    style =
                      tok.role === 'vowel'
                        ? 'border-red-600 bg-red-600 text-white'
                        : 'border-emerald-600 bg-emerald-600 text-white';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleCycleP47Token(idx)}
                      className={`flex min-w-[68px] flex-col items-center rounded-xl border-2 px-3 py-2.5 transition-all ${style}`}
                    >
                      <span className="font-ipa text-xl font-extrabold">/{tok.symbol}/</span>
                      <span className="mt-1 text-[10px] font-bold uppercase opacity-90">
                        {chosen === 'vowel'
                          ? 'Nguyên âm'
                          : chosen === 'consonant'
                          ? 'Phụ âm'
                          : 'Bấm chọn'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setP47Checked(true)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Kiểm tra đáp án
                  </button>
                  <button
                    type="button"
                    onClick={handleAutoFillP47}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100"
                  >
                    Hiện đáp án mẫu
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setP47Roles({});
                      setP47Checked(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Xóa chọn
                  </button>
                </div>

                {p47Checked && (
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        p47CorrectTokens === currentP47Word.tokens.length
                          ? 'text-emerald-700'
                          : 'text-red-700'
                      }`}
                    >
                      {p47CorrectTokens === currentP47Word.tokens.length ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <XCircle className="h-4 w-4" />
                      )}
                      Đúng {p47CorrectTokens}/{currentP47Word.tokens.length} âm
                    </span>
                    <span className="text-slate-600">
                      Nguyên âm:{' '}
                      <strong className="font-ipa text-red-700">{currentP47Word.vowelSummary}</strong>{' '}
                      · Phụ âm:{' '}
                      <strong className="font-ipa text-emerald-700">
                        {currentP47Word.consonantSummary}
                      </strong>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 48 – 53: BÀI 9 · QUY LUẬT ĐẶT DẤU TRỌNG ÂM (')    */}
      {/* ================================================================= */}
      {activeChapter === 'p48_53' && (
        <div className="space-y-6">
          {/* Page 48: 3 Reasons to WRITE IPA */}
          <section className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {P48_WHY_WRITE_IPA.map((r) => (
              <div key={r.num} className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="font-mono text-xs font-bold text-red-700">LÝ DO {r.num} · TRANG 48</div>
                <h3 className="mt-1 font-display text-sm font-bold text-slate-900">{r.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{r.desc}</p>
              </div>
            ))}
          </section>

          {/* Page 49: Interactive Right vs Wrong Mystery Showcase */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-blue-700 uppercase">
                  Trang 49 · Câu hỏi đặt ra — Vì sao đặt dấu (&apos;) ở vị trí này?
                </div>
                <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                  So sánh cách đặt dấu ĐÚNG vs SAI (không cần đoán mò!)
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {P49_RIGHT_WRONG_CASES.map((item, idx) => (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => {
                      setP49Idx(idx);
                      setP49Revealed(true);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      idx === p49Idx
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.word}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-800">{currentP49.question}</p>
                <button
                  type="button"
                  onClick={() => speakEnglish(currentP49.word, { accent })}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-300 bg-emerald-50/60 p-4 text-center">
                  <div className="text-xs font-bold text-emerald-700 uppercase">✓ ĐÚNG</div>
                  <div className="mt-1 font-display text-lg font-extrabold text-slate-900">
                    {currentP49.word}
                  </div>
                  <div className="font-ipa text-xl font-bold text-emerald-800">
                    {currentP49.rightIpa}
                  </div>
                </div>
                <div className="rounded-xl border border-red-200 bg-red-50/50 p-4 text-center">
                  <div className="text-xs font-bold text-red-700 uppercase">✕ SAI</div>
                  <div className="mt-1 font-display text-lg font-extrabold text-slate-500">
                    {currentP49.word}
                  </div>
                  <div className="font-ipa text-xl font-bold text-red-700 line-through">
                    {currentP49.wrongIpa}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                {p49Revealed ? (
                  <p className="text-xs font-medium text-blue-900">
                    <Sparkles className="mr-1 inline h-3.5 w-3.5 text-blue-700" />
                    {currentP49.reason}
                  </p>
                ) : (
                  <span className="text-xs text-slate-500">Bấm để xem giải thích quy luật</span>
                )}
                <button
                  type="button"
                  onClick={() => setP49Revealed((v) => !v)}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  {p49Revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {p49Revealed ? 'Ẩn mẹo' : 'Xem mẹo'}
                </button>
              </div>
            </div>
          </section>

          {/* Pages 50-53: 4 Rules Explorer + Consonant Cluster Table */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 50 – 53 · Hệ thống 4 Quy luật đặt dấu Trọng âm (&apos;)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  <strong>Quy luật #1:</strong> Chỉ đặt dấu (&apos;) vào âm được nhấn trọng âm. Chọn nhóm quy luật bên dưới để xem chi tiết:
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setP50RuleTab('r2_3')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    p50RuleTab === 'r2_3'
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #2 &amp; #3 (0 hoặc 1 phụ âm)
                </button>
                <button
                  type="button"
                  onClick={() => setP50RuleTab('r4_cluster')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    p50RuleTab === 'r4_cluster'
                      ? 'bg-emerald-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #4 · TH1 (Nhóm phụ âm)
                </button>
                <button
                  type="button"
                  onClick={() => setP50RuleTab('r4_non_cluster')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    p50RuleTab === 'r4_non_cluster'
                      ? 'bg-blue-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #4 · TH2 (Không phải nhóm)
                </button>
              </div>
            </div>

            {p50RuleTab === 'r2_3' && (
              <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <div className="text-xs font-bold text-blue-700 uppercase">
                    Quy luật #2 · KHÔNG có phụ âm đứng trước nguyên âm
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Đặt dấu <strong>(&apos;)</strong> ngay <strong>trước nguyên âm</strong> nhấn trọng âm.
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {P50_RULE2_EXAMPLES.map((ex) => (
                      <div key={ex.word} className="rounded-lg border border-slate-200 bg-white p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-base font-extrabold text-slate-900">
                            {ex.word}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakEnglish(ex.word, { accent })}
                            className="text-slate-500 hover:text-blue-700"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="font-ipa text-sm font-bold text-red-700">{ex.ipa}</div>
                        <p className="mt-1 text-[11px] text-slate-600">{ex.explain}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <div className="text-xs font-bold text-emerald-700 uppercase">
                    Quy luật #3 · Có 1 phụ âm đứng trước nguyên âm
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Đặt dấu <strong>(&apos;)</strong> ngay <strong>trước phụ âm đó</strong>.
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {P50_RULE3_EXAMPLES.map((ex) => (
                      <div key={ex.word} className="rounded-lg border border-slate-200 bg-white p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-base font-extrabold text-slate-900">
                            {ex.word}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakEnglish(ex.word, { accent })}
                            className="text-slate-500 hover:text-blue-700"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="font-ipa text-sm font-bold text-emerald-700">{ex.ipa}</div>
                        <p className="mt-1 text-[11px] text-slate-600">{ex.explain}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {p50RuleTab === 'r4_cluster' && (
              <div className="mt-5 space-y-5">
                {/* Consonant Cluster Quick Reference Table (Page 51) */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
                  <div className="text-xs font-bold text-emerald-800 uppercase">
                    Trang 51 · Bảng tra cứu NHÓM PHỤ ÂM (Consonant Clusters)
                  </div>
                  <p className="mt-1 text-xs text-slate-700">
                    Khi các phụ âm thuộc bảng này đi liền nhau → <strong>KHÔNG tách đôi</strong>, đặt dấu <strong>(&apos;) trước phụ âm ĐẦU TIÊN</strong> của nhóm!
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {P51_CONSONANT_CLUSTERS.map((row) => (
                      <div
                        key={row.groupLabel}
                        className="rounded-lg border border-emerald-200/80 bg-white p-3"
                      >
                        <div className="text-xs font-bold text-slate-900">{row.groupLabel}</div>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {row.clusters.map((cl) => (
                            <span
                              key={cl}
                              className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-bold text-emerald-800"
                            >
                              {cl}
                            </span>
                          ))}
                        </div>
                        <div className="mt-1.5 text-[11px] text-slate-500">{row.tip}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2-Consonant Cluster Examples (Page 51-52) */}
                <div>
                  <div className="text-xs font-bold text-slate-600 uppercase">
                    Nhóm 2 phụ âm (12 ví dụ Trang 51 – 52 · bấm để nghe)
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                    {P51_CLUSTER_2_EXAMPLES.map((ex) => (
                      <button
                        key={ex.word}
                        type="button"
                        onClick={() => speakEnglish(ex.word, { accent })}
                        className="flex flex-col rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-left hover:border-emerald-300 hover:bg-white"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-extrabold text-slate-900">
                            {ex.word}
                          </span>
                          <Volume2 className="h-3.5 w-3.5 text-slate-400" />
                        </div>
                        <span className="font-ipa text-xs font-bold text-emerald-700">
                          {ex.ipa}
                        </span>
                        <span className="mt-1 font-mono text-[11px] font-semibold text-blue-700">
                          {ex.clusterOrPair}
                        </span>
                        <span className="mt-0.5 text-[11px] text-slate-500">{ex.meaning}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3-Consonant Cluster Examples (Page 52) */}
                <div>
                  <div className="text-xs font-bold text-slate-600 uppercase">
                    Nhóm 3 phụ âm mở đầu bằng [s] (Trang 52)
                  </div>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {P52_CLUSTER_3_EXAMPLES.map((ex) => (
                      <button
                        key={ex.word}
                        type="button"
                        onClick={() => speakEnglish(ex.word, { accent })}
                        className="flex flex-col rounded-xl border border-emerald-200 bg-emerald-50/30 p-3.5 text-left hover:bg-white"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-base font-extrabold text-slate-900">
                            {ex.word}
                          </span>
                          <Volume2 className="h-3.5 w-3.5 text-emerald-700" />
                        </div>
                        <span className="font-ipa text-sm font-bold text-emerald-700">
                          {ex.ipa}
                        </span>
                        <span className="mt-1 text-xs text-slate-700">{ex.explain}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {p50RuleTab === 'r4_non_cluster' && (
              <div className="mt-5">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="text-xs font-bold text-blue-800 uppercase">
                    Trang 52 – 53 · Trường hợp 2: KHÔNG thuộc Nhóm phụ âm
                  </div>
                  <p className="mt-1 text-xs text-slate-700">
                    Khi 2 phụ âm đứng cạnh nhau <strong>không nằm trong bảng Nhóm phụ âm</strong> (ví dụ: <code>nv, mp, gz, ns, ks, lr</code>) → <strong>Tách đôi chúng ra</strong> và đặt dấu <strong>(&apos;) trước phụ âm THỨ HAI</strong>!
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {P52_NON_CLUSTER_EXAMPLES.map((ex) => (
                    <button
                      key={ex.word}
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="flex flex-col rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-left hover:border-blue-300 hover:bg-white"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {ex.word}
                        </span>
                        <Volume2 className="h-3.5 w-3.5 text-slate-400" />
                      </div>
                      <span className="font-ipa text-sm font-bold text-blue-700">{ex.ipa}</span>
                      <span className="mt-1.5 font-mono text-xs font-bold text-red-700">
                        {ex.clusterOrPair}
                      </span>
                      <span className="mt-1 text-xs text-slate-600">{ex.explain}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Interactive Mini-Lab: Drop the stress mark (') in the exact slot */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Thực hành nhanh Bài 9 · Tự tay thả dấu Trọng âm (&apos;) đúng khe
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Bấm vào một ô <strong>+ &apos;</strong> giữa các âm để đặt dấu trọng âm cho từ bên dưới.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {P50_STRESS_PLACEMENT_DRILL.map((d, idx) => (
                  <button
                    key={d.word}
                    type="button"
                    onClick={() => {
                      setP50DrillIdx(idx);
                      setP50PickedSlot(null);
                    }}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                      idx === p50DrillIdx
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {d.word}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-display text-2xl font-extrabold text-slate-900">
                    {currentP50Drill.word}
                  </span>
                  <span className="ml-2 text-xs font-medium text-slate-500">
                    — {currentP50Drill.meaning}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(currentP50Drill.word, { accent })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe mẫu
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                <span className="font-ipa text-xl font-bold text-slate-400">/</span>
                {currentP50Drill.chunks.map((chunk, idx) => {
                  const isDot = chunk === '.';
                  const pickedHere = p50PickedSlot === idx;
                  const isRightSlot = idx === currentP50Drill.correctSlot;
                  return (
                    <div key={idx} className="inline-flex items-center gap-1">
                      {!isDot && (
                        <button
                          type="button"
                          onClick={() => setP50PickedSlot(idx)}
                          className={`inline-flex h-9 min-w-[26px] items-center justify-center rounded-md border text-xs font-extrabold transition-all ${
                            pickedHere
                              ? isRightSlot
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-red-600 bg-red-600 text-white'
                              : p50PickedSlot !== null && isRightSlot
                              ? 'border-emerald-500 bg-emerald-100 text-emerald-800'
                              : 'border-dashed border-slate-300 bg-white text-slate-400 hover:border-blue-500 hover:text-blue-700'
                          }`}
                          title="Đặt dấu trọng âm ở đây"
                        >
                          {pickedHere || (p50PickedSlot !== null && isRightSlot) ? "'" : '+'}
                        </button>
                      )}
                      <span
                        className={`rounded-lg px-2 py-1 font-ipa text-lg font-bold ${
                          isDot
                            ? 'text-slate-400'
                            : 'border border-slate-200 bg-white text-slate-900'
                        }`}
                      >
                        {chunk}
                      </span>
                    </div>
                  );
                })}
                <span className="font-ipa text-xl font-bold text-slate-400">/</span>
              </div>

              {p50PickedSlot !== null && (
                <div
                  className={`mt-4 rounded-xl border p-3.5 text-xs ${
                    p50PickedSlot === currentP50Drill.correctSlot
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-red-200 bg-red-50 text-red-900'
                  }`}
                >
                  <div className="font-bold">
                    {p50PickedSlot === currentP50Drill.correctSlot
                      ? `Chính xác! Đáp án chuẩn: ${currentP50Drill.finalIpa}`
                      : `Chưa đúng khe! Đáp án chuẩn là ${currentP50Drill.finalIpa}`}
                  </div>
                  <div className="mt-1 font-semibold">{currentP50Drill.ruleLabel}</div>
                  <p className="mt-0.5 leading-relaxed">{currentP50Drill.explanation}</p>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 54 – 58: BÀI 10 · QUY LUẬT TÁCH ÂM (.)             */}
      {/* ================================================================= */}
      {activeChapter === 'p54_58' && (
        <div className="space-y-6">
          {/* Page 54-55: Single-syllable Vietnamese vs Multi-syllable English */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
              <div className="text-xs font-bold text-blue-700 uppercase">
                Trang 54 – 55 · Vì sao phải biết Tách âm (.) trong tiếng Anh?
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                  <div className="text-xs font-bold text-slate-700">Tiếng Việt (Đơn âm)</div>
                  <p className="mt-1 text-xs text-slate-600">
                    Mỗi từ là 1 tiếng tách rời hoàn chỉnh:
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {['Tôi', 'là', 'một', 'học', 'sinh'].map((w) => (
                      <span
                        key={w}
                        className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-bold text-slate-900"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-800">Tiếng Anh (Đa âm)</span>
                    <button
                      type="button"
                      onClick={() => speakEnglish('I am a student', { accent })}
                      className="text-blue-700 hover:text-blue-900"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    1 từ có thể nối liền nhiều âm tiết:
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="rounded border border-slate-200 bg-white px-2 py-1 font-semibold">
                      I <span className="font-ipa text-blue-700">/aɪ/</span>
                    </span>
                    <span className="rounded border border-slate-200 bg-white px-2 py-1 font-semibold">
                      am <span className="font-ipa text-blue-700">/æm/</span>
                    </span>
                    <span className="rounded border border-slate-200 bg-white px-2 py-1 font-semibold">
                      a <span className="font-ipa text-blue-700">/ə/</span>
                    </span>
                    <span className="rounded border border-blue-300 bg-white px-2.5 py-1 font-bold text-slate-900">
                      student <span className="font-ipa text-red-700">/'stjuː.dənt/</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 lg:col-span-5">
              <div className="text-xs font-bold text-emerald-800 uppercase">
                Trang 55 · Quy tắc ký hiệu tách âm tiết
              </div>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-800">
                <li className="rounded-lg bg-white p-2.5 border border-emerald-200/70">
                  <strong>1. Trước âm NHẤN trọng âm:</strong> Tách âm bằng chính dấu trọng âm{' '}
                  <span className="font-ipa font-extrabold text-red-700">(&apos;)</span> — không thêm dấu chấm.
                </li>
                <li className="rounded-lg bg-white p-2.5 border border-emerald-200/70">
                  <strong>2. Trước âm KHÔNG nhấn trọng âm:</strong> Tách âm bằng dấu chấm{' '}
                  <span className="font-ipa font-extrabold text-blue-700">(.)</span>.
                </li>
              </ul>
            </div>
          </section>

          {/* Pages 55-57: 2 Syllable-Splitting Rules Interactive Tabs */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 55 – 57 · 2 Quy luật Tách âm (giống hệt logic Bài 9!)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Nhìn số lượng phụ âm nằm giữa 2 nguyên âm để đặt dấu chấm (.) chuẩn xác không cần từ điển.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setP55RuleTab('rule1')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    p55RuleTab === 'rule1'
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #1 · 1 phụ âm giữa
                </button>
                <button
                  type="button"
                  onClick={() => setP55RuleTab('rule2_cluster')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    p55RuleTab === 'rule2_cluster'
                      ? 'bg-emerald-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #2 · Nhóm phụ âm
                </button>
                <button
                  type="button"
                  onClick={() => setP55RuleTab('rule2_non')}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                    p55RuleTab === 'rule2_non'
                      ? 'bg-blue-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #2 · Không phải nhóm
                </button>
              </div>
            </div>

            <div className="mt-4">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs font-medium text-slate-700">
                {p55RuleTab === 'rule1' && (
                  <>
                    <strong>Quy luật #1:</strong> Có <strong>1 phụ âm</strong> đứng giữa 2 nguyên âm → Đặt dấu <strong>(.)</strong> hoặc <strong>(&apos;)</strong> ngay <strong>trước phụ âm đó</strong> (phụ âm đi theo âm tiết sau).
                  </>
                )}
                {p55RuleTab === 'rule2_cluster' && (
                  <>
                    <strong>Quy luật #2 (TH1 — Thuộc Nhóm phụ âm):</strong> Có 2+ phụ âm thuộc bảng Nhóm phụ âm → Đặt dấu <strong>(.)</strong> hoặc <strong>(&apos;)</strong> <strong>trước phụ âm đầu tiên</strong> của nhóm!
                  </>
                )}
                {p55RuleTab === 'rule2_non' && (
                  <>
                    <strong>Quy luật #2 (TH2 — Không thuộc Nhóm phụ âm):</strong> Hai phụ âm không đi liền thành nhóm → Tách đôi, đặt dấu <strong>(.)</strong> hoặc <strong>(&apos;)</strong> <strong>trước phụ âm thứ hai</strong>!
                  </>
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {(p55RuleTab === 'rule1'
                  ? P55_SPLIT_RULE1_EXAMPLES
                  : p55RuleTab === 'rule2_cluster'
                  ? P56_SPLIT_CLUSTER_EXAMPLES
                  : P57_SPLIT_NON_CLUSTER_EXAMPLES
                ).map((ex) => (
                  <div
                    key={ex.word}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {ex.word}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakEnglish(ex.word, { accent })}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-blue-700"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="font-ipa text-sm font-bold text-blue-700">{ex.ipa}</div>
                      <div className="mt-2 text-xs font-semibold text-emerald-700">{ex.focus}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{ex.explain}</p>
                    </div>
                    <div className="mt-2 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                      Nghĩa: {ex.meaning}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Page 58: Interactive Dot-Splitter Exercise (7 Exact Book Words) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="max-w-3xl">
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 58 · Thực hành tương tác: Tự đặt dấu chấm (.) tách âm cho 7 từ trong bài
                </div>
                <p className="mt-1.5 text-sm leading-relaxed font-medium text-slate-800">
                  “{P58_PASSAGE.en}”
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{P58_PASSAGE.vi}</p>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(P58_PASSAGE.en, { accent })}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Volume2 className="h-3.5 w-3.5 text-blue-700" />
                Nghe đoạn văn
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {P58_SPLIT_DRILL.map((item, idx) => (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => handleSelectP58Word(idx)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                    idx === p58WordIdx
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {idx + 1}. {item.word}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-display text-2xl font-extrabold text-slate-900">
                    {currentP58Word.word}
                  </span>
                  <span className="ml-2.5 font-ipa text-sm text-slate-500">
                    Chưa tách: {currentP58Word.rawIpa}
                  </span>
                  <span className="ml-2 text-xs text-slate-500">({currentP58Word.meaning})</span>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(currentP58Word.word, { accent })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe từ
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-600">
                Bấm vào khe <strong>+</strong> giữa các âm để thả dấu chấm <strong>(.)</strong> tách âm tiết (bấm lại để gỡ):
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <span className="font-ipa text-2xl font-bold text-slate-400">/</span>
                {currentP58Word.chunks.map((ch, idx) => {
                  const hasGapAfter = idx < currentP58Word.chunks.length - 1;
                  const gapPicked = p58Gaps.includes(idx);
                  const gapCorrect = currentP58Word.correctGaps.includes(idx);

                  let gapBtnStyle =
                    'border-dashed border-slate-300 bg-white text-slate-400 hover:border-blue-500 hover:text-blue-700';
                  if (gapPicked && !p58Checked) {
                    gapBtnStyle = 'border-blue-600 bg-blue-600 text-white';
                  } else if (p58Checked) {
                    if (gapPicked && gapCorrect) {
                      gapBtnStyle = 'border-emerald-600 bg-emerald-600 text-white';
                    } else if (gapPicked && !gapCorrect) {
                      gapBtnStyle = 'border-red-600 bg-red-600 text-white';
                    } else if (!gapPicked && gapCorrect) {
                      gapBtnStyle = 'border-emerald-500 bg-emerald-100 text-emerald-800';
                    }
                  }

                  return (
                    <div key={idx} className="inline-flex items-center gap-1.5">
                      <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-ipa text-lg font-bold text-slate-900">
                        {ch}
                      </span>
                      {hasGapAfter && (
                        <button
                          type="button"
                          onClick={() => handleToggleP58Gap(idx)}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-md border text-sm font-extrabold transition-all ${gapBtnStyle}`}
                          title="Đặt hoặc gỡ dấu chấm tách âm"
                        >
                          {gapPicked || (p58Checked && gapCorrect) ? '·' : '+'}
                        </button>
                      )}
                    </div>
                  );
                })}
                <span className="font-ipa text-2xl font-bold text-slate-400">/</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setP58Checked(true)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Kiểm tra tách âm
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setP58Gaps([...currentP58Word.correctGaps]);
                      setP58Checked(true);
                    }}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100"
                  >
                    Xem đáp án chuẩn
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setP58Gaps([]);
                      setP58Checked(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                </div>

                {p58Checked && (
                  <div
                    className={`flex items-center gap-1.5 text-xs font-bold ${
                      p58IsExact ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {p58IsExact ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                    Đáp án chuẩn: <span className="font-ipa">{currentP58Word.targetIpa}</span>
                  </div>
                )}
              </div>

              {p58Checked && (
                <p className="mt-3 rounded-lg border border-blue-200 bg-blue-50/60 px-3.5 py-2.5 text-xs text-slate-700">
                  <strong>Giải thích:</strong> {currentP58Word.explanation}
                </p>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 59 – 62: PHẦN II · BÀI 11 · [a] KHÔNG NHẤN        */}
      {/* ================================================================= */}
      {activeChapter === 'p59_62' && (
        <div className="space-y-6">
          {/* Page 59-60 Part II Opening Banner + Canada vs Canadian Visual Contrast */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6 lg:col-span-7">
              <div className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                Trang 59 – 60 · Khởi đầu PHẦN II
              </div>
              <h3 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
                Quy luật Nhận dạng Âm KHÔNG nhấn trọng âm
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Từ Phần II trở đi, bạn sẽ biết cách nhìn mặt chữ nguyên âm{' '}
                <strong className="text-white">[a, e, i, o, u]</strong> không nhấn trọng âm để viết ngay phiên âm chuẩn không cần tra từ điển. Mở đầu bằng{' '}
                <strong className="text-amber-300">Bài 11: Nguyên âm [a] không nhấn trọng âm</strong>.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                  <div className="font-ipa text-lg font-extrabold text-sky-300">/ə/</div>
                  <div className="mt-0.5 font-semibold text-white">Quy tắc chung</div>
                  <div className="text-[11px] text-slate-400">Đọc như [ờ]</div>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                  <div className="font-ipa text-lg font-extrabold text-amber-300">/æ/</div>
                  <div className="mt-0.5 font-semibold text-white">Gặp cụm [ac]</div>
                  <div className="text-[11px] text-slate-400">Thêm dấu huyền</div>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                  <div className="font-ipa text-lg font-extrabold text-emerald-300">/eɪ/</div>
                  <div className="mt-0.5 font-semibold text-white">Một số từ riêng</div>
                  <div className="text-[11px] text-slate-400">Thêm dấu huyền</div>
                </div>
              </div>
            </div>

            {/* Super memorable side-by-side: Canada vs Canadian */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
              <div>
                <div className="text-xs font-bold text-blue-700 uppercase">
                  Mẹo nhớ ngay · Cùng gốc chữ [a] nhưng đổi vị trí trọng âm!
                </div>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                    <div>
                      <div className="font-display text-base font-extrabold text-slate-900">
                        Ca<span className="text-sky-700">na</span>
                        <span className="text-sky-700">da</span>
                      </div>
                      <div className="font-ipa text-xs font-bold text-blue-700">
                        /&apos;kæ.n<span className="text-sky-700 underline">ə</span>.d
                        <span className="text-sky-700 underline">ə</span>/
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-600">
                        Nhấn [ca] → 2 chữ [a] sau thành <strong>/ə/</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish('Canada', { accent })}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                    <div>
                      <div className="font-display text-base font-extrabold text-slate-900">
                        <span className="text-sky-700">Ca</span>nadian
                      </div>
                      <div className="font-ipa text-xs font-bold text-blue-700">
                        /k<span className="text-sky-700 underline">ə</span>&apos;neɪ.di.ən/
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-600">
                        Nhấn [na] → [ca] đầu từ thành <strong>/ə/</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish('Canadian', { accent })}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-slate-500">
                Bí quyết: Hễ chữ <strong>[a]</strong> mất trọng âm, đa số lập tức biến thành âm{' '}
                <strong className="font-ipa text-sky-700">/ə/</strong> nhẹ nhàng!
              </p>
            </div>
          </section>

          {/* Pages 60-62: 3 Rules Interactive Explorer */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 60 – 62 · 3 Quy luật đọc [a] KHÔNG nhấn trọng âm
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Chọn từng quy luật để xem bảng từ chuẩn sách và bấm nghe phát âm.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setP60RuleTab('schwa')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    p60RuleTab === 'schwa'
                      ? 'bg-sky-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #1: [a] → /ə/ (Chính)
                </button>
                <button
                  type="button"
                  onClick={() => setP60RuleTab('ae')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    p60RuleTab === 'ae'
                      ? 'bg-amber-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #2: [ac] → /æ/
                </button>
                <button
                  type="button"
                  onClick={() => setP60RuleTab('ei')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    p60RuleTab === 'ei'
                      ? 'bg-emerald-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #3: [a] → /eɪ/
                </button>
              </div>
            </div>

            <div className="mt-4">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs text-slate-700">
                {p60RuleTab === 'schwa' && (
                  <>
                    <strong>Quy luật #1 (Phổ biến nhất):</strong> Chữ <strong>[a]</strong> không nhấn trọng âm viết phiên âm là <strong className="font-ipa text-sky-700">/ə/</strong> — đọc nhẹ như chữ <strong>[ờ]</strong> của tiếng Việt.
                  </>
                )}
                {p60RuleTab === 'ae' && (
                  <>
                    <strong>Quy luật #2:</strong> Một số ít từ có cụm <strong>[ac]</strong> trong âm không nhấn trọng âm thì viết phiên âm là <strong className="font-ipa text-amber-700">/æk/</strong>. Khi đọc nhớ <strong>thêm dấu huyền</strong> vào /æ/!
                  </>
                )}
                {p60RuleTab === 'ei' && (
                  <>
                    <strong>Quy luật #3:</strong> Một số từ đặc biệt có <strong>[a]</strong> không nhấn viết phiên âm là <strong className="font-ipa text-emerald-700">/eɪ/</strong>. Vì không nhấn trọng âm nên khi đọc nhớ <strong>thêm dấu huyền</strong> vào /eɪ/!
                  </>
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {(p60RuleTab === 'schwa'
                  ? P60_RULE1_SCHWA_A
                  : p60RuleTab === 'ae'
                  ? P61_RULE2_AE_A
                  : P62_RULE3_EI_A
                ).map((ex) => (
                  <div
                    key={ex.word}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg font-extrabold text-slate-900">
                          {ex.word}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakEnglish(ex.word, { accent })}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-700"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="font-ipa text-sm font-bold text-blue-700">{ex.ipa}</div>
                      <div className="mt-2 space-y-1 text-xs text-slate-600">
                        <div>• {ex.stressedPart}</div>
                        <div>
                          • {ex.unstressedAPart} →{' '}
                          <strong className="font-ipa text-red-700">{ex.ipaOfA}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 border-t border-slate-100 pt-2.5 text-xs">
                      <div className="font-semibold text-slate-800">
                        Đọc: <span className="text-emerald-700">{ex.vietGuide}</span>
                      </div>
                      <div className="text-[11px] text-slate-500">{ex.meaning}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Page 62: Interactive Practice Table (6 Book Words + 2 Bonus Review Words) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 62 · Thực hành tương tác: Chọn phiên âm đúng của chữ [a] không nhấn
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  6 từ chuẩn bảng Trang 62 + 2 câu ôn nhanh Quy luật #2 &amp; #3. Chọn đáp án cho từng từ:
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {p62Score}/{P62_PRACTICE_ITEMS.length} từ
                </span>
                <button
                  type="button"
                  onClick={() => setP62ShowExplain((v) => !v)}
                  className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100"
                >
                  {p62ShowExplain ? 'Ẩn giải thích' : 'Xem giải thích'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const filled: Record<string, '/ə/' | '/æ/' | '/eɪ/'> = {};
                    P62_PRACTICE_ITEMS.forEach((it) => {
                      filled[it.word] = it.correctIpa;
                    });
                    setP62Answers(filled);
                    setP62ShowExplain(true);
                  }}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Điền đáp án
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setP62Answers({ amaze: '/ə/' });
                    setP62ShowExplain(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {P62_PRACTICE_ITEMS.map((item) => {
                const chosen = p62Answers[item.word];
                const isRight = chosen === item.correctIpa;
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
                          <div className="font-ipa text-xs font-semibold text-blue-700">
                            {item.ipa}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(item.word, { accent })}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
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
                          <span>Âm [a] nhẹ:</span>
                          <span className="font-semibold text-sky-700">{item.aPartLabel}</span>
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-1.5">
                        {(['/ə/', '/æ/', '/eɪ/'] as const).map((opt) => {
                          const selected = chosen === opt;
                          let cls =
                            'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                          if (selected && opt === item.correctIpa) {
                            cls = 'border-emerald-600 bg-emerald-600 text-white';
                          } else if (selected && opt !== item.correctIpa) {
                            cls = 'border-red-500 bg-red-600 text-white';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setP62Answers((prev) => ({ ...prev, [item.word]: opt }))
                              }
                              className={`rounded-lg border py-1.5 font-ipa text-xs font-bold transition-colors ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-3 border-t border-slate-200/70 pt-2 text-[11px] text-slate-600">
                      {p62ShowExplain || chosen ? (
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
        </div>
      )}

      {/* Bottom Prev / Next Chapter Bar */}
      <div className="flex items-center justify-between border-t border-slate-200 pt-5">
        <button
          type="button"
          disabled={chapterIdx <= 0}
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_42_62[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/5)
        </span>

        {chapterIdx < CHAPTERS_42_62.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_42_62[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Chặng tiếp ({CHAPTERS_42_62[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenPages63To83}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Học tiếp Trang 63 – 83 (Bài 12 – Bài 16)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
