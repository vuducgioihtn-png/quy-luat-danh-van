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
  B24_EXCEPTIONS,
  B24_MINDMAP,
  B24_TABLE1_4SYL,
  B24_TABLE2_3SYL,
  B25_EXCEPTIONS,
  B25_MINDMAP,
  B25_PRACTICE_WORDS,
  B26_EXCEPTIONS,
  B26_MINDMAP,
  B26_PRACTICE_WORDS,
  B26_STRESS_QUIZ,
  B27_MINDMAP,
  B27_PRACTICE_WORDS,
  B28_EXCEPTIONS,
  B28_MINDMAP,
  B28_PRACTICE_WORDS,
  B28_UNCHANGING_CONSONANTS,
  B29_MINDMAP,
  B29_TABLE1_ANGE,
  B29_TABLE2_AI_ING,
  CONSONANT_C_DIAGRAM,
  CONSONANT_G_DIAGRAM,
  CONSONANT_T_DIAGRAM,
  ConsonantDiagram,
  ExceptionWord105,
  MindmapBranch105,
  PracticeWord105,
} from '../data/pages105To125Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages105To125ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages126To146?: () => void;
}

type Chapter105Id =
  | 'p105_107'
  | 'p108_111'
  | 'p112_115'
  | 'p116_118'
  | 'p119_122'
  | 'p123_125';

const CHAPTERS_105_125: {
  id: Chapter105Id;
  pages: string;
  partLabel: string;
  shortTitle: string;
  fullTitle: string;
}[] = [
  {
    id: 'p105_107',
    pages: 'Trang 105 – 107',
    partLabel: 'Phần III · Bài 24',
    shortTitle: 'Bài 24 · aviator–alligator',
    fullTitle: 'Bài học 24: Quy luật đuôi [ator] & đọc [a] (aviator – alligator)',
  },
  {
    id: 'p108_111',
    pages: 'Trang 108 – 111',
    partLabel: 'Phần III · Bài 25',
    shortTitle: 'Bài 25 · reaction–creation',
    fullTitle: 'Bài học 25: Từ chứa [io] & Sơ đồ 3 cách đọc Phụ âm [t] (reaction – creation)',
  },
  {
    id: 'p112_115',
    pages: 'Trang 112 – 115',
    partLabel: 'Phần III · Bài 26',
    shortTitle: 'Bài 26 · available–container',
    fullTitle: 'Bài học 26: Trọng âm & cách đọc Nguyên âm đôi [ai] (available – container)',
  },
  {
    id: 'p116_118',
    pages: 'Trang 116 – 118',
    partLabel: 'Phần III · Bài 27',
    shortTitle: 'Bài 27 · facial–financial',
    fullTitle: 'Bài học 27: Từ chứa [ia] & Sơ đồ 4 cách đọc Phụ âm [c] (facial – financial)',
  },
  {
    id: 'p119_122',
    pages: 'Trang 119 – 122',
    partLabel: 'Phần III · Bài 28',
    shortTitle: 'Bài 28 · baker–backer',
    fullTitle: 'Bài học 28: Từ 2 âm tiết đuôi [er] & Phụ âm [b, k, c] (baker – backer)',
  },
  {
    id: 'p123_125',
    pages: 'Trang 123 – 125',
    partLabel: 'Phần III · Bài 29',
    shortTitle: 'Bài 29 · arrange–endanger',
    fullTitle: 'Bài học 29: Cụm [ange] & Sơ đồ nhận dạng Phụ âm [g] (arrange – endanger)',
  },
];

// =========================================================================
// REUSABLE BUILDING BLOCKS (Clean Hairline Borders, Zero-Pill Discipline)
// =========================================================================

interface ContrastSide {
  kicker: string;
  word: string;
  ipa: string;
  formula: string;
  reason: string;
  steps: string[];
  vietGuide: string;
  tone: 'blue' | 'red' | 'emerald';
}

function ContrastPairCard({
  pages,
  stressSummary,
  left,
  right,
  bottomNote,
  accent,
}: {
  pages: string;
  stressSummary: string;
  left: ContrastSide;
  right: ContrastSide;
  bottomNote?: { title: string; text: string };
  accent: Accent;
}) {
  const renderSide = (side: ContrastSide) => {
    const toneBox =
      side.tone === 'blue'
        ? 'border-blue-200 bg-blue-50/40'
        : side.tone === 'emerald'
        ? 'border-emerald-200 bg-emerald-50/40'
        : 'border-red-200 bg-red-50/40';
    const toneText =
      side.tone === 'blue'
        ? 'text-blue-700'
        : side.tone === 'emerald'
        ? 'text-emerald-700'
        : 'text-red-700';
    const toneBtn =
      side.tone === 'blue'
        ? 'bg-blue-700 hover:bg-blue-800'
        : side.tone === 'emerald'
        ? 'bg-emerald-700 hover:bg-emerald-800'
        : 'bg-red-700 hover:bg-red-800';
    const toneSlow =
      side.tone === 'blue'
        ? 'border-blue-200 text-blue-800 hover:bg-blue-50'
        : side.tone === 'emerald'
        ? 'border-emerald-200 text-emerald-800 hover:bg-emerald-50'
        : 'border-red-200 text-red-800 hover:bg-red-50';

    return (
      <div className={`rounded-xl border p-4 ${toneBox}`}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className={`text-xs font-bold ${toneText}`}>{side.kicker}</div>
            <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
              <span className="font-display text-3xl font-extrabold text-slate-900">
                {side.word}
              </span>
              <span className={`font-ipa text-lg font-bold ${toneText}`}>{side.ipa}</span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => speakEnglish(side.word, { accent })}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-white transition-colors ${toneBtn}`}
              title={`Nghe ${side.word}`}
            >
              <Volume2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => speakEnglish(side.word, { accent, slow: true })}
              className={`rounded-lg border bg-white px-2 py-1 text-[11px] font-bold transition-colors ${toneSlow}`}
            >
              0.6x
            </button>
          </div>
        </div>

        <div className="mt-2 font-mono text-xs font-bold text-slate-900">{side.formula}</div>
        <p className="mt-1 text-xs leading-relaxed text-slate-700">{side.reason}</p>

        {/* Book-style progressive syllable build-up ladder */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 pt-2.5 text-xs">
          <span className="text-[11px] font-semibold text-slate-500">Ghép vần:</span>
          {side.steps.map((st, idx) => (
            <span key={st} className="inline-flex items-center gap-1.5">
              <span className="font-ipa font-bold text-slate-900">{st}</span>
              {idx < side.steps.length - 1 && (
                <span className="text-slate-400" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          ))}
        </div>

        <div className="mt-1.5 text-xs text-slate-600">
          Mẹo đọc: <strong className={toneText}>{side.vietGuide}</strong>
        </div>
      </div>
    );
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-3.5">
        <div className="text-xs font-semibold text-slate-500">
          <span className="font-bold text-blue-700">{pages}</span>
          <span className="mx-1.5 text-slate-300">·</span>
          <span>Cặp từ đối chiếu cốt lõi</span>
        </div>
        <p className="mt-1 text-xs font-medium leading-relaxed text-slate-700">{stressSummary}</p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {renderSide(left)}
        {renderSide(right)}
      </div>

      {bottomNote && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 px-4 py-3 text-xs leading-relaxed text-slate-700">
          <strong className="text-emerald-800">{bottomNote.title}:</strong> {bottomNote.text}
        </div>
      )}
    </section>
  );
}

function MindmapAndExceptionsPanel({
  centerWord,
  branches,
  exceptions,
  accent,
  extraRightSlot,
}: {
  centerWord: string;
  branches: MindmapBranch105[];
  exceptions?: ExceptionWord105[];
  accent: Accent;
  extraRightSlot?: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6">
        <div className="text-xs font-bold text-slate-500">
          Sơ đồ tư duy 4 bước chuẩn sách · Từ khóa {centerWord}
        </div>

        <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex shrink-0 items-center justify-center rounded-xl bg-slate-900 px-4 py-3 font-display text-sm font-extrabold tracking-wide text-white">
            {centerWord}
          </div>
          <div className="flex-1 space-y-2">
            {branches.map((br) => {
              const cardTone =
                br.tone === 'red'
                  ? 'border-red-200 bg-red-50/40'
                  : br.tone === 'amber'
                  ? 'border-amber-200 bg-amber-50/40'
                  : br.tone === 'emerald'
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-blue-200 bg-blue-50/40';
              const labelTone =
                br.tone === 'red'
                  ? 'text-red-700'
                  : br.tone === 'amber'
                  ? 'text-amber-800'
                  : br.tone === 'emerald'
                  ? 'text-emerald-800'
                  : 'text-blue-700';
              return (
                <div key={br.step} className={`rounded-xl border px-3.5 py-2 text-xs ${cardTone}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">{br.step}</span>
                    <span className={`font-ipa font-bold ${labelTone}`}>{br.label}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-slate-700">{br.rule}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6">
        {extraRightSlot ? (
          extraRightSlot
        ) : exceptions && exceptions.length > 0 ? (
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Từ ngoại lệ chuẩn sách (bấm nghe để ghi nhớ)
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Các từ này không đi theo công thức thông thường — học sinh đọc to 3 lần để nhớ ngay:
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {exceptions.map((ex) => (
                <div
                  key={ex.word}
                  className="flex flex-col justify-between rounded-xl border border-amber-200 bg-amber-50/40 p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-display text-base font-extrabold text-slate-900">
                        {ex.word}
                      </div>
                      <div className="font-ipa text-sm font-bold text-red-700">{ex.ipa}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-white text-slate-700 hover:text-blue-700"
                      title={`Nghe ${ex.word}`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-2 border-t border-amber-200/70 pt-1.5 text-[11px] text-slate-700">
                    <div>{ex.note}</div>
                    <div className="mt-0.5 text-slate-500">Nghĩa: {ex.meaning}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ConsonantDecisionTreePanel({
  diagram,
  accent,
}: {
  diagram: ConsonantDiagram;
  accent: Accent;
}) {
  const [selectedBranchIdx, setSelectedBranchIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const activeBranch = diagram.branches[selectedBranchIdx];
  const score = diagram.quickCheck.filter((q) => answers[q.word] === q.correctIpa).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-semibold text-slate-500">
            <span className="font-bold text-emerald-700">{diagram.pageRef}</span>
            <span className="mx-1.5 text-slate-300">·</span>
            <span>Bản đồ phụ âm quan trọng</span>
          </div>
          <h3 className="mt-0.5 font-display text-base font-extrabold text-slate-900">
            {diagram.title}
          </h3>
          <p className="mt-1 text-xs text-slate-600">{diagram.summary}</p>
        </div>
      </div>

      {/* Interactive Branch Explorer */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-2 lg:col-span-5">
          {diagram.branches.map((br, idx) => {
            const active = idx === selectedBranchIdx;
            const activeTone =
              br.tone === 'red'
                ? 'border-red-500 bg-red-50/70 text-slate-900'
                : br.tone === 'amber'
                ? 'border-amber-500 bg-amber-50/70 text-slate-900'
                : br.tone === 'emerald'
                ? 'border-emerald-500 bg-emerald-50/70 text-slate-900'
                : 'border-blue-500 bg-blue-50/70 text-slate-900';
            const ipaColor =
              br.tone === 'red'
                ? 'text-red-700'
                : br.tone === 'amber'
                ? 'text-amber-800'
                : br.tone === 'emerald'
                ? 'text-emerald-700'
                : 'text-blue-700';

            return (
              <button
                key={br.ipa}
                type="button"
                onClick={() => setSelectedBranchIdx(idx)}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  active ? activeTone : 'border-slate-200 bg-[#F8FAFC] hover:bg-white'
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Nhánh {idx + 1} · {diagram.letter} đọc là{' '}
                    <span className={`font-ipa text-sm font-extrabold ${ipaColor}`}>{br.ipa}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600">{br.condition}</div>
                </div>
                <span className="shrink-0 text-[11px] font-semibold text-slate-400">
                  {active ? 'Đang xem' : 'Xem'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Branch Live Examples + Quick Check */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="text-xs font-bold text-slate-700">
              Ví dụ minh họa cho nhánh{' '}
              <span className="font-ipa text-blue-700">
                {diagram.letter} → {activeBranch.ipa}
              </span>{' '}
              ({activeBranch.condition})
            </div>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {activeBranch.examples.map((ex) => (
                <button
                  key={ex.word}
                  type="button"
                  onClick={() => speakEnglish(ex.word, { accent })}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-2.5 text-left transition-colors hover:border-blue-300"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-sm font-extrabold text-slate-900">
                      {ex.word}
                    </span>
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </div>
                  <div className="mt-0.5 font-ipa text-xs font-bold text-blue-700">{ex.ipa}</div>
                  <div className="mt-1 font-mono text-[10px] text-slate-500">{ex.highlight}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 4-Word Quick Check */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-900">
                Kiểm tra nhanh phụ âm {diagram.letter} (4 từ)
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  {score}/{diagram.quickCheck.length}
                </span>
                {Object.keys(answers).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setAnswers({})}
                    className="text-[11px] font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {diagram.quickCheck.map((q) => {
                const chosen = answers[q.word];
                const isRight = chosen === q.correctIpa;
                return (
                  <div
                    key={q.word}
                    className={`rounded-lg border p-2.5 text-xs ${
                      chosen
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-red-200 bg-red-50/40'
                        : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <strong className="font-display text-sm text-slate-900">{q.word}</strong>{' '}
                        <span className="text-[11px] text-slate-500">· {q.target}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(q.word, { accent })}
                        className="text-slate-400 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-2 flex gap-1.5">
                      {q.options.map((opt) => {
                        const selected = chosen === opt;
                        let cls = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                        if (selected && opt === q.correctIpa) {
                          cls = 'border-emerald-600 bg-emerald-600 text-white';
                        } else if (selected && opt !== q.correctIpa) {
                          cls = 'border-red-600 bg-red-600 text-white';
                        } else if (chosen && opt === q.correctIpa) {
                          cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setAnswers((prev) => ({ ...prev, [q.word]: opt }));
                              speakEnglish(q.word, { accent });
                            }}
                            className={`flex-1 rounded-md border py-1 font-ipa text-xs font-bold transition-colors ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {chosen && (
                      <div className="mt-1.5 text-[11px] text-slate-600">
                        <span className="font-ipa font-bold text-blue-700">{q.ipa}</span> —{' '}
                        {q.explain}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PracticeReflexTable({
  title,
  subtitle,
  words,
  tableLabels,
  accent,
  onDecodeWord,
}: {
  title: string;
  subtitle: string;
  words: PracticeWord105[];
  tableLabels: { id: 0 | 1 | 2 | 3; label: string }[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [activeTable, setActiveTable] = useState<0 | 1 | 2 | 3>(tableLabels[0].id);
  const [quizMode, setQuizMode] = useState(true);
  const [picks, setPicks] = useState<Record<string, '/eɪ/' | '/æ/'>>({});
  const [filterSound, setFilterSound] = useState<'all' | '/eɪ/' | '/æ/'>('all');

  const scopedWords = words.filter((w) => (activeTable === 0 ? true : w.table === activeTable));
  const visibleWords = quizMode
    ? scopedWords
    : scopedWords.filter((w) => (filterSound === 'all' ? true : w.sound === filterSound));

  const answeredInScope = scopedWords.filter((w) => Boolean(picks[w.word])).length;
  const correctInScope = scopedWords.filter((w) => picks[w.word] === w.sound).length;

  const handlePick = (word: string, sound: '/eɪ/' | '/æ/') => {
    setPicks((prev) => ({ ...prev, [word]: sound }));
    speakEnglish(word, { accent });
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="text-xs font-bold text-red-700">{title}</div>
          <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {quizMode && answeredInScope > 0 && (
            <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
              Đúng {correctInScope}/{scopedWords.length}
            </span>
          )}
          <button
            type="button"
            onClick={() => setQuizMode((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            {quizMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {quizMode ? 'Hiện toàn bộ IPA' : 'Ẩn IPA để tự đoán'}
          </button>
          {quizMode && answeredInScope > 0 && (
            <button
              type="button"
              onClick={() => setPicks({})}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại
            </button>
          )}
        </div>
      </div>

      {/* Sub-table switcher + optional sound filter */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
        {tableLabels.length > 1 ? (
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {tableLabels.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTable(t.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTable === t.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="text-xs font-semibold text-slate-500">
            Tổng cộng {scopedWords.length} từ thực hành
          </div>
        )}

        {!quizMode && (
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold">
            {(['all', '/eɪ/', '/æ/'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilterSound(f)}
                className={`rounded-md px-2.5 py-1 ${
                  filterSound === f ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                }`}
              >
                {f === 'all' ? 'Tất cả' : f}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {visibleWords.map((item) => {
          const chosen = picks[item.word];
          const isRight = chosen === item.sound;

          if (!quizMode) {
            return (
              <div
                key={`${item.table}-${item.word}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 transition-colors hover:border-blue-300 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent })}
                      className="text-left font-display text-sm font-extrabold text-slate-900 hover:text-blue-700"
                    >
                      {item.word}
                    </button>
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent })}
                      className="shrink-0 text-slate-400 hover:text-blue-700"
                      title={`Nghe ${item.word}`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div
                    className={`mt-0.5 font-ipa text-xs font-bold ${
                      item.sound === '/eɪ/' ? 'text-blue-700' : 'text-red-700'
                    }`}
                  >
                    {item.ipa}
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between gap-1 border-t border-slate-200/60 pt-1.5 text-[10px]">
                  <span className="truncate font-mono text-slate-500">{item.cue}</span>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(item.word)}
                    className="shrink-0 font-bold text-blue-700 hover:underline"
                  >
                    Mở
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div
              key={`${item.table}-${item.word}`}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                chosen
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-red-200 bg-red-50/40'
                  : 'border-slate-200 bg-[#F8FAFC]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-display text-sm font-extrabold text-slate-900">
                  {item.word}
                </span>
                <button
                  type="button"
                  onClick={() => speakEnglish(item.word, { accent })}
                  className="text-slate-400 hover:text-blue-700"
                  title={`Nghe ${item.word}`}
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {chosen ? (
                <div className="mt-1">
                  <div
                    className={`font-ipa text-xs font-bold ${
                      isRight ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {item.ipa}
                  </div>
                  <div className="font-mono text-[10px] text-slate-500">{item.cue}</div>
                </div>
              ) : (
                <div className="mt-1 text-[10px] text-slate-400">Chọn âm của [a] nhấn:</div>
              )}

              <div className="mt-2 grid grid-cols-2 gap-1">
                {(['/eɪ/', '/æ/'] as const).map((opt) => {
                  const selected = chosen === opt;
                  let cls = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                  if (selected && opt === item.sound) {
                    cls = 'border-emerald-600 bg-emerald-600 text-white';
                  } else if (selected && opt !== item.sound) {
                    cls = 'border-red-600 bg-red-600 text-white';
                  } else if (chosen && opt === item.sound) {
                    cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handlePick(item.word, opt)}
                      className={`rounded-md border py-1 font-ipa text-xs font-bold transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// =========================================================================
// MAIN VIEW: TRANG 105 – 125 (6 CHẶNG · BÀI 24 → BÀI 29)
// =========================================================================

export default function Pages105To125View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages126To146,
}: Pages105To125ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter105Id>('p105_107');

  // Bài 24: toggle Bảng 1 (4+ âm tiết) vs Bảng 2 (3 âm tiết)
  const [b24Tab, setB24Tab] = useState<'t1' | 't2'>('t1');

  // Bài 26: Interactive stress-quiz state & practice table tab
  const [b26QuizPicks, setB26QuizPicks] = useState<Record<string, number>>({});
  const [b26Table, setB26Table] = useState<1 | 2 | 3>(1);

  // Bài 29: toggle Bảng 1 ([ange]) vs Bảng 2 ([ai] + [ing])
  const [b29Tab, setB29Tab] = useState<'ange' | 'ai_ing'>('ange');

  const chapterIdx = CHAPTERS_105_125.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_105_125[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter105Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const b26QuizScore = B26_STRESS_QUIZ.filter(
    (q) => b26QuizPicks[q.word] === q.correctIdx
  ).length;

  return (
    <div className="space-y-6">
      {/* 6-Stage Stepper (Trang 105 -> Trang 125) */}
      <nav
        aria-label="Chọn chặng từ Trang 105 đến Trang 125"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {CHAPTERS_105_125.map((ch, idx) => {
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
              {currentChapter.partLabel} · Chặng {chapterIdx + 1} / 6
            </span>
          </div>
          <h2 className="mt-0.5 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
            {currentChapter.fullTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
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
      {/* CHẶNG 1 · TRANG 105 – 107: BÀI 24 · aviator – alligator ([ator])  */}
      {/* ================================================================= */}
      {activeChapter === 'p105_107' && (
        <div className="space-y-6">
          <ContrastPairCard
            pages="Trang 105 – 106"
            stressSummary="QL 1 (Từ 4+ âm tiết đuôi [ator]): trọng âm cách [ator] 1 âm tiết. · QL 2 (Từ 3 âm tiết đuôi [ator]): trọng âm rơi ngay vào âm tiết thứ 2 (chính là [a] của [ator], vd dictator /dɪkˈteɪ.tə/)."
            accent={accent}
            left={{
              kicker: 'Trường hợp (1) · [a] đọc là /eɪ/',
              word: 'aviator',
              ipa: '/ˈeɪ.vi.eɪ.tə/',
              formula: '[a] + 1 phụ âm (trừ R) + [ia] → /eɪ/',
              reason:
                'Trọng âm cách [ator] 1 âm → rơi vào [a] đầu. Ngay sau [a] là 1 phụ âm [v] + [ia] nên [a] đọc /eɪ/.',
              steps: ['/ˈeɪ/', '/ˈeɪ.vi/', '/ˈeɪ.vi.eɪ.tə/'],
              vietGuide: 'ấy-vì-ầy-tờ (nhấn âm 1, hạ dấu huyền ở /eɪ/ cuối)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trường hợp (2) · [a] đọc là /æ/',
              word: 'alligator',
              ipa: '/ˈæ.lɪ.ɡeɪ.tə/',
              formula: 'Không theo [a] + 1 PA + [ia] → /æ/',
              reason:
                'Trọng âm cách [ator] 1 âm → rơi vào [a] đầu. Sau [a] là [ll] + [i] (không phải [ia]) nên [a] đọc /æ/.',
              steps: ['/ˈæ/', '/ˈæ.lɪ/', '/ˈæ.lɪ.ɡeɪ.tə/'],
              vietGuide: 'á-lì-gầy-tờ (thêm dấu huyền cho /eɪ/ và /tə/)',
              tone: 'red',
            }}
            bottomNote={{
              title: 'Bước 3 · Đuôi [ator] đọc là /eɪ.tə/',
              text: 'Ở từ 4+ âm tiết, cả /eɪ/ và /tə/ đều KHÔNG nhấn trọng âm → thêm dấu huyền thành "ầy-tờ". Ở từ 3 âm tiết (dictator, narrator, creator), trọng âm rơi ngay vào [a] của [ator] → đọc nhấn mạnh /ˈ...eɪ.tə/!',
            }}
          />

          <MindmapAndExceptionsPanel
            centerWord="AVIATOR"
            branches={B24_MINDMAP}
            exceptions={B24_EXCEPTIONS}
            accent={accent}
          />

          {/* Switcher between Bảng 1 (4+ âm tiết) & Bảng 2 (3 âm tiết) */}
          <div className="space-y-4">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB24Tab('t1')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b24Tab === 't1' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ① · 4+ âm tiết (15 từ · Đoán /eɪ/ vs /æ/)
              </button>
              <button
                type="button"
                onClick={() => setB24Tab('t2')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b24Tab === 't2' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bảng từ ② · 3 âm tiết (20 từ · Nhấn âm 2 /ˈ...eɪ.tə/)
              </button>
            </div>

            {b24Tab === 't1' ? (
              <PracticeReflexTable
                key="b24-t1"
                title="Thực hành Trang 107 · Bảng từ ① (Từ 4+ âm tiết đuôi [ator])"
                subtitle="Mẹo cực nhanh: Chỉ khi có [a] + 1 PA + [ia] (aviator, radiator) mới đọc /eɪ/, còn lại đều đọc /æ/!"
                words={B24_TABLE1_4SYL}
                tableLabels={[{ id: 1, label: 'Bảng ① (15 từ)' }]}
                accent={accent}
                onDecodeWord={onDecodeWord}
              />
            ) : (
              <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="border-b border-slate-100 pb-3.5">
                  <div className="text-xs font-bold text-blue-700">
                    Thực hành Trang 107 · Bảng từ ② (20 từ 3 âm tiết — Quy luật 2)
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Tất cả 20 từ 3 âm tiết đuôi [ator] này đều nhấn trọng âm vào{' '}
                    <strong>âm tiết thứ 2</strong> (chính âm [a] đọc là{' '}
                    <span className="font-ipa font-bold text-blue-700">/ˈeɪ/</span>). Bấm bất kỳ từ
                    nào để nghe nhịp đọc chuẩn!
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
                  {B24_TABLE2_3SYL.map((item) => (
                    <div
                      key={item.word}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 hover:border-blue-300 hover:bg-white"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.word, { accent })}
                            className="text-left font-display text-sm font-extrabold text-slate-900 hover:text-blue-700"
                          >
                            {item.word}
                          </button>
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.word, { accent })}
                            className="text-slate-400 hover:text-blue-700"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-0.5 font-ipa text-xs font-bold text-blue-700">
                          {item.ipa}
                        </div>
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-1.5 text-[10px]">
                        <span className="font-mono font-semibold text-slate-600">
                          {item.stressChunk}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDecodeWord(item.word)}
                          className="font-bold text-blue-700 hover:underline"
                        >
                          Mở
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 108 – 111: BÀI 25 · reaction – creation ([io],[t])*/}
      {/* ================================================================= */}
      {activeChapter === 'p108_111' && (
        <div className="space-y-6">
          <ContrastPairCard
            pages="Trang 108 – 109"
            stressSummary="Quy luật [io]: Từ có chứa [io] thì trọng âm (') luôn rơi vào nguyên âm đứng NGAY TRƯỚC [io] (creation → nhấn [a], reaction → nhấn [ac])."
            accent={accent}
            left={{
              kicker: 'Trường hợp (1) · [a] đọc là /eɪ/',
              word: 'creation',
              ipa: '/kriˈeɪ.ʃən/',
              formula: '[a] + 1 phụ âm [t] + [io] → /eɪ/',
              reason:
                'Giữa [a] và [io] chỉ có ĐÚNG 1 phụ âm [t] (trừ R) → [a] đọc /eɪ/. Còn [t] + [io] → /ʃ/ nên [tion] = /ʃən/.',
              steps: ['/ˈeɪ/', '/ˈeɪ.ʃən/', '/kriˈeɪ.ʃən/'],
              vietGuide: 'crì-ấy-sần (trọng âm ở ấy, [e] đầu đọc nhẹ /ɪ/)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trường hợp (2) · [a] đọc là /æ/',
              word: 'reaction',
              ipa: '/riˈæk.ʃən/',
              formula: '[a] + 2 phụ âm [ct] + [io] → /æ/',
              reason:
                'Giữa [a] và [io] có tới 2 phụ âm [c, t] → không thuộc TH (1) nên [a] đọc /æ/. [t] + [io] vẫn đọc /ʃ/.',
              steps: ['/ˈæk/', '/ˈæk.ʃən/', '/riˈæk.ʃən/'],
              vietGuide: 'rì-ác-sần (nhấn sắc vào ác, đuôi /ʃən/ hoặc /ʃn/)',
              tone: 'red',
            }}
            bottomNote={{
              title: 'Bí kíp đuôi [tion]',
              text: 'Vì [t] đứng trước [io] luôn đọc là /ʃ/, nên cả cụm [tion] đọc thành /ʃən/ (hoặc rút gọn /ʃn/). Bạn có thể tự đọc trôi chảy hàng nghìn từ đuôi -ation và -action chỉ bằng 1 lần đếm số phụ âm trước [io]!',
            }}
          />

          <ConsonantDecisionTreePanel diagram={CONSONANT_T_DIAGRAM} accent={accent} />

          <MindmapAndExceptionsPanel
            centerWord="CREATION"
            branches={B25_MINDMAP}
            exceptions={B25_EXCEPTIONS}
            accent={accent}
          />

          <PracticeReflexTable
            key="b25-practice"
            title="Thực hành Trang 110 – 111 · 60 từ chuẩn sách (Bảng ① · Bảng ② · Bảng ③)"
            subtitle="Đếm số phụ âm đứng giữa [a] nhấn trọng âm và [io] để chọn ngay /eɪ/ hay /æ/ — cẩn thận bẫy lactation ở Bảng ②!"
            words={B25_PRACTICE_WORDS}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ -ation)' },
              { id: 2, label: 'Bảng ② (20 từ -action)' },
              { id: 3, label: 'Bảng ③ (20 từ hỗn hợp)' },
              { id: 0, label: 'Tất cả (60 từ)' },
            ]}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 112 – 115: BÀI 26 · available – container ([ai])  */}
      {/* ================================================================= */}
      {activeChapter === 'p112_115' && (
        <div className="space-y-6">
          <ContrastPairCard
            pages="Trang 112 – 113"
            stressSummary="Quy luật [ai]: Từ có [ai] → trọng âm (') rơi vào CHÍNH [ai]. Lưu ý vàng: Nếu từ có tới 2 [ai] (như maintain) thì ưu tiên trọng âm vào [ai] TỪ SAU RA TRƯỚC!"
            accent={accent}
            left={{
              kicker: '[ai] + phụ âm (trừ r) → /eɪ/',
              word: 'available',
              ipa: '/əˈveɪ.lə.bəl/',
              formula: 'Trọng âm ở [vai] · [ai] + [l] → /eɪ/',
              reason:
                'Có [ai] nên trọng âm rơi ngay vào [vai]. Sau [ai] là phụ âm [l] (khác r) → [vai] đọc là /ˈveɪ/.',
              steps: ['/ˈveɪ/', '/ˈveɪ.lə.bəl/', '/əˈveɪ.lə.bəl/'],
              vietGuide: 'ờ-vấy-lờ-bồ (mọi âm khác không nhấn đều giảm nhẹ)',
              tone: 'blue',
            }}
            right={{
              kicker: '[ai] + phụ âm (trừ r) → /eɪ/ & [t] giữ nguyên',
              word: 'container',
              ipa: '/kənˈteɪ.nə/',
              formula: 'Trọng âm ở [tain] · [ai] + [n] → /eɪ/',
              reason:
                'Trọng âm rơi vào [tain] → [tai] đọc /ˈteɪ/. Phụ âm [t] không đi trước [ia,ie,io] hay [u] nhẹ nên giữ nguyên /t/.',
              steps: ['/ˈteɪ/', '/ˈteɪ.nə/', '/kənˈteɪ.nə/'],
              vietGuide: 'cần-tấy-nờ ([er] không nhấn cuối đọc /ə/)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Ghi nhớ nhanh 1 dòng cho Bài 26',
              text: 'Thấy [ai] + phụ âm (trừ r) → 99% nhấn ngay vào [ai] và đọc là /eɪ/! Chỉ cần thuộc đúng 4 từ ngoại lệ nhấn âm 1 ở Trang 115: email, detail, retail, mermaid.',
            }}
          />

          <MindmapAndExceptionsPanel
            centerWord="CONTAINER"
            branches={B26_MINDMAP}
            exceptions={B26_EXCEPTIONS}
            accent={accent}
          />

          {/* Interactive Stress Picker Quiz (includes maintain + 4 exceptions!) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700">
                  Luyện phản xạ Trọng âm Bài 26 (Bẫy 2 [ai] & 4 ngoại lệ Trang 115)
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Bấm chọn đúng âm tiết mang dấu trọng âm (') trong từng từ dưới đây:
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {b26QuizScore}/{B26_STRESS_QUIZ.length}
                </span>
                {Object.keys(b26QuizPicks).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setB26QuizPicks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {B26_STRESS_QUIZ.map((q) => {
                const chosen = b26QuizPicks[q.word];
                const hasAnswered = chosen !== undefined;
                const isRight = chosen === q.correctIdx;

                return (
                  <div
                    key={q.word}
                    className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                      hasAnswered
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-red-200 bg-red-50/40'
                        : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {q.word}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakEnglish(q.word, { accent })}
                          className="text-slate-400 hover:text-blue-700"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {q.syllables.map((syl, sIdx) => {
                          const selected = chosen === sIdx;
                          let cls = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                          if (selected && sIdx === q.correctIdx) {
                            cls = 'border-emerald-600 bg-emerald-600 text-white';
                          } else if (selected && sIdx !== q.correctIdx) {
                            cls = 'border-red-600 bg-red-600 text-white';
                          } else if (hasAnswered && sIdx === q.correctIdx) {
                            cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
                          }
                          return (
                            <button
                              key={`${q.word}-${sIdx}`}
                              type="button"
                              onClick={() => {
                                setB26QuizPicks((prev) => ({ ...prev, [q.word]: sIdx }));
                                speakEnglish(q.word, { accent });
                              }}
                              className={`flex-1 rounded-lg border px-2 py-1.5 font-mono text-xs font-bold transition-colors ${cls}`}
                            >
                              {syl}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-2.5 border-t border-slate-200/70 pt-2 text-[11px] text-slate-600">
                      {hasAnswered ? (
                        <>
                          <span className="font-ipa font-bold text-blue-700">{q.ipa}</span> ·{' '}
                          {q.explain}
                        </>
                      ) : (
                        <span>Chọn âm tiết được nhấn mạnh</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3 Book Practice Tables (Trang 114-115) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Thực hành Trang 114 – 115 · Toàn bộ 3 Bảng từ [ai] → /eɪ/
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Nhấn vào bất kỳ từ nào để nghe phát âm chuẩn và quan sát vị trí dấu trọng âm (')
                  rơi ngay trước [ai].
                </p>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                {([1, 2, 3] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setB26Table(t)}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                      b26Table === t
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Bảng {t === 1 ? '①' : t === 2 ? '②' : '③'}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
              {B26_PRACTICE_WORDS.filter((w) => w.table === b26Table).map((item) => (
                <div
                  key={`${item.table}-${item.word}`}
                  className={`flex flex-col justify-between rounded-xl border p-3 transition-colors hover:border-blue-300 ${
                    item.note
                      ? 'border-amber-300 bg-amber-50/50'
                      : 'border-slate-200 bg-[#F8FAFC] hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="text-left font-display text-sm font-extrabold text-slate-900 hover:text-blue-700"
                      >
                        {item.word}
                      </button>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="text-slate-400 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-0.5 font-ipa text-xs font-bold text-blue-700">
                      {item.ipa}
                    </div>
                    {item.note && (
                      <div className="mt-1 text-[10px] font-semibold text-amber-800">
                        {item.note}
                      </div>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-1.5 text-[10px]">
                    <span className="font-mono text-slate-500">[ai] → /eɪ/</span>
                    <button
                      type="button"
                      onClick={() => onDecodeWord(item.word)}
                      className="font-bold text-blue-700 hover:underline"
                    >
                      Mở
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 116 – 118: BÀI 27 · facial – financial ([ia], [c])*/}
      {/* ================================================================= */}
      {activeChapter === 'p116_118' && (
        <div className="space-y-6">
          <ContrastPairCard
            pages="Trang 116 – 117"
            stressSummary="Quy luật [ia, io]: Từ có chứa [ia, io] → trọng âm (') luôn rơi vào nguyên âm đứng NGAY TRƯỚC [ia, io] (facial → nhấn [fa], financial → nhấn [nan])."
            accent={accent}
            left={{
              kicker: 'Trường hợp (1) · [a] đọc là /eɪ/',
              word: 'facial',
              ipa: '/ˈfeɪ.ʃəl/',
              formula: '[a] + 1 phụ âm [c] + [ia] → /eɪ/',
              reason:
                'Giữa [a] và [ia] chỉ có ĐÚNG 1 phụ âm [c] (trừ r) → [a] đọc /eɪ/. Đồng thời [c] + [ia] → /ʃ/ nên [cial] = /ʃəl/.',
              steps: ['/ˈfeɪ/', '/ˈfeɪ.ʃəl/'],
              vietGuide: 'phấy-sồ (âm [f] giữ nguyên, [cial] đọc nhẹ /ʃəl/)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trường hợp (2) · [a] đọc là /æ/',
              word: 'financial',
              ipa: '/faɪˈnæn.ʃəl/',
              formula: '[a] + 2 phụ âm [nc] + [ia] → /æ/',
              reason:
                'Giữa [a] và [ia] có 2 phụ âm [n, c] → không thuộc TH (1) nên [a] đọc /æ/. [c] + [ia] vẫn đọc /ʃ/!',
              steps: ['/ˈnæn.ʃəl/', '/faɪˈnæn.ʃəl/'],
              vietGuide: 'phai-nán-sồ (hoặc phì-nán-sồ, nhấn rõ âm [næn])',
              tone: 'red',
            }}
            bottomNote={{
              title: 'So sánh song song Bài 25 ([t]) & Bài 27 ([c])',
              text: 'Cả [t] và [c] khi đứng trước [ia, ie, io] đều biến thành âm /ʃ/! Vì thế [tion] = /ʃən/, [tial] = /ʃəl/ (spatial), và [cial] = /ʃəl/ (facial, racial, financial).',
            }}
          />

          <ConsonantDecisionTreePanel diagram={CONSONANT_C_DIAGRAM} accent={accent} />

          <MindmapAndExceptionsPanel
            centerWord="FINANCIAL"
            branches={B27_MINDMAP}
            accent={accent}
            extraRightSlot={
              <div>
                <div className="text-xs font-bold text-blue-700">
                  Mẹo phân biệt cực nhanh ở Trang 118 (40 từ [ia])
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Gặp từ có đuôi <strong>[ia, ian, ial, iary, iance]</strong>, bạn chỉ cần khoanh
                  tròn chữ cái nằm giữa <strong>[a]</strong> và <strong>[ia]</strong>:
                </p>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3">
                    <div className="font-bold text-blue-800">
                      1 phụ âm (trừ r) → [a] đọc /eɪ/
                    </div>
                    <div className="mt-1 text-slate-700">
                      f<strong>a</strong>c<strong>ia</strong>l · gl<strong>a</strong>c
                      <strong>ia</strong>l · Can<strong>a</strong>d<strong>ia</strong>n · As
                      <strong>ia</strong> · Tasm<strong>a</strong>n<strong>ia</strong> · r
                      <strong>a</strong>d<strong>ia</strong>nt
                    </div>
                  </div>
                  <div className="rounded-xl border border-red-200 bg-red-50/40 p-3">
                    <div className="font-bold text-red-800">
                      2+ phụ âm → [a] đọc /æ/ (chú ý mafia ngoại lệ Ý)
                    </div>
                    <div className="mt-1 text-slate-700">
                      d<strong>a</strong>ll<strong>ia</strong>nce · fin<strong>a</strong>nc
                      <strong>ia</strong>l · g<strong>a</strong>mb<strong>ia</strong> · L
                      <strong>a</strong>tv<strong>ia</strong> · g<strong>a</strong>ngl
                      <strong>ia</strong> · m<strong>a</strong>f<strong>ia</strong>
                    </div>
                  </div>
                </div>
              </div>
            }
          />

          <PracticeReflexTable
            key="b27-practice"
            title="Thực hành Trang 118 · 40 từ chuẩn sách (Bảng ① & Bảng ②)"
            subtitle="Thử phản xạ ngay: chỉ cần nhìn số phụ âm giữa [a] và [ia] để chốt /eɪ/ hay /æ/ — chú ý Tasmania ở Bảng ② nhấn vào [a] thứ hai!"
            words={B27_PRACTICE_WORDS}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ /eɪ/)' },
              { id: 2, label: 'Bảng ② (20 từ trộn /æ/ & /eɪ/)' },
              { id: 0, label: 'Tất cả (40 từ)' },
            ]}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 119 – 122: BÀI 28 · baker – backer ([er], [b,k,c])*/}
      {/* ================================================================= */}
      {activeChapter === 'p119_122' && (
        <div className="space-y-6">
          <ContrastPairCard
            pages="Trang 119 – 120"
            stressSummary="Quy luật [er]: Từ 2 âm tiết có đuôi [er] ở cuối → trọng âm (') luôn rơi vào âm tiết ĐẦU TIÊN (baker → nhấn [ba], backer → nhấn [ba]). Đuôi [er] không nhấn đọc nhẹ thành /ə/."
            accent={accent}
            left={{
              kicker: 'Trường hợp (1) · [a] đọc là /eɪ/',
              word: 'baker',
              ipa: '/ˈbeɪ.kə/',
              formula: '[a] + 1 phụ âm (trừ R) + [er] → /eɪ/',
              reason:
                'Giữa [a] và [er] chỉ có ĐÚNG 1 phụ âm [k] → [a] đọc /eɪ/. Phụ âm [b, k] giữ nguyên, [er] không nhấn đọc /ə/.',
              steps: ['/ˈbeɪ/', '/ˈbeɪ.kə/'],
              vietGuide: 'bấy-cờ (thợ làm bánh)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Trường hợp (2) · [a] đọc là /æ/',
              word: 'backer',
              ipa: '/ˈbæ.kə/',
              formula: '[a] + 2 phụ âm [ck] + [er] → /æ/',
              reason:
                'Giữa [a] và [er] có 2 phụ âm [c, k] → [a] đọc /æ/. Trong [ck], [c] không đứng trước [ia,ie,io] hay [e,i,y] → đọc /k/.',
              steps: ['/ˈbæ/', '/ˈbæ.kə/'],
              vietGuide: 'bác-cờ (người ủng hộ · c và k gộp thành 1 âm /k/)',
              tone: 'red',
            }}
            bottomNote={{
              title: '12 Phụ âm GIỮ NGUYÊN (Trang 120)',
              text: 'Các phụ âm [b, f, h, k, l, m, p, r, v, z, w, tr] mặt chữ viết thế nào thì phiên âm viết y hệt như vậy — giúp bạn ghép phiên âm cho hàng loạt từ đuôi -er cực kỳ nhanh chóng!',
            }}
          />

          {/* 12 Unchanging Consonants Strip + [c] Application */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
              <div>
                <div className="text-xs font-bold text-emerald-700">
                  Trang 120 · Danh sách 12 phụ âm giữ nguyên & cách suy luận [c] trong backer
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Nhóm giữ nguyên không cần tra từ điển — cứ thấy là bê thẳng vào phiên âm:
                </p>
              </div>
            </div>
            <div className="mt-3.5 grid grid-cols-6 gap-2 sm:grid-cols-12">
              {B28_UNCHANGING_CONSONANTS.map((lt) => (
                <div
                  key={lt}
                  className="flex flex-col items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50/40 py-2.5"
                >
                  <span className="font-mono text-sm font-extrabold text-slate-900">{lt}</span>
                  <span className="font-ipa text-[11px] font-bold text-emerald-700">/{lt}/</span>
                </div>
              ))}
            </div>
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 text-xs md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                <span className="font-bold text-slate-900">1. Kiểm tra [c] + [ia, ie, io]:</span>{' '}
                <span className="text-slate-600">Không có → không đọc /ʃ/</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                <span className="font-bold text-slate-900">2. Kiểm tra [c] + [e, i, y]:</span>{' '}
                <span className="text-slate-600">
                  Trong <em>facer, cancer</em> có [c]+e → /s/; trong <em>backer</em> không có → không
                  đọc /s/
                </span>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
                <span className="font-bold text-emerald-900">3. Kết luận trường hợp còn lại:</span>{' '}
                <span className="text-slate-700">
                  [c] trong <strong>backer, hacker, cracker</strong> đọc là{' '}
                  <strong className="font-ipa text-emerald-800">/k/</strong>!
                </span>
              </div>
            </div>
          </section>

          <MindmapAndExceptionsPanel
            centerWord="BAKER"
            branches={B28_MINDMAP}
            exceptions={B28_EXCEPTIONS}
            accent={accent}
          />

          <PracticeReflexTable
            key="b28-practice"
            title="Thực hành Trang 121 – 122 · 68 từ chuẩn sách (Bảng ① · Bảng ② · Bảng ③)"
            subtitle="Đếm phụ âm giữa [a] và [er]: 1 phụ âm → /eɪ/ (chú ý hàng cuối Bảng ②: badger, banger, banker, banner chuyển sang /æ/!)"
            words={B28_PRACTICE_WORDS}
            tableLabels={[
              { id: 1, label: 'Bảng ① (20 từ /eɪ/)' },
              { id: 2, label: 'Bảng ② (16 /eɪ/ + 4 /æ/)' },
              { id: 3, label: 'Bảng ③ (28 từ /æ/)' },
              { id: 0, label: 'Tất cả (68 từ)' },
            ]}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 123 – 125: BÀI 29 · arrange – endanger ([ange],[g])*/}
      {/* ================================================================= */}
      {activeChapter === 'p123_125' && (
        <div className="space-y-6">
          <ContrastPairCard
            pages="Trang 123 – 124"
            stressSummary="Quy luật [ange]: Từ có chứa cụm [ange] → trọng âm (') rơi vào CHÍNH [ange], nguyên âm [a] luôn đọc là /eɪ/, và cả cụm [ange] đọc thành /eɪndʒ/!"
            accent={accent}
            left={{
              kicker: 'Cụm [ange] ở cuối từ → /eɪndʒ/',
              word: 'arrange',
              ipa: '/əˈreɪndʒ/',
              formula: '[ange] → nhấn [ran] · đọc /eɪndʒ/',
              reason:
                'Trọng âm vào [ran] → /ˈreɪn/. Chữ [g] đứng trước [e] nên đọc /dʒ/. Chữ [a] đầu không nhấn đọc nhẹ /ə/.',
              steps: ['/ˈreɪn/', '/ˈreɪndʒ/', '/əˈreɪndʒ/'],
              vietGuide: 'ờ-rên-ch (âm cuối bật gió nhẹ /dʒ/)',
              tone: 'blue',
            }}
            right={{
              kicker: 'Cụm [ange] ở giữa từ → /eɪn.dʒə/',
              word: 'endanger',
              ipa: '/ɪnˈdeɪn.dʒə/',
              formula: '[ange] + [r] → nhấn [dan] · /ˈdeɪn.dʒə/',
              reason:
                'Trọng âm vào [dan] → /ˈdeɪn/. [g] + [e] → /dʒ/, [er] không nhấn → /ə/, tiền tố [en] không nhấn → /ɪn/.',
              steps: ['/ˈdeɪn/', '/ˈdeɪn.dʒə/', '/ɪnˈdeɪn.dʒə/'],
              vietGuide: 'ìn-đến-chờ (nhấn mạnh âm 2)',
              tone: 'emerald',
            }}
            bottomNote={{
              title: 'Mở rộng gia đình từ [ange]',
              text: 'Chỉ cần nhớ [ange] = /eɪndʒ/, bạn đọc đúng ngay lập tức: strange, change, danger, stranger, exchange, changeable, dangerous, angel!',
            }}
          />

          <ConsonantDecisionTreePanel diagram={CONSONANT_G_DIAGRAM} accent={accent} />

          <MindmapAndExceptionsPanel
            centerWord="ENDANGER"
            branches={B29_MINDMAP}
            accent={accent}
            extraRightSlot={
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  3 Ngoại lệ vàng của Phụ âm [g] (Trang 124)
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Theo quy luật thì <strong>[g] + [e, i, y] → /dʒ/</strong>, nhưng 3 từ siêu quen
                  thuộc này vẫn giữ nguyên âm <strong className="font-ipa">/ɡ/</strong>:
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    { w: 'get', ipa: '/ɡet/', mean: 'lấy, nhận được' },
                    { w: 'begin', ipa: '/bɪˈɡɪn/', mean: 'bắt đầu' },
                    { w: 'forget', ipa: '/fəˈɡet/', mean: 'quên' },
                  ].map((ex) => (
                    <button
                      key={ex.w}
                      type="button"
                      onClick={() => speakEnglish(ex.w, { accent })}
                      className="flex flex-col justify-between rounded-xl border border-amber-200 bg-amber-50/50 p-3 text-left hover:border-amber-400"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {ex.w}
                        </span>
                        <Volume2 className="h-3.5 w-3.5 text-amber-700" />
                      </div>
                      <div className="mt-0.5 font-ipa text-sm font-bold text-red-700">{ex.ipa}</div>
                      <div className="mt-1 text-[11px] text-slate-600">{ex.mean}</div>
                    </button>
                  ))}
                </div>
              </div>
            }
          />

          {/* Trang 125 Practice Tables: Bảng 1 ([ange]) & Bảng 2 ([ai] + [ing]) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700">
                  Thực hành Trang 125 · Bảng ① ([ange] → /eɪndʒ/) & Bảng ② (Ôn [ai] + [ing] → /eɪ/)
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Trả lời nhanh: Tại sao trọng âm rơi vào [a]/[ai] và đọc thành /eɪ/? Bấm từng từ để
                  nghe và kiểm chứng!
                </p>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                <button
                  type="button"
                  onClick={() => setB29Tab('ange')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b29Tab === 'ange'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Bảng ① · [ange] (16 từ)
                </button>
                <button
                  type="button"
                  onClick={() => setB29Tab('ai_ing')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b29Tab === 'ai_ing'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Bảng ② · [ai] + [ing] (20 từ)
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(b29Tab === 'ange' ? B29_TABLE1_ANGE : B29_TABLE2_AI_ING).map((item) => (
                <div
                  key={item.word}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 transition-colors hover:border-blue-300 hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="text-left font-display text-sm font-extrabold text-slate-900 hover:text-blue-700"
                      >
                        {item.word}
                      </button>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="text-slate-400 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-0.5 font-ipa text-xs font-bold text-blue-700">
                      {item.ipa}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-1.5 text-[10px]">
                    <span className="truncate font-mono text-slate-500">{item.cue}</span>
                    <button
                      type="button"
                      onClick={() => onDecodeWord(item.word)}
                      className="shrink-0 font-bold text-blue-700 hover:underline"
                    >
                      Mở
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Grand Synthesis Card: 3 Consonant Trees [t], [c], [g] + 6 [a] Patterns (Bài 24-29) */}
          <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Bảng nhớ siêu tốc 10 giây · Trọn bộ Trang 105 – 125 (Bài 24 → Bài 29)
            </div>
            <h3 className="mt-1 font-display text-lg font-extrabold">
              Bộ ba Phụ âm biến đổi [t] · [c] · [g] & các đuôi mở của Nguyên âm [a]
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-4">
                <div className="font-display text-sm font-extrabold text-sky-300">
                  Phụ âm [t] (Trang 109)
                </div>
                <ul className="mt-2 space-y-1 text-xs text-slate-200">
                  <li>
                    <strong className="font-ipa text-rose-300">/ʃ/</strong> ← [t] + [ia, ie, io]{' '}
                    <span className="text-slate-400">(creation)</span>
                  </li>
                  <li>
                    <strong className="font-ipa text-amber-300">/tʃ/</strong> ← [t] + [u] không nhấn{' '}
                    <span className="text-slate-400">(nature)</span>
                  </li>
                  <li>
                    <strong className="font-ipa text-emerald-300">/t/</strong> ← Còn lại{' '}
                    <span className="text-slate-400">(container)</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-4">
                <div className="font-display text-sm font-extrabold text-sky-300">
                  Phụ âm [c] (Trang 117)
                </div>
                <ul className="mt-2 space-y-1 text-xs text-slate-200">
                  <li>
                    <strong className="font-ipa text-rose-300">/ʃ/</strong> ← [c] + [ia, ie, io]{' '}
                    <span className="text-slate-400">(facial)</span>
                  </li>
                  <li>
                    <strong className="font-ipa text-amber-300">/s/</strong> ← [c] + [e, i, y]{' '}
                    <span className="text-slate-400">(facer)</span>
                  </li>
                  <li>
                    <strong className="font-ipa text-emerald-300">/k/</strong> ← Còn lại{' '}
                    <span className="text-slate-400">(backer)</span> ·{' '}
                    <strong className="font-ipa text-sky-300">/tʃ/</strong> gốc Ý
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-4">
                <div className="font-display text-sm font-extrabold text-sky-300">
                  Phụ âm [g] (Trang 124)
                </div>
                <ul className="mt-2 space-y-1 text-xs text-slate-200">
                  <li>
                    <strong className="font-ipa text-rose-300">/dʒ/</strong> ← [g] + [e, i, y]{' '}
                    <span className="text-slate-400">(arrange, endanger)</span>
                  </li>
                  <li>
                    <strong className="font-ipa text-amber-300">/ɡ/</strong> ← Còn lại{' '}
                    <span className="text-slate-400">(grange, gaining)</span>
                  </li>
                  <li>
                    <strong className="text-emerald-300">Ngoại lệ /ɡ/:</strong> get, begin, forget
                  </li>
                </ul>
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_105_125[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/6)
        </span>

        {chapterIdx < CHAPTERS_105_125.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_105_125[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_105_125[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages126To146
                ? onOpenPages126To146()
                : onNavigate('curriculum', 'l-p3-2')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Học tiếp Trang 126 – 146 (Bài 30 – 36)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
