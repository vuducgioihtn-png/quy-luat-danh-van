import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS, QuizMode, QuizQuestion } from '../data/quizData';
import { Accent, speakEnglish } from '../utils/speech';

interface PracticeQuizViewProps {
  accent: Accent;
  bestScore: number;
  onUpdateBestScore: (pct: number) => void;
  onDecodeWord: (word: string) => void;
}

type ModeFilter = 'all' | QuizMode;

const MODE_LABELS: { id: ModeFilter; label: string; desc: string }[] = [
  { id: 'all', label: 'Tổng hợp tất cả', desc: '20 câu trải đều 4 kỹ năng cốt lõi' },
  { id: 'pair', label: 'Cặp từ dễ nhầm', desc: 'apple/maple, coding/nodding, additive/addictive' },
  { id: 'stress', label: 'Tìm Trọng âm (\')', desc: 'Xác định âm tiết nhấn qua dấu hiệu đuôi' },
  { id: 'phoneme', label: 'Nguyên âm & Phụ âm', desc: 'Sơ đồ [s, x, ch, c, t] & mẹo Sài Gòn City' },
  { id: 'tone', label: 'Ghép Dấu Tiếng Việt', desc: 'Sắc · Huyền · Ngang · Kéo dài (Bài 6–7)' },
];

export default function PracticeQuizView({
  accent,
  bestScore,
  onUpdateBestScore,
  onDecodeWord,
}: PracticeQuizViewProps) {
  const [mode, setMode] = useState<ModeFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [missed, setMissed] = useState<QuizQuestion[]>([]);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    if (mode === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.mode === mode);
  }, [mode]);

  const activeQ = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === activeQ?.correctId;

  const resetQuiz = (nextMode: ModeFilter = mode) => {
    setMode(nextMode);
    setCurrentIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setStreak(0);
    setMissed([]);
    setFinished(false);
  };

  const handleChoose = (optionId: string) => {
    if (isAnswered || !activeQ) return;
    setSelectedOption(optionId);
    if (optionId === activeQ.correctId) {
      setCorrectCount((c) => c + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
      setMissed((prev) => [...prev, activeQ]);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      const pct = Math.round((correctCount / questions.length) * 100);
      if (pct > bestScore) {
        onUpdateBestScore(pct);
      }
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Luyện tập phản xạ · Kiểm tra Quy luật
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
            Phòng Luyện Tập Đánh Vần
          </h1>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
          <span className="inline-flex items-center gap-1.5 text-amber-700">
            <Flame className="h-4 w-4" />
            Chuỗi đúng: <strong className="font-mono tabular-nums">{streak}</strong>
          </span>
          <span className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-700">
            <Award className="h-4 w-4" />
            Kỷ lục: <strong className="font-mono tabular-nums">{bestScore}%</strong>
          </span>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {MODE_LABELS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => resetQuiz(item.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              mode === item.id
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Quiz Arena or Summary */}
      {finished ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-bold text-emerald-700 uppercase">
                Hoàn thành lượt luyện tập
              </div>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                {correctCount} / {questions.length} câu đúng (
                {Math.round((correctCount / questions.length) * 100)}%)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {correctCount === questions.length
                  ? 'Xuất sắc! Bạn đã nắm chắc quy luật đánh vần của phần này.'
                  : 'Xem lại các câu nhầm bên dưới để ghi nhớ chắc chắn quy luật nhé.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => resetQuiz(mode)}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" />
              Làm lại bài này
            </button>
          </div>

          {missed.length > 0 && (
            <div className="mt-6">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Ôn lại {missed.length} quy luật vừa nhầm:
              </h3>
              <div className="mt-3 space-y-3">
                {missed.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-amber-200 bg-amber-50/50 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-base font-bold text-slate-900">
                          {q.word}
                          {q.compareWord ? ` vs ${q.compareWord}` : ''}
                        </span>
                        <span className="font-ipa text-xs font-semibold text-blue-700">
                          {q.ipa}
                        </span>
                        <span className="text-xs text-slate-500">· {q.ruleRef}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => speakEnglish(q.word, { accent })}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDecodeWord(q.word)}
                          className="text-xs font-semibold text-blue-700 hover:underline"
                        >
                          Giải mã →
                        </button>
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{q.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        activeQ && (
          <div className="rounded-2xl border border-slate-200 bg-white">
            {/* Progress Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <span className="font-mono text-xs font-bold text-slate-600 tabular-nums">
                CÂU {currentIndex + 1} / {questions.length}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Đúng: <strong className="text-emerald-700 tabular-nums">{correctCount}</strong>
              </span>
            </div>

            <div className="h-1 w-full bg-slate-100">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>

            <div className="p-6">
              {/* Target Word Display */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div>
                  <p className="text-sm font-medium text-slate-600">{activeQ.prompt}</p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-3">
                    <span className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
                      {activeQ.word}
                    </span>
                    {activeQ.compareWord && (
                      <>
                        <span className="text-sm font-semibold text-slate-400">vs</span>
                        <span className="font-display text-3xl font-extrabold tracking-tight text-slate-700">
                          {activeQ.compareWord}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakEnglish(activeQ.word, { accent })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700"
                  >
                    <Volume2 className="h-4 w-4 text-blue-700" />
                    Nghe "{activeQ.word}"
                  </button>
                  {activeQ.compareWord && (
                    <button
                      type="button"
                      onClick={() => speakEnglish(activeQ.compareWord!, { accent })}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700"
                    >
                      <Volume2 className="h-4 w-4 text-emerald-700" />
                      Nghe "{activeQ.compareWord}"
                    </button>
                  )}
                </div>
              </div>

              {/* Options Grid */}
              <div
                className={`mt-5 grid gap-3 ${
                  activeQ.mode === 'stress'
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {activeQ.options.map((opt) => {
                  const chosen = selectedOption === opt.id;
                  const right = opt.id === activeQ.correctId;

                  let style =
                    'border-slate-200 bg-white text-slate-900 hover:border-blue-400 hover:bg-blue-50/40';
                  if (isAnswered) {
                    if (right) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                    } else if (chosen && !right) {
                      style = 'border-red-500 bg-red-50 text-red-950';
                    } else {
                      style = 'border-slate-100 bg-slate-50/50 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleChoose(opt.id)}
                      className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${style}`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-bold">{opt.label}</span>
                        {isAnswered && right && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {isAnswered && chosen && !right && (
                          <XCircle className="h-4 w-4 shrink-0 text-red-600" />
                        )}
                      </div>
                      {opt.sublabel && (
                        <span className="mt-1 font-ipa text-xs text-slate-500">{opt.sublabel}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Rule Feedback Panel */}
              {isAnswered && (
                <div
                  className={`mt-5 rounded-xl border p-4 ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : 'border-red-200 bg-red-50/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {isCorrect ? (
                        <span className="text-emerald-800">✓ CHÍNH XÁC!</span>
                      ) : (
                        <span className="text-red-800">✕ CHƯA ĐÚNG RỒI</span>
                      )}
                      <span className="text-slate-300">·</span>
                      <span className="font-ipa text-blue-800">{activeQ.ipa}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-xs font-semibold text-slate-600">
                        {activeQ.ruleRef}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      {currentIndex + 1 >= questions.length ? 'Xem kết quả' : 'Câu tiếp theo'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-800">
                    {activeQ.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        )
      )}
    </div>
  );
}
