import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  GitBranch,
  Grid2x2,
  SearchCode,
  Volume2,
} from 'lucide-react';
import { Accent, speakEnglish } from '../utils/speech';
import { SyllablePiece } from '../data/curriculumData';
import SyllablePitchVisual from './SyllablePitchVisual';
import { AppTab } from './Navbar';

interface HomeStageProps {
  accent: Accent;
  onChangeAccent: (accent: Accent) => void;
  completedLessons: string[];
  totalLessons: number;
  bestQuizScore: number;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
}

interface DiagnosticPair {
  id: string;
  label: string;
  question: string;
  ruleTakeaway: string;
  targetLessonId: string;
  left: {
    word: string;
    ipa: string;
    highlight: string;
    reason: string;
    syllables: SyllablePiece[];
  };
  right: {
    word: string;
    ipa: string;
    highlight: string;
    reason: string;
    syllables: SyllablePiece[];
  };
}

const DIAGNOSTIC_PAIRS: DiagnosticPair[] = [
  {
    id: 'pair-a',
    label: 'Cặp 1 · Nguyên âm [a]',
    question: 'Cùng viết chữ [a] và kết thúc bằng [-ple], tại sao hai từ này đọc khác hẳn nhau?',
    ruleTakeaway:
      'Chỉ cần đếm số phụ âm đứng sau [a]: 2 phụ âm [pp] khóa [a] thành /æ/ (apple), còn 1 phụ âm [p] + [-le] mở [a] thành /eɪ/ (maple).',
    targetLessonId: 'l-p3-1',
    left: {
      word: 'apple',
      ipa: '/ˈæp.əl/',
      highlight: 'app',
      reason: '[a] + 2 phụ âm (pp) → /æ/',
      syllables: [
        { text: 'ap', ipa: 'ˈæp', vietTone: 'ép', stress: 'primary' },
        { text: 'ple', ipa: 'əl', vietTone: 'pồl', stress: 'unstressed' },
      ],
    },
    right: {
      word: 'maple',
      ipa: '/ˈmeɪ.pəl/',
      highlight: 'ap',
      reason: '[a] + 1 phụ âm (p) + le → /eɪ/',
      syllables: [
        { text: 'ma', ipa: 'ˈmeɪ', vietTone: 'mấy', stress: 'primary' },
        { text: 'ple', ipa: 'pəl', vietTone: 'pồl', stress: 'unstressed' },
      ],
    },
  },
  {
    id: 'pair-o',
    label: 'Cặp 2 · Nguyên âm [o]',
    question: 'Cùng có chữ [o] và đuôi [-ing], tại sao "coding" đọc /əʊ/ còn "nodding" đọc /ɒ/?',
    ruleTakeaway:
      'Quy luật đồng nhất: [o] + 1 phụ âm [d] + [-ing] đọc đúng tên chữ cái /əʊ/ (coding); gặp 2 phụ âm [dd] đọc âm ngắn /ɒ/ (nodding).',
    targetLessonId: 'l-p6-1',
    left: {
      word: 'coding',
      ipa: '/ˈkəʊ.dɪŋ/',
      highlight: 'od',
      reason: '[o] + 1 phụ âm (d) + ing → /əʊ/',
      syllables: [
        { text: 'co', ipa: 'ˈkəʊ', vietTone: 'kấu', stress: 'primary' },
        { text: 'ding', ipa: 'dɪŋ', vietTone: 'đìng', stress: 'unstressed' },
      ],
    },
    right: {
      word: 'nodding',
      ipa: '/ˈnɒ.dɪŋ/',
      highlight: 'odd',
      reason: '[o] + 2 phụ âm (dd) + ing → /ɒ/',
      syllables: [
        { text: 'nod', ipa: 'ˈnɒ', vietTone: 'nó', stress: 'primary' },
        { text: 'ding', ipa: 'dɪŋ', vietTone: 'đìng', stress: 'unstressed' },
      ],
    },
  },
  {
    id: 'pair-stress',
    label: 'Cặp 3 · Nhảy Trọng âm',
    question: 'Chỉ thêm đúng 1 chữ [c], tại sao trọng âm nhảy từ âm 1 sang âm 2?',
    ruleTakeaway:
      'Đếm phụ âm trước hậu tố [-ive]: có 1 phụ âm [t] → nhấn cách 1 âm (additive); có 2 phụ âm [ct] → nhấn ngay trước [-ive] (addictive)!',
    targetLessonId: 'l-p3-2',
    left: {
      word: 'additive',
      ipa: '/ˈæ.dɪ.tɪv/',
      highlight: 't',
      reason: '1 phụ âm trước [-ive] → nhấn âm 1',
      syllables: [
        { text: 'ad', ipa: 'ˈæ', vietTone: 'é', stress: 'primary' },
        { text: 'di', ipa: 'dɪ', vietTone: 'đì', stress: 'unstressed' },
        { text: 'tive', ipa: 'tɪv', vietTone: 'tịv', stress: 'unstressed' },
      ],
    },
    right: {
      word: 'addictive',
      ipa: '/əˈdɪk.tɪv/',
      highlight: 'ct',
      reason: '2 phụ âm trước [-ive] → nhấn âm 2',
      syllables: [
        { text: 'ad', ipa: 'ə', vietTone: 'ờ', stress: 'unstressed' },
        { text: 'dic', ipa: 'ˈdɪk', vietTone: 'đík', stress: 'primary' },
        { text: 'tive', ipa: 'tɪv', vietTone: 'tịv', stress: 'unstressed' },
      ],
    },
  },
];

const SENTENCE_WORDS: {
  word: string;
  ipa: string;
  viet: string;
  rule: string;
  canDecode?: boolean;
}[] = [
  { word: 'family', ipa: '/ˈfæ.mɪ.li/', viet: 'phé - mì - lì', rule: 'Từ 3 âm đuôi [-y] → nhấn âm 1', canDecode: true },
  { word: 'usually', ipa: '/ˈjuː.ʒu.ə.li/', viet: 'diú - giù - ờ - lì', rule: 'Nguyên âm + [s] + [u] → /ʒ/', canDecode: true },
  { word: 'together', ipa: '/təˈge.ðə/', viet: 'tờ - gé - đờ', rule: 'Tiền tố [to-] → nhấn âm 2, [-ther] → /ðə/', canDecode: true },
  { word: 'always', ipa: '/ˈɔːl.weɪz/', viet: 'óol - wềyz', rule: '[al] + phụ âm → /ɔː/, [ay] → /eɪ/' },
  { word: 'prepares', ipa: '/prɪˈpeəz/', viet: 'prì - pe-ờz', rule: 'Tiền tố [pre-] → nhấn âm 2, [ar+e] → /eə/', canDecode: true },
  { word: 'delicious', ipa: '/dɪˈlɪ.ʃəs/', viet: 'đì - lí - shờs', rule: 'Trước [-ious] nhấn [i] (/ɪ/), [c+io] → /ʃə/', canDecode: true },
];

export default function HomeStage({
  accent,
  onChangeAccent,
  completedLessons,
  totalLessons,
  bestQuizScore,
  onNavigate,
  onDecodeWord,
}: HomeStageProps) {
  const [selectedPairIdx, setSelectedPairIdx] = useState(0);
  const [revealed, setRevealed] = useState(true);
  const [activeSentenceWord, setActiveSentenceWord] = useState(SENTENCE_WORDS[0]);

  const currentPair = DIAGNOSTIC_PAIRS[selectedPairIdx];
  const progressPct = Math.round((completedLessons.length / totalLessons) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Compact Editorial Intro Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Hệ thống học phát âm trực quan · 13 Phần · 163 Bài học
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Đọc chuẩn Tiếng Anh nhờ Quy luật Đánh vần &amp; Sơ đồ Tư duy
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Không cần đoán mò hay học vẹt từng từ. Nhìn mặt chữ, nhận diện dấu hiệu trọng âm,
            áp dụng sơ đồ nguyên âm – phụ âm và ghép dấu Tiếng Việt để đọc chuẩn ngay lập tức.
          </p>
        </div>

        {/* Accent Selector Control */}
        <div className="flex shrink-0 items-center gap-2 self-start md:self-end">
          <span className="text-xs font-medium text-slate-500">Giọng đọc mẫu:</span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => onChangeAccent('en-GB')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                accent === 'en-GB'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Anh – Anh (UK)
            </button>
            <button
              type="button"
              onClick={() => onChangeAccent('en-US')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                accent === 'en-US'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Anh – Mỹ (US)
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Zone Educational Sandbox Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT STAGE (8 cols ~66%): Interactive Diagnostic Challenge from Pages 11-12 */}
        <section className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white">
            {/* Stage Header + Pair Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Thử thách mở đầu: 3 Cặp từ 90% người học hay đọc nhầm
                </h2>
                <p className="text-xs text-slate-500">
                  Trích từ bài kiểm tra đầu sách — nghe, so sánh và khám phá quy luật ẩn sau mặt chữ
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRevealed((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {revealed ? 'Ẩn đáp án để tự đọc' : 'Hiện phiên âm & quy luật'}
              </button>
            </div>

            {/* Pair Selector Bar */}
            <div className="flex flex-wrap gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3">
              {DIAGNOSTIC_PAIRS.map((pair, idx) => (
                <button
                  key={pair.id}
                  type="button"
                  onClick={() => setSelectedPairIdx(idx)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    idx === selectedPairIdx
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {pair.label}
                </button>
              ))}
            </div>

            {/* Interactive Contrast Arena */}
            <div className="p-5">
              <p className="mb-4 text-sm font-medium text-slate-700">
                {currentPair.question}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[currentPair.left, currentPair.right].map((item, sideIdx) => (
                  <div
                    key={item.word}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
                            {item.word}
                          </div>
                          {revealed ? (
                            <div className="mt-0.5 font-ipa text-base font-semibold text-blue-700">
                              {item.ipa}
                            </div>
                          ) : (
                            <div className="mt-1 text-xs font-medium text-slate-400">
                              Đang ẩn phiên âm — hãy đọc thử trước!
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.word, { accent })}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                            title="Nghe tốc độ chuẩn"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => speakEnglish(item.word, { accent, slow: true })}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-[11px] font-bold text-slate-600 hover:border-blue-300 hover:text-blue-700"
                            title="Nghe chậm 0.6x"
                          >
                            0.6x
                          </button>
                        </div>
                      </div>

                      {revealed && (
                        <>
                          <div className="mt-3 text-xs font-semibold text-slate-700">
                            <span className={sideIdx === 0 ? 'text-red-700' : 'text-emerald-700'}>
                              {sideIdx === 0 ? '● TỪ A' : '● TỪ B'}
                            </span>
                            <span className="mx-1.5 text-slate-300">·</span>
                            <span>{item.reason}</span>
                          </div>
                          <div className="mt-3 rounded-lg bg-white p-2.5 border border-slate-100">
                            <SyllablePitchVisual syllables={item.syllables} compact />
                          </div>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onDecodeWord(item.word)}
                      className="mt-3 flex items-center justify-between text-xs font-semibold text-blue-700 hover:text-blue-900"
                    >
                      <span>Mở phân tích 4 bước từ "{item.word}"</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Rule Takeaway Strip */}
              {revealed && (
                <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3.5 sm:flex-row sm:items-center">
                  <div className="text-sm text-emerald-950">
                    <span className="font-bold text-emerald-800">✓ QUY LUẬT RÚT RA: </span>
                    {currentPair.ruleTakeaway}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('curriculum', currentPair.targetLessonId)}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    Học bài này
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Sentence Challenge (Page 12 of the book) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Bài kiểm tra đọc câu thực tế (Trang 12)
                </h3>
                <p className="text-xs text-slate-500">
                  Bấm vào từng từ in đậm để soi quy luật trọng âm, phụ âm và nghe phát âm chuẩn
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
                Nghe cả câu
              </button>
            </div>

            {/* Interactive sentence */}
            <p className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 text-base leading-loose text-slate-700 sm:text-lg">
              “Does your{' '}
              {SENTENCE_WORDS.slice(0, 1).map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setActiveSentenceWord(w);
                    speakEnglish(w.word, { accent });
                  }}
                  className={`mx-0.5 rounded-md px-2 py-0.5 font-bold transition-colors ${
                    activeSentenceWord.word === w.word
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {w.word}
                </button>
              ))}{' '}
              {SENTENCE_WORDS.slice(1, 2).map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setActiveSentenceWord(w);
                    speakEnglish(w.word, { accent });
                  }}
                  className={`mx-0.5 rounded-md px-2 py-0.5 font-bold transition-colors ${
                    activeSentenceWord.word === w.word
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {w.word}
                </button>
              ))}{' '}
              have dinner{' '}
              {SENTENCE_WORDS.slice(2, 3).map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setActiveSentenceWord(w);
                    speakEnglish(w.word, { accent });
                  }}
                  className={`mx-0.5 rounded-md px-2 py-0.5 font-bold transition-colors ${
                    activeSentenceWord.word === w.word
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {w.word}
                </button>
              ))}
              ? Yes. My mom{' '}
              {SENTENCE_WORDS.slice(3, 4).map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setActiveSentenceWord(w);
                    speakEnglish(w.word, { accent });
                  }}
                  className={`mx-0.5 rounded-md px-2 py-0.5 font-bold transition-colors ${
                    activeSentenceWord.word === w.word
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {w.word}
                </button>
              ))}{' '}
              {SENTENCE_WORDS.slice(4, 5).map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setActiveSentenceWord(w);
                    speakEnglish(w.word, { accent });
                  }}
                  className={`mx-0.5 rounded-md px-2 py-0.5 font-bold transition-colors ${
                    activeSentenceWord.word === w.word
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {w.word}
                </button>
              ))}{' '}
              {SENTENCE_WORDS.slice(5, 6).map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setActiveSentenceWord(w);
                    speakEnglish(w.word, { accent });
                  }}
                  className={`mx-0.5 rounded-md px-2 py-0.5 font-bold transition-colors ${
                    activeSentenceWord.word === w.word
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {w.word}
                </button>
              ))}{' '}
              meals for us.”
            </p>

            {/* Selected word live readout */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-display text-base font-extrabold text-slate-900">
                  {activeSentenceWord.word}
                </span>
                <span className="font-ipa font-semibold text-blue-700">
                  {activeSentenceWord.ipa}
                </span>
                <span className="text-slate-300">·</span>
                <span className="font-semibold text-red-700">
                  Đọc dấu: {activeSentenceWord.viet}
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-600">{activeSentenceWord.rule}</span>
              </div>
              {activeSentenceWord.canDecode && (
                <button
                  type="button"
                  onClick={() => onDecodeWord(activeSentenceWord.word.replace(/s$/, ''))}
                  className="text-xs font-semibold text-blue-700 hover:underline"
                >
                  Giải mã 4 bước →
                </button>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT DECK (4 cols ~34%): Progress & 4-Pillar Quick Access */}
        <aside className="space-y-5 lg:col-span-4">
          {/* Learning Progress Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-900">
                Tiến độ học của bạn
              </h2>
              <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
                {progressPct}%
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {completedLessons.length}/{totalLessons} chuyên đề đã thuộc
              </span>
              {bestQuizScore > 0 && (
                <span className="font-mono font-semibold text-slate-800 tabular-nums">
                  Kỷ lục: {bestQuizScore}%
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <BookOpen className="h-4 w-4" />
              {completedLessons.length > 0 ? 'Tiếp tục lộ trình 13 phần' : 'Bắt đầu học từ Phần I'}
            </button>
          </div>

          {/* 4-Step Method Visual Summary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-sm font-bold text-slate-900">
              4 Công cụ học trực quan
            </h2>
            <div className="mt-3 divide-y divide-slate-100">
              <button
                type="button"
                onClick={() => onNavigate('curriculum')}
                className="group flex w-full items-start gap-3 py-3 text-left transition-colors hover:bg-slate-50/70"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-700">
                  <Compass className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-sm font-bold text-slate-900 group-hover:text-blue-700">
                    <span>Lộ trình 13 Phần</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-700" />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Bài 1–163: Dấu Tiếng Việt, Âm không nhấn, 5 Nguyên âm &amp; Nguyên âm + R.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('mindmaps')}
                className="group flex w-full items-start gap-3 py-3 text-left transition-colors hover:bg-slate-50/70"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                  <GitBranch className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-sm font-bold text-slate-900 group-hover:text-blue-700">
                    <span>Hệ thống Sơ đồ Tư duy</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-700" />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Sơ đồ [c, g, t, s, x, n, ch, th], mẹo "Sài Gòn City" &amp; Bảng Trọng âm nhanh.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('decoder')}
                className="group flex w-full items-start gap-3 py-3 text-left transition-colors hover:bg-slate-50/70"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <SearchCode className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-sm font-bold text-slate-900 group-hover:text-blue-700">
                    <span>Phòng Giải Mã Từ</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-700" />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Nhập bất kỳ từ tiếng Anh nào để tách 4 bước đánh vần &amp; nghe phát âm.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('ipa')}
                className="group flex w-full items-start gap-3 pt-3 text-left transition-colors hover:bg-slate-50/70"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                  <Grid2x2 className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-sm font-bold text-slate-900 group-hover:text-blue-700">
                    <span>Bảng 44 Âm IPA (Bài 8)</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-700" />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    12 nguyên âm đơn, 8 nguyên âm đôi, 24 phụ âm kèm khẩu hình &amp; ví dụ sách.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Core 3-Tone Cheat Card */}
          <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white">
            <h3 className="font-display text-sm font-bold">
              Bí quyết Ngữ điệu Dấu Tiếng Việt (Bài 6–7)
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
              <li>
                <span className="font-bold text-red-400">▲ Trọng âm đầu/giữa:</span> Đọc cao, thêm{' '}
                <strong className="text-white">Dấu Sắc</strong> (famous → phấy-mờs).
              </li>
              <li>
                <span className="font-bold text-emerald-400">→ Trọng âm cuối từ:</span> Kéo dài ngang,{' '}
                <strong className="text-white">KHÔNG thêm sắc</strong> (before → bì-pho—).
              </li>
              <li>
                <span className="font-bold text-sky-400">▽ Âm không nhấn:</span> Hạ thấp, thêm{' '}
                <strong className="text-white">Dấu Huyền</strong> (/ə/ → ờ, /ɪ/ → ì).
              </li>
              <li>
                <span className="font-bold text-amber-400">— Trọng âm phụ (,):</span> Đọc{' '}
                <strong className="text-white">Ngang</strong> (engineer → en-gì-nia—).
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
