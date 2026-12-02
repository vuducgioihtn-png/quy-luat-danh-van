import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Layers,
  RotateCcw,
  Search,
  Volume2,
} from 'lucide-react';
import {
  analyzeEnglishWord,
  PRESET_DECODER_WORDS,
  WordAnalysis,
} from '../data/wordAnalyzer';
import { Accent, speakEnglish } from '../utils/speech';
import SyllablePitchVisual from './SyllablePitchVisual';

interface WordDecoderLabProps {
  initialWord: string;
  accent: Accent;
  onChangeAccent: (accent: Accent) => void;
}

const STEP_STYLE: Record<
  'red' | 'blue' | 'emerald' | 'amber',
  { border: string; bg: string; label: string; badge: string }
> = {
  red: {
    border: 'border-red-200',
    bg: 'bg-red-50/60',
    label: 'text-red-700',
    badge: 'bg-red-600 text-white',
  },
  blue: {
    border: 'border-sky-200',
    bg: 'bg-sky-50/60',
    label: 'text-sky-700',
    badge: 'bg-sky-600 text-white',
  },
  emerald: {
    border: 'border-emerald-200',
    bg: 'bg-emerald-50/60',
    label: 'text-emerald-700',
    badge: 'bg-emerald-600 text-white',
  },
  amber: {
    border: 'border-amber-200',
    bg: 'bg-amber-50/60',
    label: 'text-amber-700',
    badge: 'bg-amber-600 text-white',
  },
};

export default function WordDecoderLab({
  initialWord,
  accent,
  onChangeAccent,
}: WordDecoderLabProps) {
  const [inputText, setInputText] = useState(initialWord || 'addictive');
  const [analysis, setAnalysis] = useState<WordAnalysis>(() =>
    analyzeEnglishWord(initialWord || 'addictive')
  );
  const [visibleSteps, setVisibleSteps] = useState<number>(4);

  useEffect(() => {
    if (initialWord) {
      setInputText(initialWord);
      setAnalysis(analyzeEnglishWord(initialWord));
      setVisibleSteps(4);
    }
  }, [initialWord]);

  const runAnalysis = (target: string, startStepByStep = false) => {
    const clean = target.trim();
    if (!clean) return;
    setInputText(clean);
    setAnalysis(analyzeEnglishWord(clean));
    setVisibleSteps(startStepByStep ? 1 : 4);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runAnalysis(inputText, false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Phòng thực hành tương tác · 4 Bước Đánh Vần
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
            Phòng Giải Mã Từ Tiếng Anh
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Chọn từ mẫu trong sách hoặc gõ bất kỳ từ tiếng Anh nào để tách trọng âm, nguyên âm, phụ
            âm biến đổi và ghép dấu Tiếng Việt.
          </p>
        </div>

        <div className="inline-flex shrink-0 self-start rounded-lg border border-slate-200 bg-white p-0.5 md:self-end">
          <button
            type="button"
            onClick={() => onChangeAccent('en-GB')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
              accent === 'en-GB' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            UK
          </button>
          <button
            type="button"
            onClick={() => onChangeAccent('en-US')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
              accent === 'en-US' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            US
          </button>
        </div>
      </div>

      {/* Two-Zone Sandbox */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT CONTROL PANEL (4 cols): Search + Preset Book Words */}
        <aside className="space-y-5 lg:col-span-4">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <label
              htmlFor="word-decoder-input"
              className="block font-display text-sm font-bold text-slate-900"
            >
              Nhập từ tiếng Anh muốn giải mã
            </label>
            <div className="relative mt-2.5">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="word-decoder-input"
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="VD: creation, additive, library, computer..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-4 pl-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="mt-3 flex gap-2">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Phân tích ngay
              </button>
              <button
                type="button"
                onClick={() => runAnalysis(inputText, true)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                title="Mở từng bước một để tự suy luận"
              >
                Mở từng bước
              </button>
            </div>
          </form>

          {/* Curated Showcase Words from the Book */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-900">
                Từ kinh điển trong sách ({PRESET_DECODER_WORDS.length})
              </h2>
              <span className="text-[11px] font-medium text-slate-500">Chuẩn IPA</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {PRESET_DECODER_WORDS.map((word) => {
                const isSelected = analysis.word === word;
                return (
                  <button
                    key={word}
                    type="button"
                    onClick={() => runAnalysis(word, false)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-blue-700 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* RIGHT INTERACTIVE STAGE (8 cols): Visual Decoding Workbench */}
        <main className="space-y-5 lg:col-span-8">
          {/* Word Banner + Audio + Pitch Contour */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-500">
                  <span className={analysis.source === 'curated' ? 'text-emerald-700' : 'text-blue-700'}>
                    {analysis.source === 'curated'
                      ? '✓ PHÂN TÍCH CHUẨN THEO SÁCH'
                      : '◆ PHÂN TÍCH TỰ ĐỘNG THEO QUY LUẬT'}
                  </span>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span>{analysis.syllables.length} âm tiết</span>
                </div>

                <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    {analysis.word}
                  </h2>
                  <span className="font-ipa text-lg font-semibold text-blue-700 sm:text-xl">
                    {analysis.ipa}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{analysis.meaning}</p>
              </div>

              {/* Audio Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakEnglish(analysis.word, { accent })}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Volume2 className="h-4 w-4" />
                  Nghe chuẩn
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish(analysis.word, { accent, slow: true })}
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Nghe chậm 0.6x
                </button>
              </div>
            </div>

            {/* Pitch Contour Wave */}
            <div className="mt-5 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-700">
                  Biểu đồ Cao độ &amp; Ghép Dấu Tiếng Việt
                </span>
                <span className="font-semibold text-red-700">
                  Đọc ghép: {analysis.vietnameseReading}
                </span>
              </div>
              <SyllablePitchVisual syllables={analysis.syllables} />
            </div>
          </div>

          {/* Step-by-Step Controller Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <Layers className="h-4 w-4 text-blue-700" />
              <span>Quy trình giải mã 4 bước ({visibleSteps}/4 bước đang mở)</span>
            </div>
            <div className="flex items-center gap-2">
              {visibleSteps < 4 ? (
                <button
                  type="button"
                  onClick={() => setVisibleSteps((s) => Math.min(4, s + 1))}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Mở bước {visibleSteps + 1}
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setVisibleSteps(1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Tự kiểm tra từng bước
                </button>
              )}
              {visibleSteps < 4 && (
                <button
                  type="button"
                  onClick={() => setVisibleSteps(4)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Hiện cả 4
                </button>
              )}
            </div>
          </div>

          {/* 4-Step Breakdown Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {analysis.steps.slice(0, visibleSteps).map((step) => {
              const st = STEP_STYLE[step.tone];
              return (
                <div
                  key={step.stepNumber}
                  className={`rounded-2xl border p-5 ${st.border} ${st.bg}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-md font-mono text-xs font-bold ${st.badge}`}
                      >
                        {step.stepNumber}
                      </span>
                      <span className={`text-xs font-bold uppercase ${st.label}`}>
                        {step.title}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-700">
                      {step.highlightLetters}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-bold text-slate-900">{step.summary}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{step.detail}</p>
                </div>
              );
            })}
          </div>

          {visibleSteps < 4 && (
            <button
              type="button"
              onClick={() => setVisibleSteps((s) => Math.min(4, s + 1))}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-blue-300 bg-blue-50/40 py-3 text-xs font-bold text-blue-800 hover:bg-blue-50"
            >
              <span>Tiếp tục khám phá Bước {visibleSteps + 1}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </main>
      </div>
    </div>
  );
}
