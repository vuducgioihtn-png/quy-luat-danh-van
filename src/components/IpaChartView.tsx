import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { IPA_ITEMS, IpaItem } from '../data/ipaData';
import { Accent, speakEnglish } from '../utils/speech';

interface IpaChartViewProps {
  accent: Accent;
  onDecodeWord: (word: string) => void;
}

export default function IpaChartView({ accent, onDecodeWord }: IpaChartViewProps) {
  const [selected, setSelected] = useState<IpaItem>(IPA_ITEMS[8]); // default to /æ/ (apple)

  const monophthongs = IPA_ITEMS.filter((i) => i.category === 'monophthong');
  const diphthongs = IPA_ITEMS.filter((i) => i.category === 'diphthong');
  const consonants = IPA_ITEMS.filter(
    (i) => i.category === 'consonant_voiceless' || i.category === 'consonant_voiced'
  );

  const handleSelect = (item: IpaItem) => {
    setSelected(item);
    if (item.examples[0]) {
      speakEnglish(item.examples[0].word, { accent });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 border-b border-slate-200 pb-5">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
          Phần I · Bài 8 · Bảng Phiên Âm Quốc Tế
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
          Bảng 44 Âm IPA Trực Quan
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Bấm vào từng ký hiệu âm để nghe từ mẫu, xem hướng dẫn đặt khẩu hình miệng và vị trí quy
          luật trong sách.
        </p>
      </div>

      {/* Two-Zone Layout: Interactive Grid Left (7 cols) + Inspector Deck Right (5 cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* 12 Nguyên âm đơn */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-900">
                12 Nguyên âm đơn (Monophthongs)
              </h2>
              <span className="text-xs text-slate-500">Dấu (ː) = kéo dài hơi</span>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {monophthongs.map((item) => {
                const isSelected = selected.symbol === item.symbol;
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`flex flex-col items-center justify-center rounded-xl border py-3 transition-colors ${
                      isSelected
                        ? 'border-red-600 bg-red-600 text-white shadow-sm'
                        : 'border-slate-200 bg-red-50/40 text-slate-900 hover:border-red-300 hover:bg-red-50'
                    }`}
                  >
                    <span className="font-ipa text-xl font-bold">{item.symbol}</span>
                    <span
                      className={`mt-1 text-[10px] font-medium ${
                        isSelected ? 'text-red-100' : 'text-slate-500'
                      }`}
                    >
                      {item.examples[0]?.word}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 8 Nguyên âm đôi */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-900">
                8 Nguyên âm đôi (Diphthongs)
              </h2>
              <span className="text-xs text-slate-500">Lướt mượt từ âm 1 sang âm 2</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {diphthongs.map((item) => {
                const isSelected = selected.symbol === item.symbol;
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`flex flex-col items-center justify-center rounded-xl border py-3 transition-colors ${
                      isSelected
                        ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                        : 'border-slate-200 bg-sky-50/40 text-slate-900 hover:border-sky-300 hover:bg-sky-50'
                    }`}
                  >
                    <span className="font-ipa text-xl font-bold">{item.symbol}</span>
                    <span
                      className={`mt-1 text-[10px] font-medium ${
                        isSelected ? 'text-sky-100' : 'text-slate-500'
                      }`}
                    >
                      {item.examples[0]?.word}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 24 Phụ âm */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-sm font-bold text-slate-900">
                24 Phụ âm (Consonants)
              </h2>
              <div className="flex items-center gap-3 text-[11px] font-semibold">
                <span className="text-amber-700">○ Vô thanh (không rung cổ)</span>
                <span className="text-emerald-700">● Hữu thanh (rung cổ họng)</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {consonants.map((item) => {
                const isSelected = selected.symbol === item.symbol;
                const isVoiceless = item.category === 'consonant_voiceless';
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`flex flex-col items-center justify-center rounded-xl border py-3 transition-colors ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                        : isVoiceless
                        ? 'border-slate-200 bg-amber-50/40 text-slate-900 hover:border-amber-300 hover:bg-amber-50'
                        : 'border-slate-200 bg-emerald-50/40 text-slate-900 hover:border-emerald-300 hover:bg-emerald-50'
                    }`}
                  >
                    <span className="font-ipa text-xl font-bold">{item.symbol}</span>
                    <span
                      className={`mt-1 text-[10px] font-medium ${
                        isSelected
                          ? 'text-slate-300'
                          : isVoiceless
                          ? 'text-amber-700'
                          : 'text-emerald-700'
                      }`}
                    >
                      {isVoiceless ? '○ Vô thanh' : '● Hữu thanh'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* RIGHT INSPECTOR DECK (5 cols) */}
        <aside className="lg:col-span-5">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <div className="text-xs font-semibold text-blue-700">
                  {selected.categoryLabel}
                  {selected.lengthType ? ` · ${selected.lengthType}` : ''}
                </div>
                <div className="mt-1 font-ipa text-5xl font-extrabold text-slate-900">
                  /{selected.symbol}/
                </div>
              </div>

              {selected.examples[0] && (
                <button
                  type="button"
                  onClick={() => speakEnglish(selected.examples[0].word, { accent })}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Volume2 className="h-4 w-4" />
                  Nghe mẫu "{selected.examples[0].word}"
                </button>
              )}
            </div>

            {/* Pronunciation Guides */}
            <div className="mt-5 space-y-4">
              <div>
                <div className="text-xs font-bold text-red-700 uppercase">
                  Cách liên hệ Tiếng Việt
                </div>
                <p className="mt-1 text-sm font-medium text-slate-900">
                  {selected.vietnameseCue}
                </p>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500 uppercase">
                  Khẩu hình miệng &amp; vị trí lưỡi
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {selected.mouthGuide}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs leading-relaxed text-emerald-950">
                <strong className="text-emerald-800">✓ Quy luật trong sách: </strong>
                {selected.bookTip}
              </div>
            </div>

            {/* Book Example Words */}
            <div className="mt-5 border-t border-slate-100 pt-5">
              <h3 className="font-display text-xs font-bold text-slate-500 uppercase">
                Từ ví dụ trong sách (bấm để nghe)
              </h3>
              <div className="mt-3 space-y-2">
                {selected.examples.map((ex) => (
                  <div
                    key={ex.word}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-slate-900">
                          {ex.word}
                        </span>
                        <span className="font-ipa text-xs font-semibold text-blue-700">
                          {ex.ipa}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Chữ <strong className="text-slate-700">[{ex.highlight}]</strong> ·{' '}
                        {ex.meaning}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.word, { accent })}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                        title="Nghe chuẩn"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDecodeWord(ex.word)}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
                      >
                        Giải mã
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
