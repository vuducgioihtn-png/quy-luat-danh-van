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
  LessonPart3A,
  P85_VR_RULE1_SCHWA,
  P86_VR_QUIZ,
  P86_VR_RULE2_SPECIAL,
  P95_CONSONANT_4_GROUPS,
  PART3_A_LESSONS,
} from '../data/pages84To104Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages84To104ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages105To125?: () => void;
}

type Chapter84Id =
  | 'p84_86'
  | 'p87_90'
  | 'p91_93'
  | 'p94_97'
  | 'p98_99'
  | 'p100_102'
  | 'p103_104';

const CHAPTERS_84_104: {
  id: Chapter84Id;
  pages: string;
  partLabel: string;
  shortTitle: string;
  fullTitle: string;
}[] = [
  {
    id: 'p84_86',
    pages: 'Trang 84 – 86',
    partLabel: 'Phần II · Bài 17',
    shortTitle: 'Bài 17 · [ar,er,or,ur]',
    fullTitle: 'Bài học 17: Quy luật đọc [ar, er, ir, or, ur] KHÔNG nhấn trọng âm',
  },
  {
    id: 'p87_90',
    pages: 'Trang 87 – 90',
    partLabel: 'Phần III · Bài 18',
    shortTitle: 'Bài 18 · apple–table',
    fullTitle: 'Bài học 18: Nhận dạng [a] ở từ 2 âm tiết có đuôi [le] (apple – table)',
  },
  {
    id: 'p91_93',
    pages: 'Trang 91 – 93',
    partLabel: 'Phần III · Bài 19',
    shortTitle: 'Bài 19 · baking–backing',
    fullTitle: 'Bài học 19: Nhận dạng [a] ở từ 2 âm tiết có đuôi [ing] (baking – backing)',
  },
  {
    id: 'p94_97',
    pages: 'Trang 94 – 97',
    partLabel: 'Phần III · Bài 20',
    shortTitle: 'Bài 20 · hate–hat & PA',
    fullTitle: 'Bài học 20: Từ 1 âm tiết [a+PA+e] (hate – hat) & Sơ đồ 4 Nhóm Phụ Âm',
  },
  {
    id: 'p98_99',
    pages: 'Trang 98 – 99',
    partLabel: 'Phần III · Bài 21',
    shortTitle: 'Bài 21 · amaze–amass',
    fullTitle: 'Bài học 21: Từ 2 âm tiết mở đầu bằng [a] (amaze – amass)',
  },
  {
    id: 'p100_102',
    pages: 'Trang 100 – 102',
    partLabel: 'Phần III · Bài 22',
    shortTitle: 'Bài 22 · lady–daddy',
    fullTitle: 'Bài học 22: Từ 2 âm tiết có đuôi [y, ey] (lady – daddy)',
  },
  {
    id: 'p103_104',
    pages: 'Trang 103 – 104',
    partLabel: 'Phần III · Bài 23',
    shortTitle: 'Bài 23 · awaking–attacking',
    fullTitle: 'Bài học 23: Từ 3 âm tiết [a] + [a] + [ing] (awaking – attacking)',
  },
];

function Part3ALessonBody({
  lesson,
  accent,
  onDecodeWord,
}: {
  lesson: LessonPart3A;
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const [quizMode, setQuizMode] = useState(true);
  const [picks, setPicks] = useState<Record<string, '/eɪ/' | '/æ/'>>({});
  const [filterSound, setFilterSound] = useState<'all' | '/eɪ/' | '/æ/'>('all');

  const visiblePractice = lesson.practiceWords.filter((w) =>
    filterSound === 'all' ? true : w.sound === filterSound
  );
  const answeredCount = Object.keys(picks).length;
  const correctCount = lesson.practiceWords.filter(
    (w) => picks[w.word] === w.sound
  ).length;

  const handlePick = (word: string, sound: '/eɪ/' | '/æ/') => {
    setPicks((prev) => ({ ...prev, [word]: sound }));
    speakEnglish(word, { accent });
  };

  return (
    <div className="space-y-6">
      {/* 1. Iconic 2-Column Live Contrast Arena (/eɪ/ vs /æ/) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
          <div>
            <div className="text-xs font-bold text-blue-700 uppercase">
              {lesson.pages} · Cặp từ đối chiếu cốt lõi · {lesson.patternBadge}
            </div>
            <p className="mt-1 text-xs font-medium text-slate-600">{lesson.stressRule}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Left: /eɪ/ */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-blue-700 uppercase">
                  Trường hợp 1 · [a] đọc là /eɪ/
                </div>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-extrabold text-slate-900">
                    {lesson.contrastLeft.word}
                  </span>
                  <span className="font-ipa text-lg font-bold text-blue-700">
                    {lesson.contrastLeft.ipa}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => speakEnglish(lesson.contrastLeft.word, { accent })}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white hover:bg-blue-800"
                  title={`Nghe ${lesson.contrastLeft.word}`}
                >
                  <Volume2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish(lesson.contrastLeft.word, { accent, slow: true })}
                  className="rounded-lg border border-blue-200 bg-white px-2 py-1 text-[11px] font-bold text-blue-800 hover:bg-blue-50"
                >
                  0.6x
                </button>
              </div>
            </div>
            <div className="mt-2 font-mono text-xs font-bold text-blue-900">
              Công thức: {lesson.eiRule}
            </div>
            <p className="mt-1.5 text-xs text-slate-700">{lesson.contrastLeft.reason}</p>
            <div className="mt-2.5 flex items-center justify-between border-t border-blue-200/60 pt-2 text-xs">
              <span>
                Đọc: <strong className="text-blue-800">{lesson.contrastLeft.vietGuide}</strong>
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                {lesson.contrastLeft.highlight}
              </span>
            </div>
          </div>

          {/* Right: /æ/ */}
          <div className="rounded-xl border border-red-200 bg-red-50/40 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Trường hợp 2 · [a] đọc là /æ/
                </div>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-extrabold text-slate-900">
                    {lesson.contrastRight.word}
                  </span>
                  <span className="font-ipa text-lg font-bold text-red-700">
                    {lesson.contrastRight.ipa}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => speakEnglish(lesson.contrastRight.word, { accent })}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-700 text-white hover:bg-red-800"
                  title={`Nghe ${lesson.contrastRight.word}`}
                >
                  <Volume2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish(lesson.contrastRight.word, { accent, slow: true })}
                  className="rounded-lg border border-red-200 bg-white px-2 py-1 text-[11px] font-bold text-red-800 hover:bg-red-50"
                >
                  0.6x
                </button>
              </div>
            </div>
            <div className="mt-2 font-mono text-xs font-bold text-red-900">
              Công thức: {lesson.aeRule}
            </div>
            <p className="mt-1.5 text-xs text-slate-700">{lesson.contrastRight.reason}</p>
            <div className="mt-2.5 flex items-center justify-between border-t border-red-200/60 pt-2 text-xs">
              <span>
                Đọc: <strong className="text-red-800">{lesson.contrastRight.vietGuide}</strong>
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                {lesson.contrastRight.highlight}
              </span>
            </div>
          </div>
        </div>

        {/* Step 3 Note Strip */}
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 px-4 py-3 text-xs text-slate-700">
          <strong className="text-emerald-800">{lesson.endingRuleTitle}:</strong>{' '}
          {lesson.endingRuleText}
        </div>
      </section>

      {/* 2. 4-Branch Book Mindmap + Featured 8 Examples */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <div className="text-xs font-bold text-slate-500 uppercase">
            Sơ đồ tư duy 4 bước chuẩn sách
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-xl border-2 border-slate-900 bg-slate-900 px-3.5 py-2.5 font-display text-sm font-extrabold tracking-wide text-white">
              {lesson.mindmapCenter}
            </div>
            <div className="flex-1 space-y-2">
              {lesson.mindmapBranches.map((br) => {
                const borderTone =
                  br.tone === 'red'
                    ? 'border-l-red-600 bg-red-50/40'
                    : br.tone === 'amber'
                    ? 'border-l-amber-500 bg-amber-50/40'
                    : br.tone === 'emerald'
                    ? 'border-l-emerald-600 bg-emerald-50/40'
                    : 'border-l-blue-600 bg-blue-50/40';
                return (
                  <div
                    key={br.step}
                    className={`rounded-r-lg border border-slate-200 border-l-4 px-3 py-2 text-xs ${borderTone}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">{br.step}</span>
                      <span className="font-ipa font-bold text-blue-800">{br.label}</span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-600">{br.rule}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {lesson.exceptions && lesson.exceptions.length > 0 && (
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50/70 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-700" />
                Từ ngoại lệ cần ghi nhớ
              </div>
              <div className="mt-2 space-y-1.5">
                {lesson.exceptions.map((ex) => (
                  <div
                    key={ex.word}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 text-xs border border-amber-200"
                  >
                    <div>
                      <strong className="font-display text-slate-900">{ex.word}</strong>{' '}
                      <span className="font-ipa font-bold text-red-700">{ex.ipa}</span>
                      <div className="text-[11px] text-slate-600">{ex.note}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-blue-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Featured 8 Book Showcase Words */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-bold text-blue-700 uppercase">
              8 Từ mẫu minh họa trong bài (bấm nghe hoặc giải mã)
            </div>
            <span className="text-[11px] font-semibold text-slate-500">
              <span className="text-blue-700">● /eɪ/</span> ·{' '}
              <span className="text-red-700">● /æ/</span>
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {lesson.featuredWords.map((fw) => (
              <div
                key={fw.word}
                className={`flex flex-col justify-between rounded-xl border p-3 ${
                  fw.isException
                    ? 'border-amber-300 bg-amber-50/50'
                    : fw.sound === '/eɪ/'
                    ? 'border-blue-200/80 bg-blue-50/30'
                    : 'border-red-200/80 bg-red-50/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-sm font-extrabold text-slate-900">
                      {fw.word}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(fw.word, { accent })}
                      className="text-slate-500 hover:text-blue-700"
                      title={`Nghe ${fw.word}`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div
                    className={`font-ipa text-xs font-bold ${
                      fw.sound === '/eɪ/' ? 'text-blue-700' : 'text-red-700'
                    }`}
                  >
                    {fw.ipa}
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-slate-500">{fw.cue}</div>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-1.5 text-[10px]">
                  <span className="truncate text-slate-600">{fw.meaning}</span>
                  <button
                    type="button"
                    onClick={() => onDecodeWord(fw.word)}
                    className="shrink-0 font-bold text-blue-700 hover:underline"
                  >
                    Mở
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Section ONLY on Bài 20 (Page 95): Sơ đồ 4 Nhóm Phụ Âm */}
      {lesson.id === 'p94_97' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="text-xs font-bold text-emerald-700 uppercase">
                Trang 95 · Bản đồ 4 Nhóm PHỤ ÂM (cực quan trọng để tự viết phiên âm!)
              </div>
              <h3 className="mt-0.5 font-display text-base font-extrabold text-slate-900">
                Nhớ ngay 12 Phụ âm GIỮ NGUYÊN (mặt chữ viết sao → phiên âm viết y hệt)
              </h3>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs">
              Ví dụ: <strong className="font-display text-slate-900">map</strong> →{' '}
              <span className="font-ipa font-bold text-emerald-800">/mæp/</span> (
              <code>[m] → /m/</code>, <code>[p] → /p/</code> giữ nguyên)
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {P95_CONSONANT_4_GROUPS.map((grp) => {
              const cardCls =
                grp.tone === 'emerald'
                  ? 'border-emerald-300 bg-emerald-50/50'
                  : grp.tone === 'red'
                  ? 'border-red-200 bg-red-50/30'
                  : grp.tone === 'amber'
                  ? 'border-amber-200 bg-amber-50/30'
                  : 'border-slate-200 bg-[#F8FAFC]';
              return (
                <div key={grp.num} className={`rounded-xl border p-4 ${cardCls}`}>
                  <div className="text-xs font-bold text-slate-900">
                    Nhóm {grp.num} · {grp.title}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {grp.letters.map((lt) => (
                      <span
                        key={lt}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-xs font-bold text-slate-900"
                      >
                        {lt}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2.5 text-[11px] leading-relaxed text-slate-600">{grp.note}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Interactive Book Practice Table (Quiz /eɪ/ vs /æ/ OR Listen & Study Mode) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="text-xs font-bold text-red-700 uppercase">
              Bảng từ Thực hành {lesson.pages} ({lesson.practiceWords.length} từ chuẩn sách)
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {quizMode
                ? 'Chế độ Tự phản xạ: Nhìn mặt chữ và bấm chọn [a] đọc là /eɪ/ hay /æ/ — hệ thống sẽ tự chấm và phát âm ngay!'
                : 'Chế độ Đọc & Nghe: Xem đầy đủ phiên âm IPA, dấu hiệu nhận diện và bấm bất kỳ từ nào để nghe.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {quizMode && answeredCount > 0 && (
              <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                Đúng {correctCount}/{lesson.practiceWords.length}
              </span>
            )}
            <button
              type="button"
              onClick={() => setQuizMode((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              {quizMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {quizMode ? 'Hiện toàn bộ IPA' : 'Ẩn IPA để tự đoán'}
            </button>
            {!quizMode && (
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold">
                {(['all', '/eɪ/', '/æ/'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilterSound(f)}
                    className={`rounded-md px-2 py-1 ${
                      filterSound === f ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    {f === 'all' ? 'Tất cả' : f}
                  </button>
                ))}
              </div>
            )}
            {quizMode && answeredCount > 0 && (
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

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {(quizMode ? lesson.practiceWords : visiblePractice).map((item) => {
            const chosen = picks[item.word];
            const isRight = chosen === item.sound;

            if (!quizMode) {
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => speakEnglish(item.word, { accent })}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-left transition-colors hover:border-blue-300 hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-sm font-extrabold text-slate-900">
                      {item.word}
                    </span>
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </div>
                  <span
                    className={`mt-0.5 font-ipa text-xs font-bold ${
                      item.sound === '/eɪ/' ? 'text-blue-700' : 'text-red-700'
                    }`}
                  >
                    {item.ipa}
                  </span>
                  <span className="mt-1 font-mono text-[10px] text-slate-500">{item.cue}</span>
                </button>
              );
            }

            return (
              <div
                key={item.word}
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
                  <div className="mt-1 text-[10px] text-slate-400">Chọn âm của [a]:</div>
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

      {/* Final Synthesis Banner on Lesson 23 (Trang 104) */}
      {lesson.id === 'p103_104' && (
        <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white sm:p-6">
          <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Bí kíp 1 câu nhớ trọn 6 bài (Bài 18 → Bài 23)
          </div>
          <h3 className="mt-1 font-display text-lg font-extrabold">
            Mọi cặp đối chiếu của Nguyên âm [a] đều tuân theo ĐÚNG 1 quy luật vàng:
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-4">
              <div className="font-ipa text-lg font-extrabold text-sky-300">[a] → /eɪ/</div>
              <p className="mt-1 text-xs text-slate-200">
                Khi <strong>[a] + ĐÚNG 1 phụ âm (trừ r)</strong> + đuôi mở{' '}
                <strong className="text-amber-300">[e · le · ing · y · ey]</strong>
              </p>
              <div className="mt-1.5 text-[11px] text-slate-400">
                table · baking · hate · amaze · lady · awaking
              </div>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-4">
              <div className="font-ipa text-lg font-extrabold text-rose-300">[a] → /æ/</div>
              <p className="mt-1 text-xs text-slate-200">
                Khi <strong>[a] + 2 phụ âm trở lên</strong> hoặc đứng trong âm đóng (không có [e] câm)
              </p>
              <div className="mt-1.5 text-[11px] text-slate-400">
                apple · backing · hat · amass · daddy · attacking
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default function Pages84To104View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages105To125,
}: Pages84To104ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter84Id>('p84_86');

  // Chặng 1 (Bài 17 · Trang 84-86) states
  const [vrTab, setVrTab] = useState<'schwa' | 'special'>('schwa');
  const [vrAnswers, setVrAnswers] = useState<Record<string, string>>({ standard: '/ə/' });

  const chapterIdx = CHAPTERS_84_104.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_84_104[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const goChapter = (id: Chapter84Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activePart3Lesson = PART3_A_LESSONS.find((l) => l.id === activeChapter);
  const vrScore = P86_VR_QUIZ.filter((q) => vrAnswers[q.word] === q.correct).length;

  return (
    <div className="space-y-6">
      {/* 7-Stage Stepper (Trang 84 -> Trang 104) */}
      <nav
        aria-label="Chọn chặng từ Trang 84 đến Trang 104"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7"
      >
        {CHAPTERS_84_104.map((ch, idx) => {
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
                  <span className="font-mono text-[10px] font-semibold text-slate-400">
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
              {currentChapter.partLabel} · Chặng {chapterIdx + 1} / 7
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
      {/* CHẶNG 1 · TRANG 84 – 86: BÀI 17 · [ar, er, ir, or, ur]            */}
      {/* ================================================================= */}
      {activeChapter === 'p84_86' && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-5 lg:col-span-5">
              <div className="font-ipa text-xl font-extrabold text-sky-800">
                QL #1: [ar, er, ir, or, ur] → /ə/
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                Quy tắc chung cực gọn cho bài cuối Phần II
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Cả 5 tổ hợp <strong>[ar, er, ir, or, ur]</strong> khi ở âm tiết KHÔNG nhấn trọng âm đều thường viết phiên âm là{' '}
                <strong className="font-ipa text-sky-800">/ə/</strong> — đọc nhẹ thành{' '}
                <strong>[ơ – huyền – ờ]</strong>!
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 lg:col-span-7">
              <div className="text-xs font-bold text-amber-800 uppercase">
                QL #2 · Một số từ giữ âm dài/đôi (vẫn thêm Dấu Huyền!)
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {[
                  { k: '[ar]', v: '/ɑː/', ex: 'avatar' },
                  { k: '[er]', v: '/ɜː/', ex: 'expert' },
                  { k: '[ir]', v: '/aɪ/', ex: 'một số từ' },
                  { k: '[or]', v: '/ɔː/', ex: 'formality' },
                  { k: '[ur]', v: '/jʊ/', ex: 'curator' },
                ].map((item) => (
                  <div
                    key={item.k}
                    className="rounded-xl border border-amber-200 bg-white p-2.5 text-center"
                  >
                    <div className="font-mono text-xs font-bold text-slate-900">{item.k}</div>
                    <div className="font-ipa text-sm font-extrabold text-amber-700">{item.v}</div>
                    <div className="mt-0.5 text-[10px] text-slate-500">{item.ex}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Rule Examples */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="text-xs font-bold text-blue-700 uppercase">
                Trang 84 – 86 · Ví dụ chuẩn sách Bài 17
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setVrTab('schwa')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    vrTab === 'schwa'
                      ? 'bg-sky-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #1: Thành /ə/ (ờ)
                </button>
                <button
                  type="button"
                  onClick={() => setVrTab('special')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    vrTab === 'special'
                      ? 'bg-amber-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  QL #2: Ngoại lệ (/ɑː, ɜː, ɔː, jʊ/)
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {(vrTab === 'schwa' ? P85_VR_RULE1_SCHWA : P86_VR_RULE2_SPECIAL).map((ex) => (
                <div
                  key={ex.word}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-display text-lg font-extrabold text-slate-900">
                          {ex.word}
                        </div>
                        <div className="font-ipa text-sm font-bold text-blue-700">{ex.ipa}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.word, { accent })}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-2 text-xs font-semibold text-sky-700">
                      {ex.target} → <span className="font-ipa">{ex.result}</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{ex.note}</p>
                  </div>
                  <div className="mt-3 border-t border-slate-200/70 pt-2 text-xs">
                    <strong className="text-emerald-700">{ex.vietGuide}</strong>{' '}
                    <span className="text-[11px] text-slate-500">({ex.meaning})</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Mini-quiz 8 words */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Thực hành nhanh Bài 17 · Phân biệt /ə/ vs Ngoại lệ (8 từ)
                </div>
                <p className="mt-0.5 text-xs text-slate-600">
                  Chọn đúng ký hiệu phiên âm của tổ hợp [ar, er, or, ur] không nhấn trọng âm:
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                  Đúng {vrScore}/{P86_VR_QUIZ.length}
                </span>
                <button
                  type="button"
                  onClick={() => setVrAnswers({ standard: '/ə/' })}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {P86_VR_QUIZ.map((q) => {
                const chosen = vrAnswers[q.word];
                const isRight = chosen === q.correct;
                return (
                  <div
                    key={q.word}
                    className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                      chosen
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
                          className="text-slate-500 hover:text-blue-700"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Âm cần xét: <strong className="text-sky-700">{q.target}</strong>
                      </div>

                      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                        {q.options.map((opt) => {
                          const selected = chosen === opt;
                          let cls = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                          if (selected && opt === q.correct) {
                            cls = 'border-emerald-600 bg-emerald-600 text-white';
                          } else if (selected && opt !== q.correct) {
                            cls = 'border-red-600 bg-red-600 text-white';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setVrAnswers((prev) => ({ ...prev, [q.word]: opt }))
                              }
                              className={`rounded-lg border py-1.5 font-ipa text-xs font-bold ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-2.5 border-t border-slate-200/70 pt-2 text-[11px] text-slate-600">
                      {chosen ? (
                        <>
                          <span className="font-ipa font-bold text-blue-700">{q.ipa}</span> ·{' '}
                          {q.explain}
                        </>
                      ) : (
                        <span>Nghĩa: {q.meaning}</span>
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
      {/* CHẶNG 2 – 7 · PHẦN III · BÀI 18 ĐẾN BÀI 23 (TRANG 87 – 104)       */}
      {/* ================================================================= */}
      {activePart3Lesson && (
        <Part3ALessonBody
          key={activePart3Lesson.id}
          lesson={activePart3Lesson}
          accent={accent}
          onDecodeWord={onDecodeWord}
        />
      )}

      {/* Bottom Prev / Next Chapter Bar */}
      <div className="flex items-center justify-between border-t border-slate-200 pt-5">
        <button
          type="button"
          disabled={chapterIdx <= 0}
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_84_104[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/7)
        </span>

        {chapterIdx < CHAPTERS_84_104.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_84_104[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Chặng tiếp ({CHAPTERS_84_104[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages105To125
                ? onOpenPages105To125()
                : onNavigate('curriculum', 'l-p3-2')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Học tiếp Trang 105 – 125 (Bài 24 – 29)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
