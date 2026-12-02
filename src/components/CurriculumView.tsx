import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Search,
  Volume2,
} from 'lucide-react';
import { CURRICULUM_PARTS, LESSONS } from '../data/curriculumData';
import { Accent, speakEnglish } from '../utils/speech';
import SyllablePitchVisual from './SyllablePitchVisual';
import LessonMindmapSvg from './LessonMindmapSvg';

interface CurriculumViewProps {
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  completedLessons: string[];
  onToggleComplete: (lessonId: string) => void;
  accent: Accent;
  onDecodeWord: (word: string) => void;
}

export default function CurriculumView({
  selectedLessonId,
  onSelectLesson,
  completedLessons,
  onToggleComplete,
  accent,
  onDecodeWord,
}: CurriculumViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [hideIpaMode, setHideIpaMode] = useState(false);
  const [revealedWords, setRevealedWords] = useState<Record<string, boolean>>({});

  const activeLesson = LESSONS.find((l) => l.id === selectedLessonId) || LESSONS[0];
  const activePart = CURRICULUM_PARTS.find((p) => p.id === activeLesson.partId) || CURRICULUM_PARTS[0];
  const activeIndex = LESSONS.findIndex((l) => l.id === activeLesson.id);

  const [activeBranchId, setActiveBranchId] = useState(activeLesson.mindmapBranches[0].id);

  useEffect(() => {
    setActiveBranchId(activeLesson.mindmapBranches[0].id);
    setRevealedWords({});
  }, [activeLesson.id]);

  const filteredParts = CURRICULUM_PARTS.map((part) => {
    const partLessons = LESSONS.filter((l) => {
      if (l.partId !== part.id) return false;
      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase();
      return (
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q) ||
        part.title.toLowerCase().includes(q) ||
        l.practiceWords.some((w) => w.word.toLowerCase().includes(q))
      );
    });
    return { part, lessons: partLessons };
  }).filter((group) => group.lessons.length > 0);

  const isCompleted = completedLessons.includes(activeLesson.id);

  const toggleWordReveal = (word: string) => {
    setRevealedWords((prev) => ({ ...prev, [word]: !prev[word] }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT RAIL: 13-Part Curriculum Navigator */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-100 p-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-bold text-slate-900">
                  Lộ trình 13 Phần
                </h2>
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                  {completedLessons.length}/{LESSONS.length}
                </span>
              </div>
              <div className="relative mt-3">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Tìm quy luật hoặc từ mẫu..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="custom-scroll max-h-[65vh] overflow-y-auto p-2.5 lg:max-h-[calc(100vh-12rem)]">
              {filteredParts.map(({ part, lessons }) => (
                <div key={part.id} className="mb-3 last:mb-0">
                  <div className="px-2.5 py-1.5 text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                    <span>{part.roman}</span>
                    <span className="mx-1.5 text-slate-300">·</span>
                    <span className="text-slate-700">{part.focusTag}</span>
                  </div>
                  <div className="space-y-1">
                    {lessons.map((lesson) => {
                      const active = lesson.id === activeLesson.id;
                      const done = completedLessons.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => onSelectLesson(lesson.id)}
                          className={`flex w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            active
                              ? 'bg-slate-900 text-white'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                active ? 'text-emerald-400' : 'text-emerald-600'
                              }`}
                            />
                          ) : (
                            <Circle
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                active ? 'text-slate-500' : 'text-slate-300'
                              }`}
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div
                              className={`text-[11px] font-semibold ${
                                active ? 'text-blue-300' : 'text-slate-400'
                              }`}
                            >
                              {lesson.lessonRef}
                            </div>
                            <div className="mt-0.5 text-xs font-semibold leading-snug">
                              {lesson.title}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              {filteredParts.length === 0 && (
                <p className="p-4 text-center text-xs text-slate-500">
                  Không tìm thấy bài học phù hợp với "{searchTerm}".
                </p>
              )}
            </div>
          </div>
        </aside>

        {/* RIGHT STAGE: Interactive Lesson Workspace */}
        <main className="space-y-6 lg:col-span-8 xl:col-span-9">
          {/* Lesson Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-semibold text-slate-500">
                <span className="text-blue-700">{activePart.roman}</span>
                <span className="mx-1.5 text-slate-300">·</span>
                <span>{activeLesson.lessonRef}</span>
                <span className="mx-1.5 text-slate-300">·</span>
                <span>{activePart.title}</span>
              </div>

              <button
                type="button"
                onClick={() => onToggleComplete(activeLesson.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {isCompleted ? 'Đã thuộc bài này' : 'Đánh dấu đã thuộc'}
              </button>
            </div>

            <h1 className="mt-2 font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {activeLesson.title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">{activeLesson.subtitle}</p>

            {/* Guiding Question Callout */}
            <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/60 px-4 py-3 text-sm text-blue-950">
              <span className="font-bold text-blue-800">? CÂU HỎI MỞ ĐẦU: </span>
              {activeLesson.guidingQuestion}
            </div>
          </div>

          {/* 1. Contrast Pair Spotlight */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {activeLesson.contrastPair.map((item, idx) => (
              <div
                key={item.word}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-slate-500">
                        <span className={idx === 0 ? 'text-red-700' : 'text-emerald-700'}>
                          {idx === 0 ? '● ĐỐI CHIẾU 1' : '● ĐỐI CHIẾU 2'}
                        </span>
                        <span className="mx-1.5 text-slate-300">·</span>
                        <span>{item.ruleBadge}</span>
                      </div>
                      <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
                        {item.word}
                      </h3>
                      <div className="font-ipa text-base font-semibold text-blue-700">
                        {item.ipa}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent })}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                        title="Nghe phát âm chuẩn"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, { accent, slow: true })}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-[11px] font-bold text-slate-600 hover:border-blue-300 hover:text-blue-700"
                        title="Nghe tốc độ chậm"
                      >
                        0.6x
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-slate-600">{item.meaning}</p>

                  <div className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3">
                    <SyllablePitchVisual syllables={item.syllables} />
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* 2. Interactive 4-Branch Lesson Mindmap SVG */}
          <LessonMindmapSvg
            centerWord={activeLesson.mindmapCenterWord}
            centerIpa={activeLesson.mindmapCenterIpa}
            branches={activeLesson.mindmapBranches}
            activeBranchId={activeBranchId}
            onSelectBranch={setActiveBranchId}
            onSpeakCenter={() => speakEnglish(activeLesson.mindmapCenterWord, { accent })}
          />

          {/* 3. Concise 3-Column Rule Summary Strip */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-bold text-red-700 uppercase">▲ Quy tắc Trọng âm</div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activeLesson.quickRules.stress}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-bold text-sky-700 uppercase">◆ Cách đọc Nguyên âm</div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activeLesson.quickRules.vowel}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-bold text-emerald-700 uppercase">✓ Mẹo nhớ nhanh</div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activeLesson.quickRules.toneTip}
              </p>
            </div>
          </section>

          {/* 4. Interactive Practice Words Table with Self-Check Mode */}
          <section className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Bảng từ luyện đọc theo quy luật ({activeLesson.practiceWords.length} từ)
                </h3>
                <p className="text-xs text-slate-500">
                  Bật chế độ "Tự đọc" để che phiên âm, đọc nhẩm theo quy luật rồi bấm loa kiểm tra!
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setHideIpaMode((prev) => !prev);
                  setRevealedWords({});
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  hideIpaMode
                    ? 'bg-blue-700 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {hideIpaMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                {hideIpaMode ? 'Đang ẩn phiên âm (Hiện tất cả)' : 'Chế độ Tự Đọc (Ẩn phiên âm)'}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Từ vựng</th>
                    <th className="px-4 py-3">Phiên âm IPA</th>
                    <th className="px-4 py-3">Ghép Dấu Tiếng Việt</th>
                    <th className="px-4 py-3">Giải thích quy luật</th>
                    <th className="px-5 py-3 text-right">Nghe / Phân tích</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeLesson.practiceWords.map((item) => {
                    const isHidden = hideIpaMode && !revealedWords[item.word];
                    return (
                      <tr key={item.word} className="hover:bg-slate-50/60">
                        <td className="px-5 py-3.5">
                          <div className="font-display font-bold text-slate-900">{item.word}</div>
                          <div className="text-xs text-slate-500">{item.meaning}</div>
                        </td>
                        <td className="px-4 py-3.5">
                          {isHidden ? (
                            <button
                              type="button"
                              onClick={() => toggleWordReveal(item.word)}
                              className="rounded-md border border-dashed border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-500 hover:border-blue-400 hover:text-blue-700"
                            >
                              Bấm xem IPA
                            </button>
                          ) : (
                            <span className="font-ipa font-semibold text-blue-700">{item.ipa}</span>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          {isHidden ? (
                            <span className="text-xs text-slate-400">•••••</span>
                          ) : (
                            <span className="font-semibold text-red-700">{item.vietGuide}</span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-600">
                          <span className="font-mono font-semibold text-slate-800">
                            [{item.focusLetter}]
                          </span>{' '}
                          — {item.note}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => speakEnglish(item.word, { accent })}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                              title="Nghe chuẩn"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDecodeWord(item.word)}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
                            >
                              Giải mã
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Optional Exceptions Callout */}
          {activeLesson.exceptions && activeLesson.exceptions.length > 0 && (
            <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                Từ ngoại lệ cần lưu ý
              </div>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {activeLesson.exceptions.map((ex) => (
                  <button
                    key={ex.word}
                    type="button"
                    onClick={() => speakEnglish(ex.word, { accent })}
                    className="flex flex-col rounded-lg border border-amber-200/80 bg-white p-3 text-left hover:border-amber-400"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">{ex.word}</span>
                      <span className="font-ipa text-xs font-semibold text-amber-800">
                        {ex.ipa}
                      </span>
                    </div>
                    <span className="mt-1 text-xs text-slate-600">{ex.note}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Prev / Next Lesson Footer */}
          <div className="flex items-center justify-between border-t border-slate-200 pt-4">
            <button
              type="button"
              disabled={activeIndex <= 0}
              onClick={() => activeIndex > 0 && onSelectLesson(LESSONS[activeIndex - 1].id)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Bài trước
            </button>

            <span className="font-mono text-xs text-slate-500 tabular-nums">
              Chuyên đề {activeIndex + 1} / {LESSONS.length}
            </span>

            <button
              type="button"
              disabled={activeIndex >= LESSONS.length - 1}
              onClick={() =>
                activeIndex < LESSONS.length - 1 && onSelectLesson(LESSONS[activeIndex + 1].id)
              }
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Bài tiếp theo
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
