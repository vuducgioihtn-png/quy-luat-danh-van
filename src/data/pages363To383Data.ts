export interface MindmapNode363 {
  step: string;
  label: string;
  detail: string;
  color: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface PracticeWord363 {
  word: string;
  ipa: string;
  sound: string;
  group: string;
  table: 1 | 2 | 3;
  stressHint: string;
  highlightNote?: string;
}

export interface BranchItem363 {
  id: string;
  phoneme: string;
  rule: string;
  examples: { word: string; ipa: string; highlight: string }[];
  tip: string;
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface MinimalPair363 {
  doubleR: { word: string; ipa: string; meaning: string };
  singleR: { word: string; ipa: string; meaning: string };
}

export interface NounVerbShift363 {
  word: string;
  verbIpa: string;
  verbMeaning: string;
  nounIpa: string;
  nounMeaning: string;
  note?: string;
}

export interface ExceptionWord363 {
  word: string;
  ipa: string;
  note: string;
}

export interface RapidQuiz363 {
  word: string;
  ipa: string;
  question: string;
  options: string[];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 363–364 · BÀI 108 TIẾP & THỰC HÀNH ([ar] → /ɑː/ vs /eə/)
// =========================================================================

export const B108_MINDMAP: MindmapNode363[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở âm (1)", detail: 'Từ 2 âm tiết có đuôi [ing] → trọng âm rơi vào âm tiết đầu tiên [pa]', color: 'rose' },
  { step: '2. Âm [a]', label: '[ar] + nguyên âm → /eə/', detail: 'Chỉ chữ [a] đọc thành /eə/, phụ âm [r] giữ nguyên kéo sang âm sau', color: 'amber' },
  { step: '3. Âm [ng]', label: '[ng] → /ŋ/', detail: 'Đuôi [ing] đọc nhẹ thành /ɪŋ/ (thêm dấu huyền)', color: 'emerald' },
  { step: '4. Âm [p, r]', label: 'Giữ nguyên /p, r/', detail: 'Ghép mượt [pa] /ˈpeə/ + [ring] /rɪŋ/ → /ˈpeə.rɪŋ/', color: 'indigo' },
];

export const B108_DOUBLE_VS_SINGLE_R: MinimalPair363[] = [
  {
    doubleR: { word: 'barring', ipa: '/ˈbɑː.rɪŋ/', meaning: 'trừ ra · [ar]+[r] (PA) → /ɑː/' },
    singleR: { word: 'baring', ipa: '/ˈbeə.rɪŋ/', meaning: 'để trần · [ar]+[i] (NA) → /eə/' },
  },
  {
    doubleR: { word: 'sparring', ipa: '/ˈspɑː.rɪŋ/', meaning: 'đấu tập · [ar]+[r] (PA) → /ɑː/' },
    singleR: { word: 'sparing', ipa: '/ˈspeə.rɪŋ/', meaning: 'tiết kiệm · [ar]+[i] (NA) → /eə/' },
  },
  {
    doubleR: { word: 'starring', ipa: '/ˈstɑː.rɪŋ/', meaning: 'đóng vai chính · [ar]+[r] → /ɑː/' },
    singleR: { word: 'staring', ipa: '/ˈsteə.rɪŋ/', meaning: 'nhìn chằm chằm · [ar]+[i] → /eə/' },
  },
  {
    doubleR: { word: 'scarring', ipa: '/ˈskɑː.rɪŋ/', meaning: 'gây sẹo · [ar]+[r] (PA) → /ɑː/' },
    singleR: { word: 'scaring', ipa: '/ˈskeə.rɪŋ/', meaning: 'làm sợ · [ar]+[i] (NA) → /eə/' },
  },
];

export const B108_PRACTICE_WORDS: PracticeWord363[] = [
  // Bảng từ 1 (Trang 364 · 20 từ)
  { word: 'arching', ipa: '/ˈɑː.tʃɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [ch] → /ɑː/ · [ch]→/tʃ/' },
  { word: 'arming', ipa: '/ˈɑː.mɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [m] → /ɑː/' },
  { word: 'barging', ipa: '/ˈbɑː.dʒɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [g] → /ɑː/ · [g]+[i]→/dʒ/' },
  { word: 'barking', ipa: '/ˈbɑː.kɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [k] → /ɑː/' },
  { word: 'barring', ipa: '/ˈbɑː.rɪŋ/', sound: '/ɑː/', group: '[ar] + [r] (gấp đôi rr) → /ɑː/', table: 1, stressHint: 'Có 2 chữ [r] ([ar]+[r]) → đọc /ɑː/!', highlightNote: 'Phân biệt với baring /ˈbeə.rɪŋ/ (chỉ 1 chữ r).' },
  { word: 'carding', ipa: '/ˈkɑː.dɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [d] → /ɑː/' },
  { word: 'carping', ipa: '/ˈkɑː.pɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [p] → /ɑː/' },
  { word: 'carting', ipa: '/ˈkɑː.tɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [t] → /ɑː/' },
  { word: 'carving', ipa: '/ˈkɑː.vɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [v] → /ɑː/' },
  { word: 'charming', ipa: '/ˈtʃɑː.mɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [m] → /ɑː/ · [ch]→/tʃ/' },
  { word: 'charging', ipa: '/ˈtʃɑː.dʒɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [g] → /ɑː/ · [g]+[i]→/dʒ/' },
  { word: 'charring', ipa: '/ˈtʃɑː.rɪŋ/', sound: '/ɑː/', group: '[ar] + [r] (gấp đôi rr) → /ɑː/', table: 1, stressHint: 'Gấp đôi [rr] → [ar]+[r] đọc /ɑː/' },
  { word: 'charting', ipa: '/ˈtʃɑː.tɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [t] → /ɑː/' },
  { word: 'darling', ipa: '/ˈdɑː.lɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [l] → /ɑː/' },
  { word: 'darning', ipa: '/ˈdɑː.nɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [n] → /ɑː/' },
  { word: 'darting', ipa: '/ˈdɑː.tɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [t] → /ɑː/' },
  { word: 'farming', ipa: '/ˈfɑː.mɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [m] → /ɑː/' },
  { word: 'farthing', ipa: '/ˈfɑː.ðɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [th] → /ɑː/ · [th]→/ð/' },
  { word: 'guarding', ipa: '/ˈɡɑː.dɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[gu] nhấn → /ɡ/ · [ar]+[d] → /ɑː/' },
  { word: 'harking', ipa: '/ˈhɑː.kɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [k] → /ɑː/' },

  // Bảng từ 2 (Trang 364 · 20 từ)
  { word: 'harming', ipa: '/ˈhɑː.mɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [m] → /ɑː/' },
  { word: 'harping', ipa: '/ˈhɑː.pɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [p] → /ɑː/' },
  { word: 'jarring', ipa: '/ˈdʒɑː.rɪŋ/', sound: '/ɑː/', group: '[ar] + [r] (gấp đôi rr) → /ɑː/', table: 2, stressHint: 'Gấp đôi [rr] → /ˈdʒɑː.rɪŋ/' },
  { word: 'larking', ipa: '/ˈlɑː.kɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [k] → /ɑː/' },
  { word: 'marching', ipa: '/ˈmɑː.tʃɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [ch] → /ɑː/' },
  { word: 'marking', ipa: '/ˈmɑː.kɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [k] → /ɑː/' },
  { word: 'marring', ipa: '/ˈmɑː.rɪŋ/', sound: '/ɑː/', group: '[ar] + [r] (gấp đôi rr) → /ɑː/', table: 2, stressHint: 'Gấp đôi [rr] → /ˈmɑː.rɪŋ/' },
  { word: 'parking', ipa: '/ˈpɑː.kɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: 'Từ mẫu Bài 108 · [ar]+[k] → /ɑː/' },
  { word: 'parsing', ipa: '/ˈpɑː.zɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [s] → /ɑː/ · [s]→/z/' },
  { word: 'parting', ipa: '/ˈpɑː.tɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [t] → /ɑː/' },
  { word: 'sparking', ipa: '/ˈspɑː.kɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [k] → /ɑː/' },
  { word: 'snarling', ipa: '/ˈsnɑː.lɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [l] → /ɑː/' },
  { word: 'smarting', ipa: '/ˈsmɑː.tɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [t] → /ɑː/' },
  { word: 'sparring', ipa: '/ˈspɑː.rɪŋ/', sound: '/ɑː/', group: '[ar] + [r] (gấp đôi rr) → /ɑː/', table: 2, stressHint: 'Gấp đôi [rr] → khác sparing /ˈspeə.rɪŋ/' },
  { word: 'starling', ipa: '/ˈstɑː.lɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [l] → /ɑː/' },
  { word: 'starring', ipa: '/ˈstɑː.rɪŋ/', sound: '/ɑː/', group: '[ar] + [r] (gấp đôi rr) → /ɑː/', table: 2, stressHint: 'Gấp đôi [rr] → khác staring /ˈsteə.rɪŋ/' },
  { word: 'starting', ipa: '/ˈstɑː.tɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [t] → /ɑː/' },
  { word: 'starving', ipa: '/ˈstɑː.vɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [v] → /ɑː/' },
  { word: 'tarring', ipa: '/ˈtɑː.rɪŋ/', sound: '/ɑː/', group: '[ar] + [r] (gấp đôi rr) → /ɑː/', table: 2, stressHint: 'Gấp đôi [rr] → /ˈtɑː.rɪŋ/' },
  { word: 'scarring', ipa: '/ˈskɑː.rɪŋ/', sound: '/ɑː/', group: '[ar] + [r] (gấp đôi rr) → /ɑː/', table: 2, stressHint: 'Gấp đôi [rr] → khác scaring /ˈskeə.rɪŋ/' },
];

// =========================================================================
// CHẶNG 2 · TRANG 365–367 · BÀI 109 (various – capacious · [ar]+NA → /eə/)
// =========================================================================

export const B109_MINDMAP: MindmapNode363[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [va]", detail: 'Quy luật dấu hiệu [io]: trọng âm rơi vào nguyên âm ngay trước [io]', color: 'rose' },
  { step: '2. Âm [a]', label: '[ar] + nguyên âm → /eə/', detail: 'Sau [a] là [r]+[i] (nguyên âm) nên [a] đọc /eə/, giữ nguyên [r]', color: 'amber' },
  { step: '3. Âm [iou]', label: '[iou] → /i.ə/', detail: '[iou] KHÔNG đứng sau [s, g, c, t] nên đọc 2 nhịp /i.ə/ → /ri.əs/', color: 'emerald' },
  { step: '4. Âm [v, r]', label: 'Phụ âm [v, r] giữ nguyên', detail: 'Ghép tròn thành /ˈveə.ri.əs/ (khác capacious /kəˈpeɪ.ʃəs/)', color: 'indigo' },
];

export const B109_PRACTICE_WORDS: PracticeWord363[] = [
  // Bảng từ 1 (Trang 367 · 20 từ [ar]+NA → /eə/)
  { word: 'baring', ipa: '/ˈbeə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '1 chữ [r] + [i] → /ˈbeə.rɪŋ/' },
  { word: 'blaring', ipa: '/ˈbleə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'caring', ipa: '/ˈkeə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'daring', ipa: '/ˈdeə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'faring', ipa: '/ˈfeə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'flaring', ipa: '/ˈfleə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'glaring', ipa: '/ˈɡleə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'paring', ipa: '/ˈpeə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: 'Từ mẫu Bài 108 · [ar]+[i] → /eə/' },
  { word: 'raring', ipa: '/ˈreə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'scaring', ipa: '/ˈskeə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '1 chữ [r] → /ˈskeə.rɪŋ/' },
  { word: 'sharing', ipa: '/ˈʃeə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'snaring', ipa: '/ˈsneə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'sparing', ipa: '/ˈspeə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '1 chữ [r] → /ˈspeə.rɪŋ/' },
  { word: 'squaring', ipa: '/ˈskweə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[qu]→/kw/ · [ar]+[i] → /eə/' },
  { word: 'staring', ipa: '/ˈsteə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '1 chữ [r] → /ˈsteə.rɪŋ/' },
  { word: 'waring', ipa: '/ˈweə.rɪŋ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'garish', ipa: '/ˈɡeə.rɪʃ/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [i] → /eə/' },
  { word: 'glare', ipa: '/ɡleə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 1, stressHint: '[ar] + [e] (NA câm cuối) → /eə/' },
  { word: 'hare', ipa: '/heə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 1, stressHint: '[ar] + [e] cuối → /eə/' },
  { word: 'Mary', ipa: '/ˈmeə.ri/', sound: '/eə/', group: '[ar] + [i/e/y] → /eə/', table: 1, stressHint: '[ar] + [y] (nguyên âm) → /eə/' },

  // Bảng từ 2 (Trang 367 · 20 từ [are] & [ario / arius / arium])
  { word: 'blare', ipa: '/bleə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: '[ar] + [e] → /eə/' },
  { word: 'care', ipa: '/keə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: '[ar] + [e] → /eə/' },
  { word: 'dare', ipa: '/deə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: '[ar] + [e] → /eə/' },
  { word: 'fare', ipa: '/feə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: '[ar] + [e] → /eə/' },
  { word: 'bare', ipa: '/beə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: '[ar] + [e] → /eə/' },
  { word: 'declare', ipa: '/dɪˈkleə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: 'Tiền tố [de] → nhấn âm 2 [clare]' },
  { word: 'ensnare', ipa: '/ɪnˈsneə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: 'Tiền tố [en] → nhấn âm 2 [snare]' },
  { word: 'beware', ipa: '/bɪˈweə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: 'Tiền tố [be] → nhấn âm 2 [ware]' },
  { word: 'aware', ipa: '/əˈweə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: 'Tiền tố [a] → nhấn âm 2 [ware]' },
  { word: 'awareness', ipa: '/əˈweə.nəs/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: 'Gốc aware + [ness] → nhấn [ware]' },
  { word: 'compare', ipa: '/kəmˈpeə/', sound: '/eə/', group: '[are] cuối → /eə/', table: 2, stressHint: 'Tiền tố [com] → nhấn âm 2 [pare]' },
  { word: 'barium', ipa: '/ˈbeə.rɪ.əm/', sound: '/eə/', group: 'Trước [ia, io, iu] → /eə/', table: 2, stressHint: 'Trước [iu] → nhấn [ba] (/eə/)' },
  { word: 'hilarious', ipa: '/hɪˈleə.rɪ.əs/', sound: '/eə/', group: 'Trước [ia, io, iu] → /eə/', table: 2, stressHint: 'Trước [io] → nhấn [la] (/eə/)' },
  { word: 'precarious', ipa: '/prɪˈkeə.rɪ.əs/', sound: '/eə/', group: 'Trước [ia, io, iu] → /eə/', table: 2, stressHint: 'Trước [io] → nhấn [ca] (/eə/)' },
  { word: 'Ontario', ipa: '/ɒnˈteə.rɪ.əʊ/', sound: '/eə/', group: 'Trước [ia, io, iu] → /eə/', table: 2, stressHint: 'Trước [io] → nhấn [ta] (/eə/)' },
  { word: 'various', ipa: '/ˈveə.rɪ.əs/', sound: '/eə/', group: 'Trước [ia, io, iu] → /eə/', table: 2, stressHint: 'Từ mẫu Bài 109 · trước [io] → [va]' },
  { word: 'vicarious', ipa: '/vaɪˈkeə.rɪ.əs/', sound: '/eə/', group: 'Trước [ia, io, iu] → /eə/', table: 2, stressHint: 'Trước [io] → nhấn [ca] (/eə/)' },
  { word: 'scenario', ipa: '/sɪˈneə.rɪ.əʊ/', sound: '/eə/', group: 'Trước [ia, io, iu] → /eə/', table: 2, stressHint: 'Trước [io] → nhấn [na] (/eə/)' },
  { word: 'gregarious', ipa: '/ɡrɪˈɡeə.rɪ.əs/', sound: '/eə/', group: 'Trước [ia, io, iu] → /eə/', table: 2, stressHint: 'Trước [io] → nhấn [ga] (/eə/)' },
  { word: 'aquarium', ipa: '/əˈkweə.rɪ.əm/', sound: '/eə/', group: 'Trước [ia, io, iu] → /eə/', table: 2, stressHint: 'Trước [iu] → nhấn [qua] (/kweə/)' },
];

// =========================================================================
// CHẶNG 3 · TRANG 368–371 · BÀI 110 (departure – signature · Sơ đồ [AR] & [t])
// =========================================================================

export const B110_AR_BRANCHES: BranchItem363[] = [
  {
    id: 'ar-long-a',
    phoneme: '/ɑː/',
    rule: '[ar] + phụ âm (trừ R) hoặc gấp đôi [arr]',
    examples: [
      { word: 'departure', ipa: '/dɪˈpɑː.tʃə/', highlight: 'ar + t → /ɑː/' },
      { word: 'apartment', ipa: '/əˈpɑːt.mənt/', highlight: 'ar + t → /ɑː/' },
      { word: 'artificial', ipa: '/ˌɑː.tɪˈfɪ.ʃəl/', highlight: 'ar + t → /ɑː/' },
    ],
    tip: 'Cả 2 chữ [ar] gộp thành 1 âm dài /ɑː/ (Anh–Anh không cong lưỡi, Anh–Mỹ cong lưỡi /ɑːr/).',
    tone: 'rose',
  },
  {
    id: 'ar-ea',
    phoneme: '/eə/',
    rule: '[ar] + nguyên âm',
    examples: [
      { word: 'paring', ipa: '/ˈpeə.rɪŋ/', highlight: 'ar + i → /eə/' },
      { word: 'various', ipa: '/ˈveə.rɪ.əs/', highlight: 'ar + i → /eə/' },
      { word: 'compare', ipa: '/kəmˈpeə/', highlight: 'ar + e → /eə/' },
    ],
    tip: 'Chỉ chữ [a] biến thành /eə/, còn chữ [r] kéo về đầu âm tiết tiếp theo (nếu sau [r] còn nguyên âm phát âm).',
    tone: 'amber',
  },
  {
    id: 'ar-w-or',
    phoneme: '/ɔː/',
    rule: '[w] + [ar] + phụ âm',
    examples: [
      { word: 'warm', ipa: '/wɔːm/', highlight: 'w + ar + m → /ɔː/' },
      { word: 'warning', ipa: '/ˈwɔː.nɪŋ/', highlight: 'w + ar + n → /ɔː/' },
      { word: 'reward', ipa: '/rɪˈwɔːd/', highlight: 'w + ar + d → /ɔː/' },
    ],
    tip: 'Giống hiệu ứng tròn môi của chữ [w] ở Phần III: khi [w] đứng trước [ar]+PA, âm /ɑː/ kéo tròn thành /ɔː/!',
    tone: 'emerald',
  },
];

export const B110_CONSONANT_T_BRANCHES: BranchItem363[] = [
  {
    id: 't-sh',
    phoneme: '/ʃ/',
    rule: '[t] + [ia, ie, io]',
    examples: [
      { word: 'partial', ipa: '/ˈpɑː.ʃəl/', highlight: 't + ia → /ʃ/' },
      { word: 'martial', ipa: '/ˈmɑː.ʃəl/', highlight: 't + ia → /ʃ/' },
      { word: 'arbitration', ipa: '/ˌɑː.bɪˈtreɪ.ʃn/', highlight: 't + io → /ʃ/' },
    ],
    tip: 'Cụm [tia, tie, tio] bật hơi nhẹ /ʃ/ (trừ khi đứng sau [s] như question/combustion → /tʃ/).',
    tone: 'rose',
  },
  {
    id: 't-ch',
    phoneme: '/tʃ/',
    rule: '[t] + [u] thuộc âm KHÔNG nhấn trọng âm',
    examples: [
      { word: 'departure', ipa: '/dɪˈpɑː.tʃə/', highlight: 'ture → /tʃə/' },
      { word: 'signature', ipa: '/ˈsɪɡ.nə.tʃə/', highlight: 'ture → /tʃə/' },
      { word: 'picture', ipa: '/ˈpɪk.tʃə/', highlight: 'ture → /tʃə/' },
    ],
    tip: 'Đuôi [ture] không nhấn luôn đọc gọn là /tʃə/ (thêm dấu huyền).',
    tone: 'amber',
  },
  {
    id: 't-default',
    phoneme: '/t/',
    rule: 'Trường hợp còn lại',
    examples: [
      { word: 'artist', ipa: '/ˈɑː.tɪst/', highlight: 't giữ nguyên /t/' },
      { word: 'department', ipa: '/dɪˈpɑːt.mənt/', highlight: 't giữ nguyên /t/' },
      { word: 'carpet', ipa: '/ˈkɑː.pɪt/', highlight: 't giữ nguyên /t/' },
    ],
    tip: 'Bật hơi dứt khoát đầu lưỡi chạm lợi trên thành /t/.',
    tone: 'emerald',
  },
];

export const B110_MINDMAP: MindmapNode363[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [par]", detail: 'Quy luật [ture]: trước [ture] là phụ âm [r] → nhấn ngay trước [ture]', color: 'rose' },
  { step: '2. Âm [ar]', label: '[ar] → /ɑː/', detail: '[ar] + phụ âm [t] → cả 2 chữ [ar] đọc thành /ɑː/', color: 'amber' },
  { step: '3. Âm [t]', label: '[t] → /tʃ/', detail: '[t] + [u] ở âm không nhấn trọng âm nên [t] đọc là /tʃ/', color: 'emerald' },
  { step: '4. Âm [ure]', label: '[ure] → /ə/', detail: '[ure] không nhấn đọc /ə/ · tiền tố [de] → /dɪ/ ⇒ /dɪˈpɑː.tʃə/', color: 'indigo' },
];

export const B110_PRACTICE_WORDS: PracticeWord363[] = [
  // Bảng từ 1 (Trang 370 · 24 từ)
  { word: 'arch', ipa: '/ɑːtʃ/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [ch] → /ɑːtʃ/' },
  { word: 'art', ipa: '/ɑːt/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [t] → /ɑːt/' },
  { word: 'barge', ipa: '/bɑːdʒ/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [ge] → /bɑːdʒ/' },
  { word: 'bark', ipa: '/bɑːk/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [k] → /bɑːk/' },
  { word: 'arm', ipa: '/ɑːm/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [m] → /ɑːm/' },
  { word: 'card', ipa: '/kɑːd/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [d] → /kɑːd/' },
  { word: 'arbor', ipa: '/ˈɑː.bə/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: 'Đuôi [or] → nhấn âm 1 [ar]' },
  { word: 'alarm', ipa: '/əˈlɑːm/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: 'Tiền tố [a] → nhấn âm 2 [larm]' },
  { word: 'apart', ipa: '/əˈpɑːt/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: 'Tiền tố [a] → nhấn âm 2 [part]' },
  { word: 'arctic', ipa: '/ˈɑːk.tɪk/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: 'Đuôi [ic] → nhấn ngay trước [arc]' },
  { word: 'artist', ipa: '/ˈɑː.tɪst/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: 'Gốc [art] + [ist] → nhấn [ar]' },
  { word: 'carnage', ipa: '/ˈkɑː.nɪdʒ/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: 'Đuôi [age] → nhấn âm 1 · [age]→/ɪdʒ/' },
  { word: 'carpet', ipa: '/ˈkɑː.pɪt/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '2 âm tiết [et] → nhấn âm 1 [car]' },
  { word: 'army', ipa: '/ˈɑː.mi/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '2 âm tiết [y] → nhấn âm 1 [ar]' },
  { word: 'cargo', ipa: '/ˈkɑː.ɡəʊ/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: 'Nhấn âm 1 [car] · [o] cuối → /əʊ/' },
  { word: 'carnal', ipa: '/ˈkɑː.nl/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '2 âm tiết [al] → nhấn âm 1 [car]' },
  { word: 'carton', ipa: '/ˈkɑː.tən/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: 'Nhấn âm 1 [car] · [on] → /ən/' },
  { word: 'barber', ipa: '/ˈbɑː.bə/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '2 âm tiết [er] → nhấn [bar], [er]→/ə/' },
  { word: 'darter', ipa: '/ˈdɑː.tə/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '2 âm tiết [er] → nhấn [dar]' },
  { word: 'debark', ipa: '/dɪˈbɑːk/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: 'Tiền tố [de] → nhấn âm 2 [bark]' },
  { word: 'farce', ipa: '/fɑːs/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [c] → /ɑː/ · [ce] → /s/' },
  { word: 'farm', ipa: '/fɑːm/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [m] → /fɑːm/' },
  { word: 'farther', ipa: '/ˈfɑː.ðə/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [th] → /ɑː/ · [er]→/ə/' },
  { word: 'garb', ipa: '/ɡɑːb/', sound: '/ɑː/', group: 'Bảng ① · 1–2 âm tiết', table: 1, stressHint: '[ar] + [b] → /ɡɑːb/' },

  // Bảng từ 2 (Trang 371 · 20 từ đa âm tiết)
  { word: 'artery', ipa: '/ˈɑː.tə.ri/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: '3 âm tiết [y] → nhấn âm 1 [ar]' },
  { word: 'alarming', ipa: '/əˈlɑː.mɪŋ/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: '[a]+NA+[ing] → nhấn âm 2 [lar]' },
  { word: 'artistry', ipa: '/ˈɑː.tɪ.stri/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: '3 âm tiết [y] → nhấn âm 1 [ar]' },
  { word: 'barnacle', ipa: '/ˈbɑː.nə.kl/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [le] (1 PA) → nhấn âm 1 [bar]' },
  { word: 'apartment', ipa: '/əˈpɑːt.mənt/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Gốc apart + [ment] → nhấn [part]' },
  { word: 'anarchical', ipa: '/æˈnɑː.kɪ.kəl/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [ical] → nhấn ngay trước [nar]' },
  { word: 'arbitrate', ipa: '/ˈɑː.bɪ.treɪt/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [ate] → cách 1 âm ở [ar]' },
  { word: 'arbitrator', ipa: '/ˈɑː.bɪ.treɪ.tə/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [ator] → giữ nhấn gốc [ar]' },
  { word: 'arbitration', ipa: '/ˌɑː.bɪˈtreɪ.ʃn/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Chính [tra], phụ [ar] (/ˌɑː/)' },
  { word: 'carbonate', ipa: '/ˈkɑː.bə.nət/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [ate] → nhấn [car] (danh từ /ət/)' },
  { word: 'cardinal', ipa: '/ˈkɑː.dɪ.nl/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [al] → nhấn âm 1 [car]' },
  { word: 'archery', ipa: '/ˈɑː.tʃə.ri/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: '3 âm tiết [y] → nhấn âm 1 [ar]' },
  { word: 'anarchic', ipa: '/əˈnɑː.kɪk/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [ic] → nhấn ngay trước [nar]' },
  { word: 'arduous', ipa: '/ˈɑː.djʊ.əs/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [uous] → nhấn âm 1 [ar]' },
  { word: 'carnival', ipa: '/ˈkɑː.nɪ.vəl/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [al] → nhấn âm 1 [car]' },
  { word: 'armlet', ipa: '/ˈɑːm.lɪt/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: '2 âm tiết [et] → nhấn [arm]' },
  { word: 'carpentry', ipa: '/ˈkɑː.pɪn.tri/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: '3 âm tiết [y] → nhấn âm 1 [car]' },
  { word: 'barbarous', ipa: '/ˈbɑː.bə.rəs/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Đuôi [ous] → nhấn âm 1 [bar]' },
  { word: 'cartilage', ipa: '/ˈkɑː.tɪ.lɪdʒ/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Nhấn [car] · [age] không nhấn → /ɪdʒ/' },
  { word: 'artificial', ipa: '/ˌɑː.tɪˈfɪ.ʃəl/', sound: '/ɑː/', group: 'Bảng ② · Từ dài 3–4 âm tiết', table: 2, stressHint: 'Chính [fi] (trước [ia]), phụ [ar] (/ˌɑː/)' },

  // Bảng từ 3 (Trang 371 · 20 từ)
  { word: 'charm', ipa: '/tʃɑːm/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: '[ar] + [m] → /tʃɑːm/' },
  { word: 'charge', ipa: '/tʃɑːdʒ/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: '[ar] + [ge] → /tʃɑːdʒ/' },
  { word: 'carve', ipa: '/kɑːv/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: '[ar] + [ve] → /kɑːv/' },
  { word: 'dark', ipa: '/dɑːk/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: '[ar] + [k] → /dɑːk/' },
  { word: 'cartridge', ipa: '/ˈkɑː.trɪdʒ/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: '2 âm tiết [ge] → nhấn âm 1 [car]' },
  { word: 'charter', ipa: '/ˈtʃɑː.tə/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: '2 âm tiết [er] → nhấn âm 1 [char]' },
  { word: 'arsenal', ipa: '/ˈɑː.sə.nəl/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Đuôi [al] → nhấn âm 1 [ar]' },
  { word: 'article', ipa: '/ˈɑː.tɪ.kl/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Đuôi [le] → nhấn âm 1 [ar]' },
  { word: 'depart', ipa: '/dɪˈpɑːt/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Tiền tố [de] → nhấn âm 2 [part]' },
  { word: 'embark', ipa: '/ɪmˈbɑːk/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Tiền tố [em] → nhấn âm 2 [bark]' },
  { word: 'enlarge', ipa: '/ɪnˈlɑːdʒ/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Tiền tố [en] → nhấn âm 2 [large]' },
  { word: 'disarm', ipa: '/dɪsˈɑːm/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Tiền tố [dis] → nhấn âm 2 [arm]' },
  { word: 'departure', ipa: '/dɪˈpɑː.tʃə/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Từ mẫu Bài 110 · [ture] → /tʃə/' },
  { word: 'disarming', ipa: '/dɪsˈɑː.mɪŋ/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Giữ nhấn gốc [ar] + [ing]' },
  { word: 'discharge', ipa: '/dɪsˈtʃɑːdʒ/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Tiền tố [dis] → nhấn [charge]' },
  { word: 'discarding', ipa: '/dɪsˈkɑː.dɪŋ/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Giữ nhấn gốc [car] + [ing]' },
  { word: 'discharging', ipa: '/dɪsˈtʃɑː.dʒɪŋ/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Giữ nhấn gốc [char] + [ing]' },
  { word: 'embargo', ipa: '/emˈbɑː.ɡəʊ/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Tiền tố [em] → nhấn [bar]' },
  { word: 'departing', ipa: '/dɪˈpɑː.tɪŋ/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: '[de]+NA+[ing] → nhấn âm 2 [par]' },
  { word: 'department', ipa: '/dɪˈpɑːt.mənt/', sound: '/ɑː/', group: 'Bảng ③ · Tiền tố + [ar]', table: 3, stressHint: 'Gốc depart + [ment] → nhấn [part]' },
];

// =========================================================================
// CHẶNG 4 · TRANG 372–374 · BÀI 111 (remote – resolve · Tiền tố [re])
// =========================================================================

export const B111_MINDMAP: MindmapNode363[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở âm (2)", detail: 'Từ 2 âm tiết có tiền tố [re] ở đầu → trọng âm rơi vào âm tiết thứ 2 [mote]', color: 'rose' },
  { step: '2. Âm [o]', label: '[o] → /əʊ/', detail: '[o] + 1 phụ âm (trừ R) + [e] → đọc /əʊ/ (khác resolve có 2 PA [lv] → /ɒ/)', color: 'amber' },
  { step: '3. Âm [re]', label: '[re] → /rɪ/', detail: 'Tiền tố [re] không nhấn đọc /rɪ/ (thêm dấu huyền)', color: 'emerald' },
  { step: '4. Âm [r, m]', label: 'Phụ âm giữ nguyên', detail: 'Ghép tròn thành /rɪˈməʊt/ (nếu thêm [ing] vẫn nhấn âm 2!)', color: 'indigo' },
];

export const B111_PRACTICE_WORDS: PracticeWord363[] = [
  // Bảng từ 1 (Trang 373 · 16 từ)
  { word: 'remote', ipa: '/rɪˈməʊt/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 1, stressHint: 'Từ mẫu · [o]+1 PA+[e] → /əʊ/' },
  { word: 'repose', ipa: '/rɪˈpəʊz/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 1, stressHint: '[o]+1 PA+[e] → /əʊ/ · [s]→/z/' },
  { word: 'revolt', ipa: '/rɪˈvəʊlt/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 1, stressHint: 'Cụm [olt] → /əʊlt/ (Bài 89)' },
  { word: 'revoke', ipa: '/rɪˈvəʊk/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 1, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'resolve', ipa: '/rɪˈzɒlv/', sound: '/ɒ/', group: '[o] → /ɒ/', table: 1, stressHint: 'Từ mẫu · [o]+2 PA [lv]+[e] → /ɒ/' },
  { word: 'rewrote', ipa: '/riˈrəʊt/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 1, stressHint: '[wr]→/r/ · [o]+1 PA+[e] → /əʊ/' },
  { word: 'revolve', ipa: '/rɪˈvɒlv/', sound: '/ɒ/', group: '[o] → /ɒ/', table: 1, stressHint: '[o]+2 PA [lv]+[e] → /ɒ/' },
  { word: 'remake', ipa: '/riˈmeɪk/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 1, stressHint: '[a]+1 PA+[e] → /eɪ/' },
  { word: 'response', ipa: '/rɪˈspɒns/', sound: '/ɒ/', group: '[o] → /ɒ/', table: 1, stressHint: '[o]+2 PA [ns]+[e] → /ɒ/' },
  { word: 'respond', ipa: '/rɪˈspɒnd/', sound: '/ɒ/', group: '[o] → /ɒ/', table: 1, stressHint: '[o]+2 PA [nd] → /ɒ/' },
  { word: 'retake', ipa: '/riˈteɪk/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 1, stressHint: '[a]+1 PA+[e] → /eɪ/' },
  { word: 'repay', ipa: '/rɪˈpeɪ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 1, stressHint: 'Cụm [ay] → /eɪ/' },
  { word: 'rename', ipa: '/riˈneɪm/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 1, stressHint: '[a]+1 PA+[e] → /eɪ/' },
  { word: 'restock', ipa: '/riˈstɒk/', sound: '/ɒ/', group: '[o] → /ɒ/', table: 1, stressHint: '[o]+2 PA [ck] → /ɒ/' },
  { word: 'rescale', ipa: '/riˈskeɪl/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 1, stressHint: '[a]+1 PA+[e] → /eɪ/' },
  { word: 'replace', ipa: '/rɪˈpleɪs/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 1, stressHint: '[a]+1 PA+[e] → /eɪ/ · [ce]→/s/' },

  // Bảng từ 2 (Trang 374 · 20 từ)
  { word: 'relapse', ipa: '/rɪˈlæps/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+2 PA [ps]+[e] → /æ/' },
  { word: 'retract', ipa: '/rɪˈtrækt/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+2 PA [ct] → /æ/' },
  { word: 'relax', ipa: '/rɪˈlæks/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+[x](/ks/) → /æ/' },
  { word: 'revamp', ipa: '/riˈvæmp/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+2 PA [mp] → /æ/' },
  { word: 'relate', ipa: '/rɪˈleɪt/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 2, stressHint: '[a]+1 PA+[e] → /eɪ/' },
  { word: 'rescan', ipa: '/riˈskæn/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+1 PA cuối → /æ/' },
  { word: 'regale', ipa: '/rɪˈɡeɪl/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 2, stressHint: '[a]+1 PA+[e] → /eɪ/' },
  { word: 'repack', ipa: '/riˈpæk/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+2 PA [ck] → /æ/' },
  { word: 'rehash', ipa: '/riˈhæʃ/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+[sh] → /æ/' },
  { word: 'refract', ipa: '/rɪˈfrækt/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+2 PA [ct] → /æ/' },
  { word: 'relay', ipa: '/riˈleɪ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 2, stressHint: 'Cụm [ay] → /eɪ/' },
  { word: 'relaying', ipa: '/riˈleɪ.ɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 2, stressHint: '[re]+NA+[ing] → nhấn âm 2 [lay]' },
  { word: 'rephrase', ipa: '/riˈfreɪz/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 2, stressHint: '[a]+1 PA+[e] → /eɪ/ · [ph]→/f/' },
  { word: 'retrace', ipa: '/riˈtreɪs/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 2, stressHint: '[a]+1 PA+[e] → /eɪ/ · [ce]→/s/' },
  { word: 'remap', ipa: '/riˈmæp/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+1 PA cuối → /æ/' },
  { word: 'rematch', ipa: '/riˈmætʃ/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[a]+[tch] → /æ/' },
  { word: 'regaling', ipa: '/rɪˈɡeɪ.lɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 2, stressHint: '[re]+NA+[ing] · [a]+1 PA+[i]→/eɪ/' },
  { word: 'retracting', ipa: '/rɪˈtræk.tɪŋ/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[re]+NA+[ing] · [a]+2 PA→/æ/' },
  { word: 'relating', ipa: '/rɪˈleɪ.tɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 2, stressHint: '[re]+NA+[ing] · [a]+1 PA+[i]→/eɪ/' },
  { word: 'relapsing', ipa: '/rɪˈlæp.sɪŋ/', sound: '/æ/', group: '[a] → /æ/', table: 2, stressHint: '[re]+NA+[ing] · [a]+2 PA→/æ/' },

  // Bảng từ 3 (Trang 374 · 20 từ [re]+NA+[ing])
  { word: 'reproaching', ipa: '/rɪˈprəʊ.tʃɪŋ/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 3, stressHint: 'Cụm [oa] → /əʊ/ · nhấn âm 2' },
  { word: 'revoking', ipa: '/rɪˈvəʊ.kɪŋ/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 3, stressHint: '[o]+1 PA+[i] → /əʊ/ · nhấn âm 2' },
  { word: 'reposing', ipa: '/rɪˈpəʊ.zɪŋ/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 3, stressHint: '[o]+1 PA+[i] → /əʊ/ · [s]→/z/' },
  { word: 'repaying', ipa: '/rɪˈpeɪ.ɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 3, stressHint: '[ay] → /eɪ/ · nhấn âm 2' },
  { word: 'retracing', ipa: '/riˈtreɪ.sɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 3, stressHint: '[a]+1 PA+[i] → /eɪ/ · [c]+[i]→/s/' },
  { word: 'remaking', ipa: '/riˈmeɪ.kɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 3, stressHint: '[a]+1 PA+[i] → /eɪ/ · nhấn âm 2' },
  { word: 'refolding', ipa: '/riˈfəʊl.dɪŋ/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 3, stressHint: 'Cụm [old] → /əʊld/ · nhấn âm 2' },
  { word: 'replacing', ipa: '/rɪˈpleɪ.sɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 3, stressHint: '[a]+1 PA+[i] → /eɪ/ · [c]+[i]→/s/' },
  { word: 'rephrasing', ipa: '/riˈfreɪ.zɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 3, stressHint: '[a]+1 PA+[i] → /eɪ/ · [s]→/z/' },
  { word: 'revolving', ipa: '/rɪˈvɒl.vɪŋ/', sound: '/ɒ/', group: '[o] → /ɒ/', table: 3, stressHint: '[o]+2 PA [lv] → /ɒ/ · nhấn âm 2' },
  { word: 'responding', ipa: '/rɪˈspɒn.dɪŋ/', sound: '/ɒ/', group: '[o] → /ɒ/', table: 3, stressHint: '[o]+2 PA [nd] → /ɒ/ · nhấn âm 2' },
  { word: 'renaming', ipa: '/riˈneɪ.mɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 3, stressHint: '[a]+1 PA+[i] → /eɪ/ · nhấn âm 2' },
  { word: 'repacking', ipa: '/riˈpæ.kɪŋ/', sound: '/æ/', group: '[a] → /æ/', table: 3, stressHint: '[a]+2 PA [ck] → /æ/ · nhấn âm 2' },
  { word: 'relaxing', ipa: '/rɪˈlæk.sɪŋ/', sound: '/æ/', group: '[a] → /æ/', table: 3, stressHint: '[a]+[x](/ks/) → /æ/ · nhấn âm 2' },
  { word: 'retraining', ipa: '/riˈtreɪ.nɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 3, stressHint: '[ai]+[n] (khác R) → /eɪ/' },
  { word: 'rescaling', ipa: '/riˈskeɪ.lɪŋ/', sound: '/eɪ/', group: '[a] → /eɪ/', table: 3, stressHint: '[a]+1 PA+[i] → /eɪ/ · nhấn âm 2' },
  { word: 'revolting', ipa: '/rɪˈvəʊl.tɪŋ/', sound: '/əʊ/', group: '[o] → /əʊ/', table: 3, stressHint: 'Cụm [olt] → /əʊlt/ · nhấn âm 2' },
  { word: 'refracting', ipa: '/rɪˈfræk.tɪŋ/', sound: '/æ/', group: '[a] → /æ/', table: 3, stressHint: '[a]+2 PA [ct] → /æ/ · nhấn âm 2' },
  { word: 'resolving', ipa: '/rɪˈzɒl.vɪŋ/', sound: '/ɒ/', group: '[o] → /ɒ/', table: 3, stressHint: '[o]+2 PA [lv] → /ɒ/ · nhấn âm 2' },
  { word: 'rehashing', ipa: '/riˈhæ.ʃɪŋ/', sound: '/æ/', group: '[a] → /æ/', table: 3, stressHint: '[a]+[sh] → /æ/ · nhấn âm 2' },
];

// =========================================================================
// CHẶNG 5 · TRANG 375–377 · BÀI 112 (repairable – reclaimable · [ai]+[r])
// =========================================================================

export const B112_MINDMAP: MindmapNode363[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [pai]", detail: 'Quy luật dấu hiệu [ai]: trọng âm rơi thẳng vào âm chứa [ai]', color: 'rose' },
  { step: '2. Âm [ai]', label: '[ai] + [r] → /eə/', detail: 'Sau [ai] là phụ âm [r] nên đổi sang /eə/ (khác reclaimable → /eɪ/)', color: 'amber' },
  { step: '3. Âm [able]', label: '[able] → /ə.bəl/', detail: '[a] không nhấn → /ə/, [ble] → /bəl/ (hoặc /bl/)', color: 'emerald' },
  { step: '4. Âm [re]', label: '[re] → /rɪ/', detail: 'Tiền tố [re] không nhấn đọc /rɪ/ ⇒ /rɪˈpeə.rə.bəl/', color: 'indigo' },
];

export const B112_PRACTICE_WORDS: PracticeWord363[] = [
  // Bảng từ 1 (Trang 377 · 19 từ chuẩn [air] → /eə/)
  { word: 'airy', ipa: '/ˈeə.ri/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[air] + [y] → /ˈeə.ri/' },
  { word: 'chairman', ipa: '/ˈtʃeə.mən/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[air] → /eə/ · [man] nhẹ → /mən/' },
  { word: 'air', ipa: '/eə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[ai] + [r] → /eə/' },
  { word: 'pair', ipa: '/peə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[ai] + [r] → /peə/' },
  { word: 'stair', ipa: '/steə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[ai] + [r] → /steə/' },
  { word: 'hair', ipa: '/heə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[ai] + [r] → /heə/' },
  { word: 'fair', ipa: '/feə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[ai] + [r] → /feə/' },
  { word: 'pairing', ipa: '/ˈpeə.rɪŋ/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: 'Đồng âm với paring /ˈpeə.rɪŋ/!' },
  { word: 'airing', ipa: '/ˈeə.rɪŋ/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[air] + [ing] → /ˈeə.rɪŋ/' },
  { word: 'affair', ipa: '/əˈfeə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: 'Dấu hiệu [ai] → nhấn âm 2 [fair]' },
  { word: 'dairy', ipa: '/ˈdeə.ri/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[air] + [y] → /ˈdeə.ri/' },
  { word: 'hairy', ipa: '/ˈheə.ri/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[air] + [y] → /ˈheə.ri/' },
  { word: 'fairish', ipa: '/ˈfeə.rɪʃ/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[air] + [ish] → /ˈfeə.rɪʃ/' },
  { word: 'fairy', ipa: '/ˈfeə.ri/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: '[air] + [y] → /ˈfeə.ri/' },
  { word: 'repair', ipa: '/rɪˈpeə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: 'Dấu hiệu [ai] → nhấn âm 2 [pair]' },
  { word: 'impair', ipa: '/ɪmˈpeə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: 'Dấu hiệu [ai] → nhấn âm 2 [pair]' },
  { word: 'despair', ipa: '/dɪˈspeə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: 'Dấu hiệu [ai] → nhấn âm 2 [spair]' },
  { word: 'solitaire', ipa: '/ˌsɒ.lɪˈteə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: 'Đuôi [aire] gốc Pháp → chính [taire], phụ [so]' },
  { word: 'repairable', ipa: '/rɪˈpeə.rə.bl/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 1, stressHint: 'Từ mẫu Bài 112 · [able]→/ə.bl/' },

  // Bảng từ 2 (Trang 377 · 20 từ hỗn hợp /ɑː/ vs /eə/)
  { word: 'garble', ipa: '/ˈɡɑː.bl/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [b] → /ɑː/ · [ble]→/bl/' },
  { word: 'garden', ipa: '/ˈɡɑː.dn/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [d] → /ɑː/ · [en]→/n/' },
  { word: 'gargle', ipa: '/ˈɡɑː.ɡl/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [g] → /ɑː/ · [gle]→/ɡl/' },
  { word: 'garlic', ipa: '/ˈɡɑː.lɪk/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: 'Đuôi [ic] → nhấn [gar] (/ɑː/)' },
  { word: 'garment', ipa: '/ˈɡɑː.mənt/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [m] → /ɑː/' },
  { word: 'garnish', ipa: '/ˈɡɑː.nɪʃ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [n] → /ɑː/' },
  { word: 'guard', ipa: '/ɡɑːd/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[gu] nhấn→/ɡ/ · [ar]+[d]→/ɑː/' },
  { word: 'guardian', ipa: '/ˈɡɑː.di.ən/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: 'Trước [ia] → nhấn [guar] (/ɑː/)' },
  { word: 'hard', ipa: '/hɑːd/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [d] → /hɑːd/' },
  { word: 'harmony', ipa: '/ˈhɑː.mə.ni/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '3 âm tiết [y] → nhấn [har] (/ɑː/)' },
  { word: 'impart', ipa: '/ɪmˈpɑːt/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: 'Tiền tố [im] → nhấn âm 2 [part]' },
  { word: 'impartial', ipa: '/ɪmˈpɑː.ʃəl/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: 'Trước [ia] → nhấn [par] · [t]+[ia]→/ʃ/' },
  { word: 'imparting', ipa: '/ɪmˈpɑː.tɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: 'Gốc impart + [ing] → nhấn [par]' },
  { word: 'infarction', ipa: '/ɪnˈfɑːk.ʃən/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: 'Trước [io] → nhấn [farc] (/ɑː/)' },
  { word: 'karma', ipa: '/ˈkɑː.mə/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '[ar] + [m] → /ɑː/' },
  { word: 'larceny', ipa: '/ˈlɑː.sə.ni/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 2, stressHint: '3 âm tiết [y] → nhấn [lar] · [c]+[e]→/s/' },
  { word: 'millionaire', ipa: '/ˌmɪ.li.əˈneə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 2, stressHint: 'Đuôi [aire] → chính [naire], phụ [mi]' },
  { word: 'repairing', ipa: '/rɪˈpeə.rɪŋ/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 2, stressHint: 'Dấu hiệu [ai]+[r] → nhấn [pair] (/eə/)' },
  { word: 'impairing', ipa: '/ɪmˈpeə.rɪŋ/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 2, stressHint: 'Dấu hiệu [ai]+[r] → nhấn [pair] (/eə/)' },
  { word: 'questionnaire', ipa: '/ˌkwes.tʃəˈneə/', sound: '/eə/', group: '[ai] + [r] → /eə/', table: 2, stressHint: 'Đuôi [aire] → chính [naire], phụ [ques]' },
];

// =========================================================================
// CHẶNG 6 · TRANG 378–380 · BÀI 113 (librarian – Canadian · Chốt Phần VIII)
// =========================================================================

export const B113_MINDMAP: MindmapNode363[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [bra]", detail: 'Quy luật dấu hiệu [ia]: trọng âm rơi ngay trước [ia] là [bra]', color: 'rose' },
  { step: '2. Âm [ar]', label: '[ar] + nguyên âm → /eə/', detail: 'Sau [ar] là [i] (nguyên âm) nên [a] đọc /eə/, [r] kéo sang sau', color: 'amber' },
  { step: '3. Âm [ia]', label: '[ia] → /i.ə/', detail: '[ia] KHÔNG đứng sau [s, g, c, t] nên đọc 2 nhịp /i.ə/ → /ri.ən/', color: 'emerald' },
  { step: '4. Âm [li]', label: '[i] + [br] → /aɪ/ (huyền)', detail: 'Quy luật đặc biệt: [i] đứng trước [br, pr, dr, fr] đọc /aɪ/ ⇒ /laɪ/', color: 'indigo' },
];

export const B113_PRACTICE_WORDS: PracticeWord363[] = [
  // Bảng từ 1 (Trang 380 · 28 từ)
  { word: 'large', ipa: '/lɑːdʒ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [ge] → /lɑːdʒ/' },
  { word: 'march', ipa: '/mɑːtʃ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [ch] → /mɑːtʃ/' },
  { word: 'mart', ipa: '/mɑːt/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [t] → /mɑːt/' },
  { word: 'marvel', ipa: '/ˈmɑː.vəl/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [v] → /ɑː/' },
  { word: 'martial', ipa: '/ˈmɑː.ʃəl/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: 'Trước [ia] → [mar] (/ɑː/) · [t]+[ia]→/ʃ/' },
  { word: 'martian', ipa: '/ˈmɑː.ʃən/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: 'Trước [ia] → [mar] (/ɑː/) · [t]+[ia]→/ʃ/' },
  { word: 'partial', ipa: '/ˈpɑː.ʃəl/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: 'Trước [ia] → [par] (/ɑː/) · [t]+[ia]→/ʃ/' },
  { word: 'market', ipa: '/ˈmɑː.kɪt/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '2 âm tiết [et] → nhấn [mar] (/ɑː/)' },
  { word: 'marble', ipa: '/ˈmɑː.bl/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [b] → /ɑː/ · [ble]→/bl/' },
  { word: 'Bavaria', ipa: '/bəˈveə.rɪ.ə/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [va] · [ar]+[i]→/eə/' },
  { word: 'variance', ipa: '/ˈveə.rɪ.əns/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [va] · [ar]+[i]→/eə/' },
  { word: 'marshal', ipa: '/ˈmɑː.ʃəl/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [sh] → /ɑː/' },
  { word: 'malaria', ipa: '/məˈleə.rɪ.ə/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [la] · [ar]+[i]→/eə/' },
  { word: 'variable', ipa: '/ˈveə.rɪ.ə.bl/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [va] · [able]→/ə.bl/' },
  { word: 'ovarian', ipa: '/əʊˈveə.rɪ.ən/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [va] · [ar]+[i]→/eə/' },
  { word: 'marginal', ipa: '/ˈmɑː.dʒɪ.nəl/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: '[ar] + [g] → /ɑː/ · [g]+[i]→/dʒ/' },
  { word: 'variant', ipa: '/ˈveə.rɪ.ənt/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [va] · [ar]+[i]→/eə/' },
  { word: 'sectarian', ipa: '/sekˈteə.rɪ.ən/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [ta] · [ar]+[i]→/eə/' },
  { word: 'solaria', ipa: '/səʊˈleə.rɪ.ə/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [la] · [ar]+[i]→/eə/' },
  { word: 'Bulgaria', ipa: '/bʌlˈɡeə.rɪ.ə/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [ga] · [ar]+[i]→/eə/' },
  { word: 'invariant', ipa: '/ɪnˈveə.rɪ.ənt/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [va] · [ar]+[i]→/eə/' },
  { word: 'agrarian', ipa: '/əˈɡreə.rɪ.ən/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [gra] · [ar]+[i]→/eə/' },
  { word: 'barbarian', ipa: '/bəˈbeə.rɪ.ən/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [ba] · [ar]+[i]→/eə/' },
  { word: 'monarchic', ipa: '/məˈnɑː.kɪk/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: 'Đuôi [ic] → [nar] (/ɑː/) · [ch]→/k/' },
  { word: 'malarial', ipa: '/məˈleə.rɪ.əl/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [la] · [ar]+[i]→/eə/' },
  { word: 'invariable', ipa: '/ɪnˈveə.rɪ.ə.bl/', sound: '/eə/', group: '[ar] + NA → /eə/', table: 1, stressHint: 'Trước [ia] → [va] · [ar]+[i]→/eə/' },
  {
    word: 'librarian',
    ipa: '/laɪˈbreə.rɪ.ən/',
    sound: '/eə/',
    group: '[ar] + NA → /eə/',
    table: 1,
    stressHint: 'Từ mẫu Bài 113 · [li] trước [br] → /laɪ/',
    highlightNote: '[i] đứng trước [br] đọc /aɪ/ (thêm huyền), [bra] đọc /ˈbreə/.',
  },
  { word: 'marketing', ipa: '/ˈmɑː.kɪ.tɪŋ/', sound: '/ɑː/', group: '[ar] + PA → /ɑː/', table: 1, stressHint: 'Gốc market + [ing] → nhấn [mar]' },

  // Bảng từ 2 (Trang 380 · 9 từ dài 4–6 âm tiết)
  { word: 'egalitarian', ipa: '/ɪˌɡæ.lɪˈteə.rɪ.ən/', sound: '/eə/', group: 'Bảng ② · Từ siêu dài', table: 2, stressHint: 'Chính [ta] trước [ia], phụ [ga]' },
  { word: 'libertarian', ipa: '/ˌlɪ.bəˈteə.rɪ.ən/', sound: '/eə/', group: 'Bảng ② · Từ siêu dài', table: 2, stressHint: 'Chính [ta] trước [ia], phụ [li]' },
  { word: 'commissariat', ipa: '/ˌkɒ.mɪˈseə.rɪ.ət/', sound: '/eə/', group: 'Bảng ② · Từ siêu dài', table: 2, stressHint: 'Chính [sa] trước [ia], phụ [co]' },
  { word: 'grammarian', ipa: '/ɡrəˈmeə.rɪ.ən/', sound: '/eə/', group: 'Bảng ② · Từ siêu dài', table: 2, stressHint: 'Chính [ma] trước [ia] → /ˈmeə/' },
  { word: 'secretarial', ipa: '/ˌse.krəˈteə.rɪ.əl/', sound: '/eə/', group: 'Bảng ② · Từ siêu dài', table: 2, stressHint: 'Chính [ta] trước [ia], phụ [se]' },
  { word: 'proletarian', ipa: '/ˌprəʊ.lɪˈteə.rɪ.ən/', sound: '/eə/', group: 'Bảng ② · Từ siêu dài', table: 2, stressHint: 'Chính [ta] trước [ia], phụ [pro]' },
  { word: 'variation', ipa: '/ˌveə.rɪˈeɪ.ʃən/', sound: '/eə/', group: 'Bảng ② · Từ siêu dài', table: 2, stressHint: 'Chính [a] trước [io], phụ [va] (/ˌveə/)' },
  { word: 'vegetarian', ipa: '/ˌve.dʒɪˈteə.rɪ.ən/', sound: '/eə/', group: 'Bảng ② · Từ siêu dài', table: 2, stressHint: 'Chính [ta] trước [ia], phụ [ve]' },
  { word: 'variability', ipa: '/ˌveə.rɪ.əˈbɪ.lɪ.ti/', sound: '/eə/', group: 'Bảng ② · Từ siêu dài', table: 2, stressHint: 'Chính [bi] trước [ity], phụ [va] (/ˌveə/)' },
];

// =========================================================================
// CHẶNG 7 · TRANG 381–383 · MỞ KHÓA PHẦN IX [er] · BÀI 114 + QUIZ 8 CÂU
// =========================================================================

export const B114_ER_BRANCHES: BranchItem363[] = [
  {
    id: 'er-cons',
    phoneme: '/ɜː/',
    rule: 'Trường hợp (1): [er] + phụ âm (trừ R)',
    examples: [
      { word: 'converse', ipa: '/kənˈvɜːs/', highlight: 'er + s → /ɜː/' },
      { word: 'convert', ipa: '/kənˈvɜːt/', highlight: 'er + t → /ɜː/' },
      { word: 'person', ipa: '/ˈpɜː.sən/', highlight: 'er + s → /ɜː/' },
    ],
    tip: 'Cả 2 chữ [er] gộp thành âm /ɜː/ kéo dài (như âm "ơ" dài hơi trong tiếng Việt, giọng Mỹ cong lưỡi nhẹ).',
    tone: 'rose',
  },
  {
    id: 'er-end',
    phoneme: '/ɜː/',
    rule: 'Trường hợp (2): [er] ở cuối từ (được nhấn trọng âm)',
    examples: [
      { word: 'her', ipa: '/hɜː/', highlight: 'er cuối → /ɜː/' },
      { word: 'prefer', ipa: '/prɪˈfɜː/', highlight: 'er cuối nhấn → /ɜː/' },
      { word: 'refer', ipa: '/rɪˈfɜː/', highlight: 'er cuối nhấn → /ɜː/' },
    ],
    tip: 'Cả 2 chữ [er] khi mang trọng âm ở cuối từ đều gộp thành /ɜː/ (khác [er] không nhấn như barber → /ə/).',
    tone: 'amber',
  },
  {
    id: 'er-vowel',
    phoneme: '/ɪə/',
    rule: 'Trường hợp (3): [er] + [ia, ie, io, iu, e]',
    examples: [
      { word: 'here', ipa: '/hɪə/', highlight: 'er + e → /ɪə/' },
      { word: 'severe', ipa: '/sɪˈvɪə/', highlight: 'er + e → /ɪə/' },
      { word: 'material', ipa: '/məˈtɪə.rɪ.əl/', highlight: 'er + ia → /ɪə/' },
    ],
    tip: 'Chỉ chữ [e] đọc thành /ɪə/, còn phụ âm [r] kéo sang âm tiết tiếp theo nếu sau [r] còn nguyên âm.',
    tone: 'indigo',
  },
];

export const B114_MINDMAP: MindmapNode363[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [ver]", detail: 'Quy luật [con]: từ 2 âm tiết có [con] ở đầu → nhấn âm tiết thứ 2', color: 'rose' },
  { step: '2. Âm [er]', label: '[er] → /ɜː/', detail: 'TH(1): [er] + phụ âm [s] (trừ R) nên cả 2 chữ [er] đọc là /ɜː/', color: 'amber' },
  { step: '3. Âm [c]', label: '[c] → /k/', detail: '[c] đứng trước [o] thuộc quy luật đọc là /k/', color: 'emerald' },
  { step: '4. Âm [o]', label: '[o] → /ə/', detail: '[o] không nhấn trong [con] đọc /ə/ ⇒ /kənˈvɜːs/', color: 'indigo' },
];

export const B114_NOUN_VERB_SHIFTS: NounVerbShift363[] = [
  {
    word: 'conduct',
    verbIpa: '/kənˈdʌkt/',
    verbMeaning: 'động từ: tiến hành, chỉ huy',
    nounIpa: '/ˈkɒn.dʌkt/',
    nounMeaning: 'danh từ: hạnh kiểm, cách cư xử',
  },
  {
    word: 'convert',
    verbIpa: '/kənˈvɜːt/',
    verbMeaning: 'động từ: chuyển đổi',
    nounIpa: '/ˈkɒn.vɜːt/',
    nounMeaning: 'danh từ: người cải đạo',
  },
  {
    word: 'contract',
    verbIpa: '/kənˈtrækt/',
    verbMeaning: 'động từ: co lại, ký kết',
    nounIpa: '/ˈkɒn.trækt/',
    nounMeaning: 'danh từ: bản hợp đồng',
  },
  {
    word: 'concord',
    verbIpa: '/kənˈkɔːd/',
    verbMeaning: 'động từ: hòa hợp',
    nounIpa: '/ˈkɒŋ.kɔːd/',
    nounMeaning: 'danh từ: sự hòa thuận',
    note: 'Chú ý danh từ: [n] trước [c](/k/) đổi thành /ŋ/!',
  },
  {
    word: 'console',
    verbIpa: '/kənˈsəʊl/',
    verbMeaning: 'động từ: an ủi',
    nounIpa: '/ˈkɒn.səʊl/',
    nounMeaning: 'danh từ: bảng điều khiển',
  },
  {
    word: 'contact',
    verbIpa: '/kənˈtækt/',
    verbMeaning: 'động từ: liên hệ',
    nounIpa: '/ˈkɒn.tækt/',
    nounMeaning: 'danh từ: sự liên lạc',
  },
];

export const B114_CON_EXCEPTIONS: ExceptionWord363[] = [
  { word: 'concept', ipa: '/ˈkɒn.sept/', note: 'Ngoại lệ [con] luôn nhấn âm 1 (/ˈkɒn/)' },
  { word: 'concert', ipa: '/ˈkɒn.sət/', note: 'Ngoại lệ [con] luôn nhấn âm 1 ([er] không nhấn → /ə/)' },
  { word: 'context', ipa: '/ˈkɒn.tekst/', note: 'Ngoại lệ [con] luôn nhấn âm 1 (/ˈkɒn/)' },
  { word: 'conquer', ipa: '/ˈkɒŋ.kə/', note: 'Ngoại lệ nhấn âm 1 · [n]+[q](/k/)→/ŋ/, [qu]→/k/' },
];

export const P363_383_RAPID_QUIZ: RapidQuiz363[] = [
  {
    word: 'barring',
    ipa: '/ˈbɑː.rɪŋ/',
    question: 'Phân biệt nhanh: "barring" (2 chữ r) vs "baring" (1 chữ r) đọc âm [ar] thế nào?',
    options: ['barring /ɑː/ · baring /eə/', 'barring /eə/ · baring /ɑː/', 'Cả hai đều /ɑː/'],
    correct: 'barring /ɑː/ · baring /eə/',
    explain: 'Trang 363–367: barring có [ar]+PA [r] → /ɑː/; baring có [ar]+NA [i] → /eə/.',
  },
  {
    word: 'various',
    ipa: '/ˈveə.rɪ.əs/',
    question: 'Trong "various", vì sao [a] đọc /eə/ chứ không phải /eɪ/ như "capacious"?',
    options: ['Vì sau [a] là [r] + nguyên âm', 'Vì có tiền tố [va]', 'Vì [a] không nhấn trọng âm'],
    correct: 'Vì sau [a] là [r] + nguyên âm',
    explain: 'Bài 109 (Trang 365–366): [ar]+NA đọc /eə/, còn capacious có [a]+1 PA (trừ R)+[io] nên đọc /eɪ/.',
  },
  {
    word: 'departure',
    ipa: '/dɪˈpɑː.tʃə/',
    question: 'Đuôi [ture] trong "departure" đọc thành âm nào và vì sao trọng âm rơi vào [par]?',
    options: ['/tʃə/ · trước [ture] là phụ âm [r]', '/tjʊə/ · cách [ture] 1 âm', '/ʃə/ · tiền tố [de]'],
    correct: '/tʃə/ · trước [ture] là phụ âm [r]',
    explain: 'Bài 110 (Trang 368–369): Trước [ture] là phụ âm → nhấn ngay trước [ture]; [t]+[u] không nhấn → /tʃ/, [ure] → /ə/.',
  },
  {
    word: 'resolve',
    ipa: '/rɪˈzɒlv/',
    question: 'So sánh "remote" vs "resolve": vì sao [o] trong "resolve" đọc là /ɒ/?',
    options: ['Vì giữa [o] và [e] có 2 phụ âm [lv]', 'Vì có tiền tố [re]', 'Vì [o] không nhấn trọng âm'],
    correct: 'Vì giữa [o] và [e] có 2 phụ âm [lv]',
    explain: 'Bài 111 (Trang 372): remote có [o]+1 PA+[e] → /əʊ/; resolve có 2 PA [lv] nên [o] đọc /ɒ/.',
  },
  {
    word: 'repairable',
    ipa: '/rɪˈpeə.rə.bəl/',
    question: 'Cụm [ai] trong "repairable" đọc là gì, khác gì với "reclaimable"?',
    options: ['repairable /eə/ · reclaimable /eɪ/', 'repairable /eɪ/ · reclaimable /eə/', 'Cả hai đều /eɪ/'],
    correct: 'repairable /eə/ · reclaimable /eɪ/',
    explain: 'Bài 112 (Trang 375): [ai]+[r] đọc /eə/; [ai]+phụ âm khác [r] đọc /eɪ/.',
  },
  {
    word: 'librarian',
    ipa: '/laɪˈbreə.rɪ.ən/',
    question: 'Âm đầu [li] (không nhấn) trong "librarian" đọc là gì?',
    options: ['/laɪ/ (huyền) vì [i]+[br]', '/lɪ/ vì [i] không nhấn', '/liː/ vì mở âm tiết'],
    correct: '/laɪ/ (huyền) vì [i]+[br]',
    explain: 'Bài 113 (Trang 379): Khi [i] đứng trước 4 cụm [br, pr, dr, fr] thì đọc /aɪ/ (thêm huyền vì không nhấn).',
  },
  {
    word: 'converse',
    ipa: '/kənˈvɜːs/',
    question: 'Trong Phần IX (Bài 114), [er] + phụ âm (trừ R) trong "converse" đọc thành âm nào?',
    options: ['/ɜː/', '/ɪə/', '/eə/'],
    correct: '/ɜː/',
    explain: 'Bài 114 (Trang 382): [er] + phụ âm (trừ R) hoặc [er] cuối nhấn → cả 2 chữ [er] gộp thành /ɜː/.',
  },
  {
    word: 'contract',
    ipa: '/ˈkɒn.trækt/ vs /kənˈtrækt/',
    question: 'Khi "contract" là DANH TỪ (hợp đồng), trọng âm và âm [con] đọc thế nào?',
    options: ['Nhấn âm 1 · /ˈkɒn.trækt/', 'Nhấn âm 2 · /kənˈtrækt/', 'Đọc như nhau cả N & V'],
    correct: 'Nhấn âm 1 · /ˈkɒn.trækt/',
    explain: 'Trang 383: 6 cặp [con] (conduct, convert, contract, concord, console, contact) nhấn âm 1 /ˈkɒn/ khi là Danh từ và âm 2 /kən/ khi là Động từ!',
  },
];
