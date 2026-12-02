import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  BOOK_HIGHLIGHTS_P1_2,
  DIAGNOSTIC_PAIRS_P11_12,
  ELEPHANT_BREAKDOWN_P19,
  ENGLISH_ALPHABET_P16,
  EXTRA_4_ENGLISH_LETTERS,
  FIVE_BENEFITS_IPA_P20,
  FOUR_RESULTS_P14,
  INTERACTIVE_EXERCISE_P18,
  ROBOT_MAPPER_P20,
  SAMPLE_WORDS_P17,
  SENTENCE_RED_WORDS_P11,
  SPECIAL_Y_GROUPS_P17,
  THREE_LEARNING_METHODS_P13,
  TOC_PARTS_P3_9,
  VIET_LETTER_TABLE_P19,
  VIET_ONLY_ACCENTED,
  VIETNAMESE_ALPHABET_P16,
  VOWELS_5,
  WORKED_EXAMPLES_P18,
} from '../data/pages1To20Data';
import { Accent, speakEnglish } from '../utils/speech';
import SyllablePitchVisual from './SyllablePitchVisual';
import { AppTab } from './Navbar';

interface Pages1To20ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages21To41: () => void;
}

type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5';
type AlphabetFilter = 'new4' | 'vowels' | 'special_y' | 'consonants';

const CHAPTERS: { id: ChapterId; pages: string; shortTitle: string; fullTitle: string }[] = [
  {
    id: 'ch1',
    pages: 'Trang 1 – 10',
    shortTitle: 'Giới thiệu & Mục lục',
    fullTitle: 'Tổng quan sách & Bản đồ 13 Phần (163 Bài học)',
  },
  {
    id: 'ch2',
    pages: 'Trang 11 – 14',
    shortTitle: 'Thử thách & 3 Cách học',
    fullTitle: 'Thử thách 90% người học hay sai & 3 Cách học Tiếng Anh',
  },
  {
    id: 'ch3',
    pages: 'Trang 15 – 17',
    shortTitle: 'Bài 1 · Thành phần từ',
    fullTitle: 'Bài học 1: Bảng chữ cái Việt–Anh, Nguyên âm, Phụ âm & Bí mật chữ [y]',
  },
  {
    id: 'ch4',
    pages: 'Trang 18',
    shortTitle: 'Thực hành Bài 1',
    fullTitle: 'Thực hành tương tác Trang 18: Tự tách Nguyên âm & Phụ âm 8 từ mẫu',
  },
  {
    id: 'ch5',
    pages: 'Trang 19 – 20',
    shortTitle: 'Bài 2 · Từ & Phiên âm',
    fullTitle: 'Bài học 2: Vì sao "robot" không đọc là "rô bốt" & 5 Tác dụng của Phiên âm',
  },
];

export default function Pages1To20View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages21To41,
}: Pages1To20ViewProps) {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('ch2');

  // Chặng 2 states (Trang 11–14)
  const [pairIdx, setPairIdx] = useState(0);
  const [showPairIpa, setShowPairIpa] = useState(true);
  const [activeRedWord, setActiveRedWord] = useState(SENTENCE_RED_WORDS_P11[0]);

  // Chặng 3 states (Trang 15–17)
  const [alphaFilter, setAlphaFilter] = useState<AlphabetFilter>('new4');
  const [activeYGroup, setActiveYGroup] = useState<'start' | 'middle' | 'end'>('start');

  // Chặng 4 states (Trang 18 interactive letter classifier)
  const [exWordIdx, setExWordIdx] = useState(0);
  const [selectedRoles, setSelectedRoles] = useState<Record<number, 'vowel' | 'consonant'>>({});
  const [checkedExercise, setCheckedExercise] = useState(false);

  // Chặng 5 states (Trang 19–20)
  const [showVietTable, setShowVietTable] = useState(false);
  const [activeRobotIdx, setActiveRobotIdx] = useState(1); // Highlight first 'o' by default

  const chapterIndex = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS[chapterIndex];
  const isChapterDone = completedChapters.includes(activeChapter);

  const currentPair = DIAGNOSTIC_PAIRS_P11_12[pairIdx];
  const currentYData =
    SPECIAL_Y_GROUPS_P17.find((g) => g.id === activeYGroup) || SPECIAL_Y_GROUPS_P17[0];
  const currentExWord = INTERACTIVE_EXERCISE_P18[exWordIdx];

  const handleSelectExWord = (idx: number) => {
    setExWordIdx(idx);
    setSelectedRoles({});
    setCheckedExercise(false);
  };

  const handleToggleLetterRole = (letterIndex: number) => {
    if (checkedExercise) return;
    setSelectedRoles((prev) => {
      const current = prev[letterIndex];
      if (!current) return { ...prev, [letterIndex]: 'vowel' };
      if (current === 'vowel') return { ...prev, [letterIndex]: 'consonant' };
      const next = { ...prev };
      delete next[letterIndex];
      return next;
    });
  };

  const handleAutoFillExercise = () => {
    const filled: Record<number, 'vowel' | 'consonant'> = {};
    currentExWord.letters.forEach((l, i) => {
      if (l.role !== 'ignore') filled[i] = l.role;
    });
    setSelectedRoles(filled);
    setCheckedExercise(true);
  };

  const evaluateExercise = () => {
    let correct = 0;
    let total = 0;
    currentExWord.letters.forEach((l, i) => {
      if (l.role === 'ignore') return;
      total += 1;
      if (selectedRoles[i] === l.role) correct += 1;
    });
    return { correct, total, allRight: correct === total };
  };

  const exResult = evaluateExercise();

  const goToChapter = (id: ChapterId) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 5-Stage Interactive Page Stepper (Trang 1 -> Trang 20) */}
      <nav
        aria-label="Chọn chặng từ Trang 1 đến Trang 20"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5"
      >
        {CHAPTERS.map((ch, idx) => {
          const active = ch.id === activeChapter;
          const done = completedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => goToChapter(ch.id)}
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
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      active ? 'text-slate-400' : 'text-slate-400'
                    }`}
                  >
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

      {/* Active Chapter Title Bar + Mark Mastered */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4">
        <div>
          <div className="text-xs font-semibold text-slate-500">
            <span className="text-red-700">{currentChapter.pages}</span>
            <span className="mx-1.5 text-slate-300">·</span>
            <span>Chặng {chapterIndex + 1} / 5</span>
          </div>
          <h2 className="mt-0.5 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
            {currentChapter.fullTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
            isChapterDone
              ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isChapterDone ? 'Đã hiểu chắc chặng này' : 'Đánh dấu đã hiểu'}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1 · TRANG 1 – 10: GIỚI THIỆU SÁCH & MỤC LỤC 13 PHẦN          */}
      {/* ================================================================= */}
      {activeChapter === 'ch1' && (
        <div className="space-y-6">
          {/* Book Core Highlights (Trang bìa & tr. 1-2) */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {BOOK_HIGHLIGHTS_P1_2.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="font-mono text-xs font-bold text-red-700">ĐIỂM {item.num}</div>
                <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </section>

          {/* Interactive 13-Part Book Roadmap (Trang 3 – 9) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Bản đồ Mục lục toàn sách (Trang 3 – 9 · 163 Bài học)
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Bấm vào bất kỳ phần nào để nhảy thẳng tới bài học tương ứng trong Lộ trình 13 Phần
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('curriculum')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Mở toàn bộ Lộ trình
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {TOC_PARTS_P3_9.map((part) => (
                <button
                  key={part.roman}
                  type="button"
                  onClick={() => onNavigate('curriculum', part.lessonId)}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-blue-700">
                      {part.roman} · {part.lessons}
                    </div>
                    <div className="mt-0.5 truncate text-sm font-bold text-slate-900 group-hover:text-blue-800">
                      {part.title}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-mono text-xs font-semibold text-slate-500">
                      {part.page}
                    </div>
                    <ArrowRight className="ml-auto mt-0.5 h-3.5 w-3.5 text-slate-400 group-hover:text-blue-700" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 11 – 14: THỬ THÁCH MỞ ĐẦU & 3 CÁCH HỌC            */}
      {/* ================================================================= */}
      {activeChapter === 'ch2' && (
        <div className="space-y-6">
          {/* Interactive 3 Diagnostic Pairs (Trang 11 – 12) */}
          <section className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 11 – 12 · Thực tế hơn 90% người học đang nói sai
                </div>
                <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                  Thử thách 3 Cặp từ đối chiếu kinh điển
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowPairIpa((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                {showPairIpa ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showPairIpa ? 'Ẩn đáp án để tự thử sức' : 'Hiện đáp án & quy luật'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3">
              {DIAGNOSTIC_PAIRS_P11_12.map((pair, idx) => (
                <button
                  key={pair.id}
                  type="button"
                  onClick={() => setPairIdx(idx)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    idx === pairIdx
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {pair.label}
                </button>
              ))}
            </div>

            <div className="p-5">
              <p className="mb-4 text-sm font-medium text-slate-700">{currentPair.question}</p>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {[currentPair.left, currentPair.right].map((item, idx) => (
                  <div
                    key={item.word}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-display text-2xl font-extrabold text-slate-900">
                            {item.word}
                          </div>
                          {showPairIpa ? (
                            <div className="mt-0.5 font-ipa text-base font-semibold text-blue-700">
                              {item.ipa}
                            </div>
                          ) : (
                            <div className="mt-1 text-xs text-slate-400">
                              Hãy tự đọc to rồi bấm loa kiểm tra!
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.word, { accent })}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                            title="Nghe chuẩn"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.word, { accent, slow: true })}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-[11px] font-bold text-slate-600 hover:border-blue-300 hover:text-blue-700"
                          >
                            0.6x
                          </button>
                        </div>
                      </div>

                      {showPairIpa && (
                        <>
                          <div className="mt-3 text-xs font-semibold text-slate-700">
                            <span className={idx === 0 ? 'text-red-700' : 'text-emerald-700'}>
                              {idx === 0 ? '● TỪ 1' : '● TỪ 2'}
                            </span>
                            <span className="mx-1.5 text-slate-300">·</span>
                            <span>{item.rule}</span>
                          </div>
                          <div className="mt-3 rounded-lg border border-slate-100 bg-white p-2.5">
                            <SyllablePitchVisual syllables={item.syllables} compact />
                          </div>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onDecodeWord(item.word)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      Giải mã 4 bước từ "{item.word}" →
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-950 sm:flex-row sm:items-center">
                <div>
                  <strong className="text-amber-800">★ CẢNH BÁO TỪ SÁCH (TRANG 12): </strong>
                  {currentPair.warningText}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('curriculum', currentPair.lessonId)}
                  className="shrink-0 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Xem bài học quy luật →
                </button>
              </div>
            </div>
          </section>

          {/* Interactive 6-Red-Word Sentence (Trang 11) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Thử thách đọc câu cuối Trang 11 (6 từ màu đỏ)
                </h3>
                <p className="text-xs text-slate-500">
                  Bạn tự tin nói đúng hết 6 từ màu đỏ này không? Bấm vào từng từ để kiểm chứng ngay!
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(
                    'Does your family usually have dinner together? Yes. My mom always prepares delicious meals for us.',
                    { accent }
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Volume2 className="h-3.5 w-3.5 text-blue-700" />
                Nghe cả câu mẫu
              </button>
            </div>

            <p className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 text-base leading-loose text-slate-700 sm:text-lg">
              “Does your{' '}
              {SENTENCE_RED_WORDS_P11.slice(0, 2).map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setActiveRedWord(w);
                    speakEnglish(w.word, { accent });
                  }}
                  className={`mx-1 rounded-md px-2 py-0.5 font-bold transition-colors ${
                    activeRedWord.word === w.word
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {w.word}
                </button>
              ))}{' '}
              have dinner{' '}
              {SENTENCE_RED_WORDS_P11.slice(2, 3).map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setActiveRedWord(w);
                    speakEnglish(w.word, { accent });
                  }}
                  className={`mx-1 rounded-md px-2 py-0.5 font-bold transition-colors ${
                    activeRedWord.word === w.word
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {w.word}
                </button>
              ))}
              ? Yes. My mom{' '}
              {SENTENCE_RED_WORDS_P11.slice(3, 6).map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setActiveRedWord(w);
                    speakEnglish(w.word, { accent });
                  }}
                  className={`mx-1 rounded-md px-2 py-0.5 font-bold transition-colors ${
                    activeRedWord.word === w.word
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {w.word}
                </button>
              ))}{' '}
              meals for us.”
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-display font-extrabold text-slate-900">
                  {activeRedWord.word}
                </span>
                <span className="font-ipa font-semibold text-blue-700">{activeRedWord.ipa}</span>
                <span className="text-slate-300">·</span>
                <span className="font-semibold text-red-700">Dấu: {activeRedWord.viet}</span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-600">{activeRedWord.rule}</span>
              </div>
              <button
                type="button"
                onClick={() => onDecodeWord(activeRedWord.decodeKey)}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Phân tích 4 bước →
              </button>
            </div>
          </section>

          {/* 3 Ways to Learn & 4 Results (Trang 13 – 14) */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
              <div className="text-xs font-bold text-blue-700 uppercase">
                Trang 13 · Làm cách nào để đọc đúng, nói chuẩn Tiếng Anh?
              </div>
              <div className="mt-3 space-y-3">
                {THREE_LEARNING_METHODS_P13.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-xl border p-4 ${
                      m.recommended
                        ? 'border-emerald-300 bg-emerald-50/70'
                        : 'border-slate-200 bg-slate-50/60'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-bold uppercase ${
                        m.recommended ? 'text-emerald-800' : 'text-slate-500'
                      }`}
                    >
                      {m.recommended ? '✓ ' : '○ '}
                      {m.badge}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold text-slate-900">
                      {m.title}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{m.verdict}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white lg:col-span-5">
              <div className="text-xs font-bold text-blue-300 uppercase">
                Trang 14 · 4 Kết quả bạn đạt được
              </div>
              <div className="mt-4 space-y-3.5">
                {FOUR_RESULTS_P14.map((res, i) => (
                  <div key={res.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 font-mono text-xs font-bold text-emerald-300">
                      {i + 1}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">{res.label}</div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{res.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 15 – 17: BÀI 1 — THÀNH PHẦN CỦA TỪ & CHỮ [Y]       */}
      {/* ================================================================= */}
      {activeChapter === 'ch3' && (
        <div className="space-y-6">
          {/* 3 Guiding Questions from Page 16 */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-800 uppercase">
              <HelpCircle className="h-4 w-4" />
              3 Câu hỏi mở đầu Bài 1 (Trang 16)
            </div>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <div className="rounded-lg border border-blue-100 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800">
                1. Từ tiếng Anh gồm những thành phần nào?
              </div>
              <div className="rounded-lg border border-blue-100 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800">
                2. Nguyên âm gồm các âm nào?
              </div>
              <div className="rounded-lg border border-blue-100 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800">
                3. Phụ âm gồm các âm nào? (Và chữ [y] là gì?)
              </div>
            </div>
          </div>

          {/* Interactive Alphabet Comparator (Trang 16) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  So sánh trực quan Bảng chữ cái Tiếng Việt (29) vs Tiếng Anh (26) — Trang 16
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Bấm các bộ lọc màu bên phải để nhìn rõ ngay sự khác biệt và thành phần của từ!
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'new4', label: '4 chữ mới [f, j, z, w]' },
                    { id: 'vowels', label: '5 Nguyên âm [a,e,i,o,u]' },
                    { id: 'special_y', label: 'Chữ đặc biệt [y]' },
                    { id: 'consonants', label: '20 Phụ âm' },
                  ] as { id: AlphabetFilter; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAlphaFilter(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      alphaFilter === tab.id
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {/* Vietnamese 29 letters */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">Bảng chữ cái Tiếng Việt (29 chữ)</span>
                  <span className="text-slate-500">Chữ có dấu: ă, â, đ, ê, ô, ơ, ư</span>
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {VIETNAMESE_ALPHABET_P16.map((ch) => {
                    const isVietOnly = VIET_ONLY_ACCENTED.includes(ch);
                    return (
                      <div
                        key={ch}
                        className={`flex h-10 items-center justify-center rounded-lg border text-sm font-bold ${
                          alphaFilter === 'new4' && isVietOnly
                            ? 'border-slate-300 bg-slate-200/70 text-slate-500 line-through'
                            : 'border-slate-200 bg-white text-slate-800'
                        }`}
                        title={isVietOnly ? 'Không có trong bảng chữ cái Tiếng Anh' : ch}
                      >
                        {ch}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* English 26 letters */}
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">
                    Bảng chữ cái Tiếng Anh (26 chữ · bấm để nghe)
                  </span>
                  <span className="font-semibold text-blue-700">
                    {alphaFilter === 'new4' && '★ Thêm 4 chữ: f, j, z, w'}
                    {alphaFilter === 'vowels' && '▲ 5 Nguyên âm: a, e, i, o, u'}
                    {alphaFilter === 'special_y' && '◆ [y]: Vừa nguyên âm vừa phụ âm'}
                    {alphaFilter === 'consonants' && '● 20 Phụ âm chuẩn'}
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {ENGLISH_ALPHABET_P16.map((ch) => {
                    const isNew4 = EXTRA_4_ENGLISH_LETTERS.includes(ch);
                    const isVowel = VOWELS_5.includes(ch);
                    const isY = ch === 'y';
                    const isCons = !isVowel && !isY;

                    let style = 'border-slate-200 bg-white text-slate-500';
                    if (alphaFilter === 'new4' && isNew4) {
                      style = 'border-amber-500 bg-amber-500 text-white shadow-sm';
                    } else if (alphaFilter === 'vowels' && isVowel) {
                      style = 'border-red-600 bg-red-600 text-white shadow-sm';
                    } else if (alphaFilter === 'special_y' && isY) {
                      style = 'border-sky-600 bg-sky-600 text-white shadow-sm';
                    } else if (alphaFilter === 'consonants' && isCons) {
                      style = 'border-emerald-600 bg-emerald-600 text-white shadow-sm';
                    }

                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => speakEnglish(ch, { accent })}
                        className={`flex h-10 items-center justify-center rounded-lg border text-sm font-extrabold transition-all hover:scale-105 ${style}`}
                      >
                        {ch}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs font-medium text-emerald-950">
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-700" />
              <span>
                <strong>Ghi nhớ siêu nhanh (Trang 16–17):</strong> Tiếng Anh bỏ 7 chữ có dấu của Tiếng Việt, thêm đúng 4 chữ{' '}
                <strong className="font-mono text-amber-800">[f, j, z, w]</strong>. Từ vựng gồm 2 thành phần:{' '}
                <strong className="text-red-700">5 Nguyên âm [a, e, i, o, u]</strong> (mẹo nhớ: "Uể Oải"),{' '}
                <strong className="text-emerald-800">20 Phụ âm</strong> và chữ đặc biệt{' '}
                <strong className="text-sky-800">[y]</strong>!
              </span>
            </div>
          </section>

          {/* Interactive [y] Special Case Explorer (Trang 17) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-sky-700 uppercase">
                  Trang 17 · Trường hợp đặc biệt [y]
                </div>
                <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                  Chữ [y] vừa là Nguyên âm, vừa là Phụ âm — Phụ thuộc vào vị trí!
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {SPECIAL_Y_GROUPS_P17.map((grp) => (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => setActiveYGroup(grp.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      activeYGroup === grp.id
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {grp.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span
                  className={`font-bold ${
                    currentYData.tone === 'blue'
                      ? 'text-sky-700'
                      : currentYData.tone === 'red'
                      ? 'text-red-700'
                      : 'text-emerald-700'
                  }`}
                >
                  ● {currentYData.role}
                </span>
                <span className="text-slate-300">·</span>
                <span className="font-ipa font-bold text-slate-900">
                  Phiên âm: {currentYData.ipaResult}
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-600">{currentYData.description}</span>
              </div>

              {/* 3 Exact Book Examples with Highlighted Letter [y] */}
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {currentYData.examples.map((ex) => (
                  <div
                    key={ex.word}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
                          {ex.word.split('').map((c, idx) => (
                            <span
                              key={idx}
                              className={
                                idx === ex.yIndex
                                  ? currentYData.tone === 'blue'
                                    ? 'rounded bg-sky-100 px-1 text-sky-700'
                                    : currentYData.tone === 'red'
                                    ? 'rounded bg-red-100 px-1 text-red-700'
                                    : 'rounded bg-emerald-100 px-1 text-emerald-700'
                                  : ''
                              }
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                        <div className="mt-1 font-ipa text-sm font-semibold text-blue-700">
                          {ex.ipa}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.word, { accent })}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                        title={`Nghe từ ${ex.word}`}
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 text-xs text-slate-600">{ex.meaning}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 8 Sample Words Strip from Top of Page 17 */}
            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="text-xs font-bold text-slate-500 uppercase">
                8 Từ mẫu đầu Trang 17 (bấm để nghe phát âm)
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SAMPLE_WORDS_P17.map((w) => (
                  <button
                    key={w.word}
                    type="button"
                    onClick={() => speakEnglish(w.word, { accent })}
                    className="flex flex-col rounded-xl border border-slate-200 bg-white p-3 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-slate-900">{w.word}</span>
                      <Volume2 className="h-3.5 w-3.5 text-slate-400" />
                    </div>
                    <span className="font-ipa text-xs text-blue-700">{w.ipa}</span>
                    <span className="mt-1 text-[11px] text-slate-500">
                      NÂ: <strong className="text-red-700">{w.vowels}</strong> · PA:{' '}
                      <strong className="text-emerald-700">{w.consonants}</strong>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 18: THỰC HÀNH TƯƠNG TÁC BÀI 1                      */}
      {/* ================================================================= */}
      {activeChapter === 'ch4' && (
        <div className="space-y-6">
          {/* Part 1 Worked Examples from Top of Page 18 */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-bold text-blue-700 uppercase">
              Trang 18 · Phần 1: Nhận biết mẫu 2 thành phần của từ vựng
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {WORKED_EXAMPLES_P18.map((item) => (
                <div
                  key={item.word}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold text-slate-900">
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
                  <div className="font-ipa text-xs font-semibold text-blue-700">{item.ipa}</div>
                  <div className="mt-2.5 space-y-1 border-t border-slate-200 pt-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Nguyên âm:</span>
                      <span className="font-mono font-bold text-red-700">{item.vowels}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Phụ âm:</span>
                      <span className="font-mono font-bold text-emerald-700">
                        {item.consonants}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Part 2 Interactive Hands-On Exercise (8 words from Page 18) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 18 · Phần 2: Thực hành tương tác trực tiếp
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                  “How to plan for a successful future — I really want to make it in life, but I don&apos;t know how!”
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Cách để lên kế hoạch cho một tương lai thành công: “Tôi thật sự muốn đạt được thành công trong cuộc sống, nhưng tôi không biết phải làm thế nào!”
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(
                    "How to plan for a successful future. I really want to make it in life, but I don't know how!",
                    { accent }
                  )
                }
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Volume2 className="h-3.5 w-3.5 text-blue-700" />
                Nghe cả câu
              </button>
            </div>

            {/* 8 Word Selector Buttons */}
            <div className="mt-4 flex flex-wrap gap-2">
              {INTERACTIVE_EXERCISE_P18.map((w, idx) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => handleSelectExWord(idx)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    idx === exWordIdx
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {idx + 1}. {w.word}
                </button>
              ))}
            </div>

            {/* Interactive Letter Classification Sandbox */}
            <div className="mt-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    Từ {exWordIdx + 1}/8 · Nghĩa: <strong className="text-slate-800">{currentExWord.meaning}</strong>
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    Bấm vào từng ô chữ cái bên dưới để phân loại:{' '}
                    <strong className="text-red-700">1 lần = Nguyên âm (Đỏ)</strong> ·{' '}
                    <strong className="text-emerald-700">2 lần = Phụ âm (Xanh)</strong> · 3 lần = Bỏ chọn.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(currentExWord.word, { accent })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5 text-blue-700" />
                  Nghe "{currentExWord.word}"
                </button>
              </div>

              {/* Clickable Letter Tiles */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                {currentExWord.letters.map((item, idx) => {
                  if (item.role === 'ignore') {
                    return (
                      <span
                        key={idx}
                        className="px-1 font-display text-3xl font-extrabold text-slate-400"
                      >
                        {item.char}
                      </span>
                    );
                  }
                  const picked = selectedRoles[idx];
                  const isCorrectTile = checkedExercise && picked === item.role;
                  const isWrongTile = checkedExercise && picked !== item.role;

                  let tileStyle =
                    'border-slate-300 bg-white text-slate-900 hover:border-blue-400';
                  if (picked === 'vowel') {
                    tileStyle = 'border-red-500 bg-red-50 text-red-900';
                  } else if (picked === 'consonant') {
                    tileStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleToggleLetterRole(idx)}
                      className={`relative flex min-w-[64px] flex-col items-center rounded-xl border-2 px-3 py-3 transition-all ${tileStyle}`}
                    >
                      <span className="font-display text-2xl font-extrabold">{item.char}</span>
                      <span className="mt-1 text-[10px] font-bold uppercase">
                        {picked === 'vowel'
                          ? '▲ NGUYÊN ÂM'
                          : picked === 'consonant'
                          ? '● PHỤ ÂM'
                          : 'Bấm chọn'}
                      </span>
                      {checkedExercise && (
                        <span className="mt-1">
                          {isCorrectTile ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          ) : isWrongTile ? (
                            <XCircle className="h-4 w-4 text-red-600" />
                          ) : null}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {!checkedExercise ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setCheckedExercise(true)}
                      className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      Kiểm tra kết quả
                    </button>
                    <button
                      type="button"
                      onClick={handleAutoFillExercise}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Xem đáp án chuẩn
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRoles({});
                        setCheckedExercise(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Làm lại từ này
                    </button>
                    {exWordIdx < INTERACTIVE_EXERCISE_P18.length - 1 && (
                      <button
                        type="button"
                        onClick={() => handleSelectExWord(exWordIdx + 1)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800"
                      >
                        Sang từ tiếp theo ({INTERACTIVE_EXERCISE_P18[exWordIdx + 1].word})
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Validation Feedback */}
              {checkedExercise && (
                <div
                  className={`mt-5 rounded-xl border p-4 text-sm ${
                    exResult.allRight
                      ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
                      : 'border-amber-200 bg-amber-50/80 text-amber-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 font-bold">
                    <span>
                      {exResult.allRight
                        ? `✓ CHÍNH XÁC TUYỆT ĐỐI (${exResult.correct}/${exResult.total} chữ)!`
                        : `Đúng ${exResult.correct}/${exResult.total} chữ — Xem đáp án chuẩn:`}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="font-ipa text-blue-800">{currentExWord.ipa}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs">
                    <span>
                      Nguyên âm:{' '}
                      <strong className="font-mono text-red-700">
                        [{currentExWord.expectedVowels}]
                      </strong>
                    </span>
                    <span>
                      Phụ âm:{' '}
                      <strong className="font-mono text-emerald-800">
                        [{currentExWord.expectedConsonants}]
                      </strong>
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-700">{currentExWord.tip}</p>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 19 – 20: BÀI 2 — TỪ VỰNG, PHIÊN ÂM & ROBOT         */}
      {/* ================================================================= */}
      {activeChapter === 'ch5' && (
        <div className="space-y-6">
          {/* Page 19: Vietnamese vs English side-by-side */}
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Vietnamese Side */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-emerald-700 uppercase">
                  Trang 19 · Tiếng Việt: Chữ viết = Cách phát âm
                </div>
                <button
                  type="button"
                  onClick={() => setShowVietTable((v) => !v)}
                  className="text-xs font-semibold text-blue-700 hover:underline"
                >
                  {showVietTable ? 'Ẩn bảng mẫu' : 'Xem bảng 8 chữ mẫu'}
                </button>
              </div>

              <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-[#F8FAFC]">
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-slate-500">Chữ viết</span>
                  <span className="font-display text-base font-extrabold text-slate-900">
                    con voi
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-slate-500">Phiên âm</span>
                  <span className="font-semibold text-emerald-700">con voi</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-slate-500">Cách phát âm</span>
                  <span className="font-semibold text-emerald-700">con voi (giống hệt!)</span>
                </div>
              </div>

              {showVietTable && (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-3 py-2">Chữ viết</th>
                        <th className="px-3 py-2">Tên chữ</th>
                        <th className="px-3 py-2">Cách phát âm</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {VIET_LETTER_TABLE_P19.map((row) => (
                        <tr key={row.stt}>
                          <td className="px-3 py-1.5 font-bold text-slate-900">{row.letter}</td>
                          <td className="px-3 py-1.5 text-slate-600">{row.name}</td>
                          <td className="px-3 py-1.5 font-semibold text-emerald-700">
                            {row.sound}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* English Side (elephant) */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trang 19 · Tiếng Anh: Chữ viết ≠ Cách phát âm
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish('elephant', { accent })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5 text-blue-700" />
                  Nghe "elephant"
                </button>
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-2xl font-extrabold text-slate-900">
                    elephant
                  </span>
                  <span className="font-ipa text-lg font-bold text-blue-700">/ˈe.lɪ.fənt/</span>
                </div>

                <div className="mt-3 space-y-2">
                  {ELEPHANT_BREAKDOWN_P19.map((part) => (
                    <div
                      key={part.chunk}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                    >
                      <span className="shrink-0 font-mono font-bold text-red-700">
                        [{part.chunk}] → {part.ipa}
                      </span>
                      <span className="text-slate-600">{part.explain}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Page 20: Interactive ROBOT Letter-to-Phoneme Mapper + Right vs Wrong */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700 uppercase">
                  Trang 20 · Chữ viết dùng để VIẾT · Phiên âm dùng để NÓI
                </div>
                <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
                  Ví dụ kinh điển: Vì sao &ldquo;robot&rdquo; KHÔNG đọc là &ldquo;rô bốt&rdquo;?
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Bấm vào từng chữ cái của từ robot bên dưới để thấy 2 chữ [o] biến hóa thành 2 âm hoàn toàn khác nhau!
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakEnglish('robot', { accent })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Volume2 className="h-4 w-4" />
                  Nghe chuẩn /ˈrəʊ.bət/
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish('robot', { accent, slow: true })}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  0.6x
                </button>
              </div>
            </div>

            {/* Interactive 5-Letter Grid */}
            <div className="mt-5 grid grid-cols-5 gap-2 sm:gap-3">
              {ROBOT_MAPPER_P20.map((cell, idx) => {
                const isSelected = idx === activeRobotIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveRobotIdx(idx)}
                    className={`flex flex-col items-center rounded-xl border-2 p-3 transition-all ${
                      isSelected
                        ? cell.changed
                          ? 'border-red-500 bg-red-50 shadow-sm'
                          : 'border-slate-900 bg-slate-100 shadow-sm'
                        : cell.changed
                        ? 'border-red-200 bg-red-50/40 hover:border-red-400'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span className="text-[10px] font-semibold text-slate-400 uppercase">
                      Mặt chữ
                    </span>
                    <span className="mt-0.5 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {cell.letter}
                    </span>
                    <span className="my-1 text-xs text-slate-400">↓</span>
                    <span
                      className={`font-ipa text-lg font-extrabold sm:text-xl ${
                        cell.changed ? 'text-red-700' : 'text-emerald-700'
                      }`}
                    >
                      /{cell.phoneme}/
                    </span>
                    <span
                      className={`mt-1 text-[10px] font-bold ${
                        cell.changed ? 'text-red-700' : 'text-emerald-700'
                      }`}
                    >
                      {cell.changed ? '★ BIẾN ĐỔI' : 'GIỮ NGUYÊN'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Letter Explanation */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-800">
              <strong className="font-mono text-blue-700">
                [{ROBOT_MAPPER_P20[activeRobotIdx].letter}] → /{ROBOT_MAPPER_P20[activeRobotIdx].phoneme}/:
              </strong>{' '}
              {ROBOT_MAPPER_P20[activeRobotIdx].note}
            </div>

            {/* Right vs Wrong Side-by-Side Table (Trang 20) */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-emerald-300 bg-emerald-50/70 p-4">
                <div>
                  <div className="text-xs font-bold text-emerald-800 uppercase">
                    ✓ ĐỌC THEO PHIÊN ÂM · ĐÚNG
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold text-slate-900">
                    robot → <span className="font-ipa text-emerald-800">/ˈrəʊ.bət/</span>
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-emerald-900">
                    Đọc ghép dấu: rấu - bợt
                  </div>
                </div>
                <CheckCircle2 className="h-8 w-8 shrink-0 text-emerald-600" />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-red-300 bg-red-50/70 p-4">
                <div>
                  <div className="text-xs font-bold text-red-800 uppercase">
                    ✕ ĐỌC THEO MẶT CHỮ · SAI
                  </div>
                  <div className="mt-1 font-display text-xl font-extrabold text-slate-900 line-through decoration-red-500">
                    robot → rô bốt
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-red-900">
                    Lỗi phổ biến khi ghép trực tiếp chữ [o] thành &ldquo;ô&rdquo; tiếng Việt
                  </div>
                </div>
                <XCircle className="h-8 w-8 shrink-0 text-red-600" />
              </div>
            </div>
          </section>

          {/* 5 Benefits of English Phonetics (Trang 20) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h3 className="font-display text-base font-bold text-slate-900">
              5 Tác dụng vàng của Phiên âm Tiếng Anh (Trang 20)
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {FIVE_BENEFITS_IPA_P20.map((b) => (
                <div
                  key={b.num}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 font-mono text-xs font-bold text-white">
                      {b.num}
                    </span>
                    <h4 className="font-display text-sm font-bold text-slate-900">{b.title}</h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{b.detail}</p>
                </div>
              ))}

              {/* CTA Card to continue to Page 21–41 */}
              <div className="flex flex-col justify-between rounded-xl border border-blue-200 bg-blue-50/70 p-4">
                <div>
                  <div className="text-xs font-bold text-blue-800 uppercase">
                    Tiếp nối ngay Trang 21 – 41
                  </div>
                  <h4 className="mt-1 font-display text-sm font-bold text-slate-900">
                    Sẵn sàng học Bài 3–7: Đếm âm tiết, Trọng âm &amp; Ghép Dấu Sắc–Huyền?
                  </h4>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onOpenPages21To41}
                    className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    Mở Trang 21 – 41 →
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('ipa')}
                    className="rounded-lg border border-blue-300 bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50"
                  >
                    Bảng 44 Âm IPA
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Bottom Prev / Next Chapter Bar */}
      <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
        <button
          type="button"
          disabled={chapterIndex <= 0}
          onClick={() => chapterIndex > 0 && goToChapter(CHAPTERS[chapterIndex - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIndex + 1}/5)
        </span>

        {chapterIndex < CHAPTERS.length - 1 ? (
          <button
            type="button"
            onClick={() => goToChapter(CHAPTERS[chapterIndex + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Chặng tiếp ({CHAPTERS[chapterIndex + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenPages21To41}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Học tiếp Trang 21 – 41 (Bài 3 – Bài 7)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
