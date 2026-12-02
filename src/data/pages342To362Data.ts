export interface MindmapNode342 {
  step: string;
  label: string;
  detail: string;
  color: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface PracticeWord342 {
  word: string;
  ipa: string;
  sound: string; // e.g., '/juː/', '/uː/', '/ʌ/', '/ɪdʒ/', '/ɑːʒ/', '/ˌʌn/', '/ʌn/', '/əʊ/', '/aɪ/', '/ɪ/', '/ɒ/', '/æ/', '/e/'
  group: string;
  table: 1 | 2 | 3;
  stressHint: string;
  highlightNote?: string;
}

export interface ConsonantBranch342 {
  id: string;
  phoneme: string;
  rule: string;
  examples: { word: string; ipa: string; highlight: string }[];
  tip: string;
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface ExceptionWord342 {
  word: string;
  ipa: string;
  note: string;
}

export interface RapidQuiz342 {
  word: string;
  ipa: string;
  question: string;
  options: string[];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 342 · THỰC HÀNH BÀI 101 ([u] + 1 PA + [e] nhấn âm 2)
// =========================================================================

export const B101_PRACTICE_WORDS: PracticeWord342[] = [
  // Bảng từ 1 (20 từ)
  { word: 'abuse', ipa: '/əˈbjuːs/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [buse] · [u] sau [b] → /juː/' },
  { word: 'accuse', ipa: '/əˈkjuːz/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [cuse] · [c]→/k/, [u]→/juː/' },
  { word: 'acute', ipa: '/əˈkjuːt/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [cute] · [u] sau /k/ → /juː/' },
  { word: 'adduce', ipa: '/əˈdjuːs/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [duce] · [c]+[e]→/s/' },
  { word: 'allude', ipa: '/əˈluːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Âm 2 [lude] · [u] sau [l] → /uː/' },
  { word: 'amuse', ipa: '/əˈmjuːz/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [muse] · [u] sau [m] → /juː/' },
  { word: 'assume', ipa: '/əˈsjuːm/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [sume] · Anh–Anh /sjuːm/, Mỹ /suːm/' },
  { word: 'astute', ipa: '/əˈstjuːt/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [stute] · [u] sau [t] → /juː/' },
  { word: 'attune', ipa: '/əˈtjuːn/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [tune] · [u] sau [t] → /juː/' },
  { word: 'bemuse', ipa: '/bɪˈmjuːz/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [muse] · [e] không nhấn → /ɪ/' },
  { word: 'collude', ipa: '/kəˈluːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Âm 2 [lude] · [u] sau [l] → /uː/' },
  { word: 'commute', ipa: '/kəˈmjuːt/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [mute] · [o] không nhấn → /ə/' },
  { word: 'compute', ipa: '/kəmˈpjuːt/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [pute] · [u] sau [p] → /juː/' },
  { word: 'consume', ipa: '/kənˈsjuːm/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [sume] · [u] sau [s] → /juː/' },
  { word: 'confuse', ipa: '/kənˈfjuːz/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [fuse] · [s] giữa 2 NA → /z/' },
  { word: 'conclude', ipa: '/kənˈkluːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Âm 2 [clude] · [u] sau [l] → /uː/' },
  { word: 'contuse', ipa: '/kənˈtjuːz/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [tuse] · [u] sau [t] → /juː/' },
  { word: 'deduce', ipa: '/dɪˈdjuːs/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [duce] · [c]+[e] → /s/' },
  { word: 'defuse', ipa: '/diːˈfjuːz/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 1, stressHint: 'Âm 2 [fuse] · tiền tố [de] → /diː/' },
  { word: 'delude', ipa: '/dɪˈluːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Âm 2 [lude] · [u] sau [l] → /uː/' },

  // Bảng từ 2 (20 từ)
  {
    word: 'dilute',
    ipa: '/daɪˈljuːt/',
    sound: '/uː/',
    group: 'Sau [r, l, tr, ch, j] → /uː/',
    table: 2,
    stressHint: 'Âm 2 [lute] · [u] sau [l] → /luːt/ (hoặc /ljuːt/ trong sách)',
    highlightNote: 'Từ điển hiện đại phổ biến /daɪˈluːt/, sách in biến thể /daɪˈljuːt/.',
  },
  { word: 'dispute', ipa: '/dɪˈspjuːt/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [spute] · [u] sau [p] → /juː/' },
  { word: 'disuse', ipa: '/dɪsˈjuːs/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [use] · [u] đọc /juː/' },
  { word: 'elude', ipa: '/ɪˈluːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Âm 2 [lude] · [u] sau [l] → /uː/' },
  { word: 'enthuse', ipa: '/ɪnˈθjuːz/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [thuse] · [th]→/θ/, [u]→/juː/' },
  { word: 'exclude', ipa: '/ɪksˈkluːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Âm 2 [clude] · [u] sau [l] → /uː/' },
  { word: 'excuse', ipa: '/ɪkˈskjuːs/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [scuse] · danh từ /s/, động từ /z/' },
  { word: 'exhume', ipa: '/ɪɡˈzjuːm/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [hume] · [h] câm, [x]→/ɡz/' },
  { word: 'extrude', ipa: '/ɪkˈstruːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Âm 2 [strude] · [u] sau [tr] → /uː/' },
  { word: 'immune', ipa: '/ɪˈmjuːn/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [mune] · [u] sau [m] → /juː/' },
  { word: 'exude', ipa: '/ɪɡˈzjuːd/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [zude] · [x] trước NA nhấn → /ɡz/' },
  { word: 'impute', ipa: '/ɪmˈpjuːt/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [pute] · [u] sau [p] → /juː/' },
  { word: 'include', ipa: '/ɪnˈkluːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Âm 2 [clude] · [u] sau [l] → /uː/' },
  { word: 'induce', ipa: '/ɪnˈdjuːs/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [duce] · [c]+[e] → /s/' },
  { word: 'infuse', ipa: '/ɪnˈfjuːz/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [fuse] · [u] sau [f] → /juː/' },
  { word: 'intrude', ipa: '/ɪnˈtruːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Âm 2 [trude] · [u] sau [tr] → /uː/' },
  { word: 'jejune', ipa: '/dʒɪˈdʒuːn/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Âm 2 [june] · [u] sau [j] → /uː/' },
  { word: 'obtuse', ipa: '/əbˈtjuːs/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [tuse] · [u] sau [t] → /juː/' },
  { word: 'obtrude', ipa: '/əbˈtruːd/', sound: '/uː/', group: 'Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Âm 2 [trude] · [u] sau [tr] → /uː/' },
  { word: 'permute', ipa: '/pəˈmjuːt/', sound: '/juː/', group: '[u]+1 PA+[e] → /juː/', table: 2, stressHint: 'Âm 2 [mute] · [er] không nhấn → /ə/' },
];

// =========================================================================
// CHẶNG 2 · TRANG 343–345 · BÀI 102 (luggage – language · Đuôi [age] & [gu])
// =========================================================================

export const B102_MINDMAP: MindmapNode342[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [lan]", detail: 'Quy luật dấu hiệu [ge]: từ 2 âm tiết có [ge] ở cuối → nhấn âm đầu tiên', color: 'rose' },
  { step: '2. Âm [a]', label: '[a] → /æ/', detail: '[a] không thuộc quy luật đọc /eɪ/ nên đọc là /æ/', color: 'amber' },
  { step: '3. Âm [n]', label: '[n] → /ŋ/', detail: '[n] đứng trước [g] (phiên âm /ɡ/) nên đổi thành /ŋ/', color: 'emerald' },
  { step: '4. Âm [guage]', label: '[gu] → /ɡw/, [age] → /ɪdʒ/', detail: '[gu] + NA ở âm không nhấn đọc /ɡw/; [age] không nhấn đọc /ɪdʒ/ (thêm huyền)', color: 'indigo' },
];

export const B102_GU_BRANCHES: ConsonantBranch342[] = [
  {
    id: 'gu-gw',
    phoneme: '/ɡw/',
    rule: '[gu] + nguyên âm ở âm KHÔNG nhấn trọng âm',
    examples: [
      { word: 'language', ipa: '/ˈlæŋ.ɡwɪdʒ/', highlight: 'gu không nhấn → /ɡw/' },
      { word: 'penguin', ipa: '/ˈpeŋ.ɡwɪn/', highlight: 'gu không nhấn → /ɡw/' },
      { word: 'distinguish', ipa: '/dɪˈstɪŋ.ɡwɪʃ/', highlight: 'gu không nhấn → /ɡw/' },
    ],
    tip: 'Giữ tròn môi nhẹ sau /ɡ/ để lướt sang /w/: /ɡwɪdʒ/ (thêm dấu huyền vì không nhấn).',
    tone: 'indigo',
  },
  {
    id: 'gu-g',
    phoneme: '/ɡ/',
    rule: '[gu] + nguyên âm ở âm NHẤN trọng âm',
    examples: [
      { word: 'guess', ipa: '/ɡes/', highlight: 'gu được nhấn → /ɡ/' },
      { word: 'guide', ipa: '/ɡaɪd/', highlight: 'gu được nhấn → /ɡ/' },
      { word: 'guitar', ipa: '/ɡɪˈtɑːr/', highlight: '[u] câm giúp [g] giữ cứng /ɡ/' },
    ],
    tip: 'Chữ [u] ở đây chỉ làm "lá chắn" để [g] không bị biến thành /dʒ/ trước [e, i] nên chỉ đọc /ɡ/.',
    tone: 'emerald',
  },
];

export const B102_EXCEPTIONS: ExceptionWord342[] = [
  { word: 'assuage', ipa: '/əˈsweɪdʒ/', note: 'Nhấn âm 2 · [age] được nhấn nên đọc /eɪdʒ/' },
  { word: 'encage', ipa: '/ɪnˈkeɪdʒ/', note: 'Tiền tố [en] + gốc [cage] → nhấn âm 2 /keɪdʒ/' },
  { word: 'engage', ipa: '/ɪnˈɡeɪdʒ/', note: 'Tiền tố [en] + [gage] → nhấn âm 2 /ɡeɪdʒ/' },
  { word: 'enrage', ipa: '/ɪnˈreɪdʒ/', note: 'Tiền tố [en] + gốc [rage] → nhấn âm 2 /reɪdʒ/' },
];

export const B102_PRACTICE_WORDS: PracticeWord342[] = [
  // Bảng từ 1 (20 từ)
  { word: 'adage', ipa: '/ˈæ.dɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [a] → /æ/ · [age] → /ɪdʒ/' },
  { word: 'baggage', ipa: '/ˈbæ.ɡɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [bag] → /æ/ · [age] → /ɪdʒ/' },
  { word: 'bandage', ipa: '/ˈbæn.dɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [ban] → /æ/ · [age] → /ɪdʒ/' },
  { word: 'blockage', ipa: '/ˈblɒ.kɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [block] → /ɒ/ · [age] → /ɪdʒ/' },
  { word: 'bondage', ipa: '/ˈbɒn.dɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [bon] → /ɒ/ · [age] → /ɪdʒ/' },
  { word: 'damage', ipa: '/ˈdæ.mɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [da] → /æ/ · [age] → /ɪdʒ/' },
  { word: 'cabbage', ipa: '/ˈkæ.bɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [cab] → /æ/ · [age] → /ɪdʒ/' },
  { word: 'carriage', ipa: '/ˈkæ.rɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [car] → /æ/ · [iage] → /ɪdʒ/' },
  { word: 'cottage', ipa: '/ˈkɒ.tɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [cot] → /ɒ/ · [age] → /ɪdʒ/' },
  { word: 'leakage', ipa: '/ˈliː.kɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [ea] → /iː/ · [age] → /ɪdʒ/' },
  { word: 'dockage', ipa: '/ˈdɒ.kɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [dock] → /ɒ/ · [age] → /ɪdʒ/' },
  { word: 'drainage', ipa: '/ˈdreɪ.nɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [ai] → /eɪ/ · [age] → /ɪdʒ/' },
  { word: 'image', ipa: '/ˈɪ.mɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [i] → /ɪ/ · [age] → /ɪdʒ/' },
  { word: 'lockage', ipa: '/ˈlɒ.kɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [lock] → /ɒ/ · [age] → /ɪdʒ/' },
  {
    word: 'language',
    ipa: '/ˈlæŋ.ɡwɪdʒ/',
    sound: '/ɪdʒ/',
    group: '[age] không nhấn → /ɪdʒ/',
    table: 1,
    stressHint: 'Âm 1 [lan] → /læŋ/ · [gu]→/ɡw/',
    highlightNote: 'Từ mẫu Bài 102: [n] trước [g] → /ŋ/, [gu] không nhấn → /ɡw/.',
  },
  { word: 'linkage', ipa: '/ˈlɪŋ.kɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [link] → /lɪŋ/ ([n]+[k]→/ŋ/)' },
  { word: 'savage', ipa: '/ˈsæ.vɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [sa] → /æ/ · [age] → /ɪdʒ/' },
  {
    word: 'massage',
    ipa: '/ˈmæ.sɑːʒ/',
    sound: '/ɑːʒ/',
    group: 'Gốc tiếng Pháp → /ɑːʒ/',
    table: 1,
    stressHint: 'Gốc tiếng Pháp · [age] đọc /ɑːʒ/',
    highlightNote: 'Từ gốc tiếng Pháp: đuôi [age] đọc /ɑːʒ/ (không đọc /ɪdʒ/).',
  },
  {
    word: 'luggage',
    ipa: '/ˈlʌ.ɡɪdʒ/',
    sound: '/ɪdʒ/',
    group: '[age] không nhấn → /ɪdʒ/',
    table: 1,
    stressHint: 'Âm 1 [lug] → /lʌ/ ([u]+2 PA)',
    highlightNote: 'Từ mẫu Bài 102: [u] + 2 PA [gg] → /ʌ/.',
  },
  { word: 'manage', ipa: '/ˈmæ.nɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 1, stressHint: 'Âm 1 [ma] → /æ/ · [age] → /ɪdʒ/' },

  // Bảng từ 2 (20 từ)
  { word: 'package', ipa: '/ˈpæ.kɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [pack] → /æ/ · [age] → /ɪdʒ/' },
  { word: 'passage', ipa: '/ˈpæ.sɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [pas] → /æ/ · [age] → /ɪdʒ/' },
  { word: 'pillage', ipa: '/ˈpɪ.lɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [pil] → /ɪ/ · [age] → /ɪdʒ/' },
  { word: 'plumage', ipa: '/ˈpluː.mɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [plu] → /uː/ ([u] sau [l])' },
  { word: 'pottage', ipa: '/ˈpɒ.tɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [pot] → /ɒ/ · [age] → /ɪdʒ/' },
  { word: 'ravage', ipa: '/ˈræ.vɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [ra] → /æ/ · [age] → /ɪdʒ/' },
  { word: 'rummage', ipa: '/ˈrʌ.mɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [rum] → /ʌ/ ([u]+2 PA)' },
  { word: 'salvage', ipa: '/ˈsæl.vɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [sal] → /æl/ · [age] → /ɪdʒ/' },
  { word: 'usage', ipa: '/ˈjuː.zɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [u] → /juː/ · [age] → /ɪdʒ/' },
  { word: 'vantage', ipa: '/ˈvæn.tɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [van] → /æ/ · [age] → /ɪdʒ/' },
  { word: 'seepage', ipa: '/ˈsiː.pɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [ee] → /iː/ · [age] → /ɪdʒ/' },
  { word: 'shrinkage', ipa: '/ˈʃrɪŋ.kɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [shrink] → /ʃrɪŋ/ ([n]+[k]→/ŋ/)' },
  { word: 'village', ipa: '/ˈvɪ.lɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [vil] → /ɪ/ · [age] → /ɪdʒ/' },
  { word: 'suffrage', ipa: '/ˈsʌ.frɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [suf] → /ʌ/ ([u]+2 PA)' },
  { word: 'tankage', ipa: '/ˈtæŋ.kɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [tank] → /tæŋ/ ([n]+[k]→/ŋ/)' },
  { word: 'tillage', ipa: '/ˈtɪ.lɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [til] → /ɪ/ · [age] → /ɪdʒ/' },
  {
    word: 'garage',
    ipa: '/ˈɡæ.rɑːʒ/',
    sound: '/ɑːʒ/',
    group: 'Gốc tiếng Pháp → /ɑːʒ/',
    table: 2,
    stressHint: 'Gốc tiếng Pháp · [age] đọc /ɑːʒ/',
    highlightNote: 'Gốc tiếng Pháp giống massage: Anh–Anh /ˈɡæ.rɑːʒ/ (hoặc /ˈɡær.ɪdʒ/).',
  },
  { word: 'marriage', ipa: '/ˈmæ.rɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [mar] → /æ/ · [iage] → /ɪdʒ/' },
  { word: 'message', ipa: '/ˈme.sɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [mes] → /e/ · [age] → /ɪdʒ/' },
  { word: 'vintage', ipa: '/ˈvɪn.tɪdʒ/', sound: '/ɪdʒ/', group: '[age] không nhấn → /ɪdʒ/', table: 2, stressHint: 'Âm 1 [vin] → /ɪ/ · [age] → /ɪdʒ/' },
];

// =========================================================================
// CHẶNG 3 · TRANG 346–348 · BÀI 103 (execute – attitude · Đuôi [ute, ude])
// =========================================================================

export const B103_MINDMAP: MindmapNode342[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [e]", detail: 'Quy luật dấu hiệu [ute]/[ude]: trọng âm cách [ute], [ude] 1 âm tiết', color: 'rose' },
  { step: '2. Âm [e]', label: '[e] → /e/', detail: '[e] không thuộc quy luật đọc /iː/ nên đọc là /e/', color: 'amber' },
  { step: '3. Âm [x]', label: '[x] → /ks/', detail: '[x] ở quy luật đọc là /ks/ (không đứng ngay trước NA nhấn)', color: 'emerald' },
  { step: '4. Âm [ute]', label: '[ute] → /juːt/ (huyền)', detail: '[u] không nhấn thuộc TH(3) → /juː/, thêm dấu huyền để tròn ngữ điệu', color: 'indigo' },
];

export const B103_PRACTICE_WORDS: PracticeWord342[] = [
  // Bảng từ 1 (20 từ)
  { word: 'absolute', ipa: '/ˈæb.sə.luːt/', sound: '/uː/', group: '[u] sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Cách [ute] 1 âm → [ab] · [lu]→/luːt/' },
  { word: 'altitude', ipa: '/ˈæl.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ude] 1 âm → [al] · [tude]→/tjuːd/' },
  {
    word: 'distribute',
    ipa: '/ˈdɪs.trɪ.bjuːt/',
    sound: '/juː/',
    group: 'Còn lại → /juː/ (huyền)',
    table: 1,
    stressHint: 'Cách [ute] 1 âm → [dis] (theo quy luật [ute])',
    highlightNote: 'Lưu ý giao tiếp hiện đại: động từ cũng hay đọc /dɪˈstrɪb.juːt/.',
  },
  { word: 'aptitude', ipa: '/ˈæp.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ude] 1 âm → [ap] · [tude]→/tjuːd/' },
  {
    word: 'attribute',
    ipa: '/ˈæ.trɪ.bjuːt/',
    sound: '/juː/',
    group: 'Còn lại → /juː/ (huyền)',
    table: 1,
    stressHint: 'Cách [ute] 1 âm → [a] (danh từ: thuộc tính)',
  },
  { word: 'attitude', ipa: '/ˈæ.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Từ mẫu Bài 103 · nhấn [a], [tude]→/tjuːd/' },
  { word: 'gratitude', ipa: '/ˈɡræ.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ude] 1 âm → [gra] · [tude]→/tjuːd/' },
  { word: 'electrocute', ipa: '/ɪˈlek.trə.kjuːt/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ute] 1 âm → [lec] · [cute]→/kjuːt/' },
  { word: 'destitute', ipa: '/ˈdes.tɪ.tjuːt/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ute] 1 âm → [des] · [tute]→/tjuːt/' },
  { word: 'dissolute', ipa: '/ˈdɪ.sə.luːt/', sound: '/uː/', group: '[u] sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Cách [ute] 1 âm → [di] · [lute]→/luːt/' },
  { word: 'solitude', ipa: '/ˈsɒ.lɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ude] 1 âm → [so] · [tude]→/tjuːd/' },
  { word: 'ineptitude', ipa: '/ɪˈnep.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ude] 1 âm → [nep] · [tude]→/tjuːd/' },
  { word: 'institute', ipa: '/ˈɪn.stɪ.tjuːt/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ute] 1 âm → [in] · [tute]→/tjuːt/' },
  { word: 'execute', ipa: '/ˈek.sɪ.kjuːt/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Từ mẫu Bài 103 · nhấn [e], [x]→/ks/' },
  { word: 'rectitude', ipa: '/ˈrek.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ude] 1 âm → [rec] · [tude]→/tjuːd/' },
  { word: 'plenitude', ipa: '/ˈple.nɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ude] 1 âm → [ple] · [tude]→/tjuːd/' },
  { word: 'similitude', ipa: '/sɪˈmɪ.lɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Cách [ude] 1 âm → [mi] · [tude]→/tjuːd/' },
  { word: 'substitute', ipa: '/ˈsʌb.stɪ.tjuːt/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Âm 1 [sub]→/ʌ/ ([u]+2 PA) · [tute]→/tjuːt/' },
  { word: 'multitude', ipa: '/ˈmʌl.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 1, stressHint: 'Âm 1 [mul]→/ʌ/ ([u]+2 PA) · [tude]→/tjuːd/' },
  { word: 'irresolute', ipa: '/ɪˈre.zə.luːt/', sound: '/uː/', group: '[u] sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Cách [ute] 1 âm → [re] · [lute]→/luːt/' },

  // Bảng từ 2 (18 từ)
  { word: 'prostitute', ipa: '/ˈprɒ.stɪ.tjuːt/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ute] 1 âm → [pro] · [tute]→/tjuːt/' },
  { word: 'resolute', ipa: '/ˈre.zə.luːt/', sound: '/uː/', group: '[u] sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Cách [ute] 1 âm → [re] · [lute]→/luːt/' },
  { word: 'lassitude', ipa: '/ˈlæ.sɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ude] 1 âm → [la] · [tude]→/tjuːd/' },
  { word: 'interlude', ipa: '/ˈɪn.tə.luːd/', sound: '/uː/', group: '[u] sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Cách [ude] 1 âm → [in] · [lude]→/luːd/' },
  { word: 'involute', ipa: '/ˈɪn.və.luːt/', sound: '/uː/', group: '[u] sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Cách [ute] 1 âm → [in] · [lute]→/luːt/' },
  {
    word: 'parachute',
    ipa: '/ˈpæ.rə.ʃuːt/',
    sound: '/uː/',
    group: '[u] sau [r, l, tr, ch, j] → /uː/',
    table: 2,
    stressHint: 'Cách [ute] 1 âm → [pa] · [ch]→/ʃ/, [u] sau [ch]→/uː/',
    highlightNote: 'Gốc Pháp nên [ch] đọc /ʃ/ và [u] sau [ch] đọc /uː/.',
  },
  { word: 'prosecute', ipa: '/ˈprɒ.sɪ.kjuːt/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ute] 1 âm → [pro] · [cute]→/kjuːt/' },
  { word: 'infinitude', ipa: '/ɪnˈfɪ.nɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ude] 1 âm → [fi] · [tude]→/tjuːd/' },
  {
    word: 'contribute',
    ipa: '/ˈkɒn.trɪ.bjuːt/',
    sound: '/juː/',
    group: 'Còn lại → /juː/ (huyền)',
    table: 2,
    stressHint: 'Cách [ute] 1 âm → [con] (cũng hay đọc /kənˈtrɪb.juːt/)',
  },
  { word: 'longitude', ipa: '/ˈlɒn.dʒɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ude] 1 âm → [lon] · [g]+[i]→/dʒ/' },
  { word: 'beatitude', ipa: '/biˈæ.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ude] 1 âm → [a] · [tude]→/tjuːd/' },
  { word: 'pulchritude', ipa: '/ˈpʌl.krɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Âm 1 [pul]→/ʌ/ · [ch]→/k/ · [tude]→/tjuːd/' },
  { word: 'inexactitude', ipa: '/ˌɪ.nɪɡˈzæk.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Chính [zac], phụ [i] · [tude]→/tjuːd/' },
  { word: 'ingratitude', ipa: '/ɪnˈɡræ.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ude] 1 âm → [gra] · [tude]→/tjuːd/' },
  { word: 'promptitude', ipa: '/ˈprɒmp.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ude] 1 âm → [promp] · [tude]→/tjuːd/' },
  { word: 'exactitude', ipa: '/ɪɡˈzæk.tɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ude] 1 âm → [zac] · [x]→/ɡz/' },
  { word: 'magnitude', ipa: '/ˈmæɡ.nɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ude] 1 âm → [mag] · [tude]→/tjuːd/' },
  { word: 'solicitude', ipa: '/səˈlɪ.sɪ.tjuːd/', sound: '/juː/', group: 'Còn lại → /juː/ (huyền)', table: 2, stressHint: 'Cách [ude] 1 âm → [li] · [c]+[i]→/s/' },
];

// =========================================================================
// CHẶNG 4 · TRANG 349–351 · BÀI 104 (solution – production · Dấu hiệu [io])
// =========================================================================

export const B104_MINDMAP: MindmapNode342[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [duc]", detail: 'Từ có [ia, ien, io, iu] → trọng âm ở ngay trước nó ([io])', color: 'rose' },
  { step: '2. Âm [u]', label: '[u] → /ʌ/', detail: 'TH(1): [u] + 2 phụ âm [ct] nên [u] đọc là /ʌ/', color: 'amber' },
  { step: '3. Âm [c]', label: '[c] → /k/', detail: '[c] không đứng trước [e, i, y, ia, io...] nên đọc là /k/', color: 'emerald' },
  { step: '4. Âm [pro]', label: '[o] → /ə/', detail: '[o] không nhấn trọng âm đọc thành /ə/ (thêm huyền)', color: 'indigo' },
];

export const B104_PRACTICE_WORDS: PracticeWord342[] = [
  // Bảng từ 1 (Trang 350 · 20 từ)
  { word: 'ablution', ipa: '/əˈbluː.ʃən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [blu] · sau [l] → /uː/' },
  { word: 'allusion', ipa: '/əˈluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [lu] · [s]+[io] → /ʒ/' },
  { word: 'collusion', ipa: '/kəˈluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [lu] · sau [l] → /uː/' },
  { word: 'confusion', ipa: '/kənˈfjuː.ʒən/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 1, stressHint: 'Trước [io] → [fu] · sau [f] → /juː/' },
  { word: 'communion', ipa: '/kəˈmjuː.njən/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 1, stressHint: 'Trước [io] → [mu] · sau [m] → /juː/' },
  { word: 'conclusion', ipa: '/kənˈkluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [clu] · sau [l] → /uː/' },
  { word: 'contusion', ipa: '/kənˈtjuː.ʒən/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 1, stressHint: 'Trước [io] → [tu] · sau [t] → /juː/' },
  { word: 'delusion', ipa: '/dɪˈluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [lu] · sau [l] → /uː/' },
  { word: 'diffusion', ipa: '/dɪˈfjuː.ʒən/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 1, stressHint: 'Trước [io] → [fu] · sau [f] → /juː/' },
  { word: 'dilution', ipa: '/daɪˈluː.ʃən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [lu] · sau [l] → /uː/' },
  { word: 'dubious', ipa: '/ˈdjuː.bi.əs/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 1, stressHint: 'Trước [iu/io] → [du] · sau [d] → /juː/' },
  { word: 'effusion', ipa: '/ɪˈfjuː.ʒən/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 1, stressHint: 'Trước [io] → [fu] · sau [f] → /juː/' },
  { word: 'elusion', ipa: '/ɪˈluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [lu] · sau [l] → /uː/' },
  { word: 'illusion', ipa: '/ɪˈluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [lu] · sau [l] → /uː/' },
  { word: 'fusion', ipa: '/ˈfjuː.ʒən/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 1, stressHint: 'Trước [io] → [fu] · sau [f] → /juː/' },
  { word: 'inclusion', ipa: '/ɪnˈkluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [clu] · sau [l] → /uː/' },
  { word: 'exclusion', ipa: '/ɪksˈkluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [clu] · sau [l] → /uː/' },
  { word: 'infusion', ipa: '/ɪnˈfjuː.ʒən/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 1, stressHint: 'Trước [io] → [fu] · sau [f] → /juː/' },
  { word: 'illusionist', ipa: '/ɪˈluː.ʒə.nɪst/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [lu] · đuôi [ist] giữ nguyên' },
  { word: 'intrusion', ipa: '/ɪnˈtruː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 1, stressHint: 'Trước [io] → [tru] · sau [tr] → /uː/' },

  // Bảng từ 2 (Trang 351 · 20 từ)
  { word: 'occlusion', ipa: '/ɒˈkluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Trước [io] → [clu] · sau [l] → /uː/' },
  { word: 'pollution', ipa: '/pəˈluː.ʃən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Trước [io] → [lu] · sau [l] → /uː/' },
  { word: 'profusion', ipa: '/prəˈfjuː.ʒən/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 2, stressHint: 'Trước [io] → [fu] · sau [f] → /juː/' },
  { word: 'protrusion', ipa: '/prəˈtruː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Trước [io] → [tru] · sau [tr] → /uː/' },
  { word: 'seclusion', ipa: '/sɪˈkluː.ʒən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Trước [io] → [clu] · sau [l] → /uː/' },
  { word: 'solution', ipa: '/səˈluː.ʃən/', sound: '/uː/', group: 'TH(2) Sau [r, l, tr, ch, j] → /uː/', table: 2, stressHint: 'Từ mẫu Bài 104 · sau [l] → /uː/' },
  { word: 'studio', ipa: '/ˈstjuː.dɪ.əʊ/', sound: '/juː/', group: 'TH(3) Còn lại → /juː/', table: 2, stressHint: 'Trước [io] → [stu] · sau [t] → /juː/' },
  { word: 'abduction', ipa: '/æbˈdʌk.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [duc] · [u]+2 PA [ct] → /ʌ/' },
  { word: 'assumption', ipa: '/əˈsʌmp.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [sump] · [u]+3 PA → /ʌ/' },
  { word: 'avulsion', ipa: '/əˈvʌl.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [vul] · [u]+2 PA [ls] → /ʌ/' },
  { word: 'bumptious', ipa: '/ˈbʌmp.ʃəs/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [bump] · [u]+3 PA → /ʌ/' },
  { word: 'combustion', ipa: '/kəmˈbʌs.tʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [bus] · [stion] → /stʃən/' },
  { word: 'compulsion', ipa: '/kəmˈpʌl.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [pul] · [u]+2 PA [ls] → /ʌ/' },
  { word: 'concussion', ipa: '/kənˈkʌ.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [cus] · [u]+2 PA [ss] → /ʌ/' },
  { word: 'compunction', ipa: '/kəmˈpʌŋk.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [punc] · [n] trước [c](/k/)→/ŋ/' },
  { word: 'conduction', ipa: '/kənˈdʌk.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [duc] · [u]+2 PA [ct] → /ʌ/' },
  { word: 'corruption', ipa: '/kəˈrʌp.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [rup] · [u]+2 PA [pt] → /ʌ/' },
  { word: 'deduction', ipa: '/dɪˈdʌk.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [duc] · [u]+2 PA [ct] → /ʌ/' },
  { word: 'destruction', ipa: '/dɪˈstrʌk.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [struc] · [u]+2 PA → /ʌ/' },
  { word: 'discussion', ipa: '/dɪˈskʌ.ʃən/', sound: '/ʌ/', group: 'TH(1) [u]+2 PA → /ʌ/', table: 2, stressHint: 'Trước [io] → [scus] · [u]+2 PA [ss] → /ʌ/' },

  // Bảng từ 3 (Trang 351 · 24 từ ôn tập [u]+1 PA+[e] nhấn âm 2)
  { word: 'profuse', ipa: '/prəˈfjuːs/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [fuse] · [u] sau [f] → /juː/' },
  { word: 'protrude', ipa: '/prəˈtruːd/', sound: '/uː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [trude] · sau [tr] → /uː/' },
  { word: 'rebuke', ipa: '/rɪˈbjuːk/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [buke] · [u] sau [b] → /juː/' },
  { word: 'reduce', ipa: '/rɪˈdjuːs/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [duce] · [c]+[e] → /s/' },
  { word: 'refuse', ipa: '/riˈfjuːz/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [fuse] · động từ /rɪˈfjuːz/' },
  { word: 'refute', ipa: '/rɪˈfjuːt/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [fute] · [u] sau [f] → /juː/' },
  { word: 'repute', ipa: '/rɪˈpjuːt/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [pute] · [u] sau [p] → /juː/' },
  { word: 'resume', ipa: '/rɪˈzjuːm/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [sume] · [s] giữa 2 NA → /z/' },
  { word: 'retune', ipa: '/riˈtjuːn/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [tune] · [u] sau [t] → /juː/' },
  { word: 'reuse', ipa: '/riːˈjuːz/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [use] · tiền tố [re] → /riː/' },
  { word: 'salute', ipa: '/səˈluːt/', sound: '/uː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [lute] · sau [l] → /uː/' },
  { word: 'seclude', ipa: '/sɪˈkluːd/', sound: '/uː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [clude] · sau [l] → /uː/' },
  { word: 'seduce', ipa: '/sɪˈdjuːs/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [duce] · [c]+[e] → /s/' },
  { word: 'subsume', ipa: '/səbˈsjuːm/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [sume] · [u] sau [s] → /juː/' },
  { word: 'suffuse', ipa: '/səˈfjuːz/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [fuse] · [u] sau [f] → /juː/' },
  { word: 'volute', ipa: '/vəˈljuːt/', sound: '/uː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [lute] · sách in /vəˈljuːt/ (cũng /vəˈluːt/)' },
  {
    word: 'deluxe',
    ipa: '/dɪˈlʌks/',
    sound: '/ʌ/',
    group: 'TH(1) [u]+2 PA → /ʌ/',
    table: 3,
    stressHint: 'Âm 2 [luxe] · [x]=/ks/ (2 PA) → /ʌ/',
    highlightNote: 'Bẫy hay gặp: chữ [x] đại diện 2 phụ âm /ks/ nên [u] đọc /ʌ/ chứ không đọc /uː/!',
  },
  { word: 'denude', ipa: '/dɪˈnjuːd/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [nude] · [u] sau [n] → /juː/' },
  { word: 'depute', ipa: '/dɪˈpjuːt/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [pute] · [u] sau [p] → /juː/' },
  { word: 'diffuse', ipa: '/dɪˈfjuːs/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [fuse] · tính từ /s/, động từ /z/' },
  { word: 'peruse', ipa: '/pəˈruːz/', sound: '/uː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [ruse] · sau [r] → /uː/' },
  { word: 'pollute', ipa: '/pəˈluːt/', sound: '/uː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [lute] · sau [l] → /uː/' },
  { word: 'preclude', ipa: '/prɪˈkluːd/', sound: '/uː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [clude] · sau [l] → /uː/' },
  { word: 'presume', ipa: '/prɪˈzjuːm/', sound: '/juː/', group: 'Ôn [u]+1 PA+[e] (Bảng 3)', table: 3, stressHint: 'Âm 2 [sume] · [s] giữa 2 NA → /z/' },
];

// =========================================================================
// CHẶNG 5 · TRANG 352–354 · BÀI 105 (Columbus – ranunculus · Đuôi [us] & [n])
// =========================================================================

export const B105_CONSONANT_N_BRANCHES: ConsonantBranch342[] = [
  {
    id: 'n-nk',
    phoneme: '/ŋ/',
    rule: '[n] + [k] mặt chữ',
    examples: [
      { word: 'linkage', ipa: '/ˈlɪŋ.kɪdʒ/', highlight: 'nk → /ŋk/' },
      { word: 'shrinkage', ipa: '/ˈʃrɪŋ.kɪdʒ/', highlight: 'nk → /ŋk/' },
      { word: 'tankage', ipa: '/ˈtæŋ.kɪdʒ/', highlight: 'nk → /ŋk/' },
    ],
    tip: 'Cứ thấy [nk] liền nhau là nâng cuống lưỡi đọc /ŋk/ ngay lập tức.',
    tone: 'rose',
  },
  {
    id: 'n-gk-phoneme',
    phoneme: '/ŋ/',
    rule: '[n] + [ɡ, k] ở PHIÊN ÂM (gồm [ng] cứng & [nc] khi [c]→/k/)',
    examples: [
      { word: 'ranunculus', ipa: '/rəˈnʌŋ.kjʊ.ləs/', highlight: 'nc ([c]→/k/) → /ŋk/' },
      { word: 'language', ipa: '/ˈlæŋ.ɡwɪdʒ/', highlight: 'ng ([g]→/ɡ/) → /ŋɡ/' },
      { word: 'function', ipa: '/ˈfʌŋk.ʃən/', highlight: 'nc ([c]→/k/) → /ŋk/' },
    ],
    tip: 'Nhìn phiên âm của phụ âm đứng sau: nếu [c] đọc /k/ thì [n] đổi thành /ŋ/; nhưng nếu [c] đọc /s/ hoặc /ʃ/ thì [n] vẫn giữ /n/!',
    tone: 'amber',
  },
  {
    id: 'n-default',
    phoneme: '/n/',
    rule: 'Trường hợp còn lại (kể cả [nc] khi [c]→/s/ hoặc /ʃ/)',
    examples: [
      { word: 'consensus', ipa: '/kənˈsen.səs/', highlight: 'ns → /ns/' },
      { word: 'alumnus', ipa: '/əˈlʌm.nəs/', highlight: 'n + NA → /n/' },
      { word: 'conscience', ipa: '/ˈkɒn.ʃəns/', highlight: '[c]→/ʃ/ nên [n] giữ /n/' },
    ],
    tip: 'Đặt đầu lưỡi chạm chân răng trên, giữ nguyên âm /n/ thuần.',
    tone: 'emerald',
  },
];

export const B105_MINDMAP: MindmapNode342[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [lum]", detail: 'Quy luật [us]: trước [us] có 2 phụ âm [mb] → nhấn ngay trước [us]', color: 'rose' },
  { step: '2. Âm [u]', label: '[u] → /ʌ/', detail: 'TH(1): [u] + 2 phụ âm [mb] nên [u] đọc là /ʌ/', color: 'amber' },
  { step: '3. Âm [c]', label: '[c] → /k/', detail: '[c] đứng trước [o] nên đọc là /k/ ([co] không nhấn → /kə/)', color: 'emerald' },
  { step: '4. Âm [l, m, b]', label: 'Giữ nguyên /l, m, b/', detail: 'Các phụ âm [l, m, b] và đuôi [us] → /əs/ ghép tròn thành /kəˈlʌm.bəs/', color: 'indigo' },
];

export const B105_PRACTICE_WORDS: PracticeWord342[] = [
  // Bảng từ 1 (24 từ)
  { word: 'abacus', ipa: '/ˈæ.bə.kəs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: 'Trước [us] có 1 PA [c] → nhấn [a]' },
  { word: 'acanthus', ipa: '/əˈkæn.θəs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: 'Trước [us] có [nth] → nhấn [can]' },
  { word: 'alumnus', ipa: '/əˈlʌm.nəs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: 'Trước [us] có 2 PA [mn] → nhấn [lum]' },
  { word: 'animus', ipa: '/ˈæ.nɪ.məs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: 'Trước [us] có 1 PA [m] → nhấn [a]' },
  { word: 'hibiscus', ipa: '/hɪˈbɪs.kəs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: 'Trước [us] có 2 PA [sc] → nhấn [bis]' },
  { word: 'augustus', ipa: '/əˈɡʌs.təs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: 'Trước [us] có 2 PA [st] → nhấn [gus]' },
  { word: 'bacillus', ipa: '/bəˈsɪ.ləs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: 'Trước [us] có 2 PA [ll] → nhấn [cil]' },
  { word: 'calculus', ipa: '/ˈkæl.kjʊ.ləs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: 'Trước [us] có 1 PA [l] → nhấn [cal]' },
  { word: 'columbus', ipa: '/kəˈlʌm.bəs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: 'Từ mẫu Bài 105 · 2 PA [mb] → [lum]' },
  { word: 'consensus', ipa: '/kənˈsen.səs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: 'Trước [us] có 2 PA [ns] → nhấn [sen]' },
  { word: 'cumulus', ipa: '/ˈkjuː.mjʊ.ləs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [l] → nhấn [cu] (/kjuː/)' },
  { word: 'meniscus', ipa: '/mɪˈnɪs.kəs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: 'Trước [us] có 2 PA [sc] → nhấn [nis]' },
  { word: 'damascus', ipa: '/dəˈmæs.kəs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: 'Trước [us] có 2 PA [sc] → nhấn [mas]' },
  { word: 'emeritus', ipa: '/iˈme.rɪ.təs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [t] → cách [us] 1 âm tại [me]' },
  { word: 'stimulus', ipa: '/ˈstɪ.mjʊ.ləs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [l] → cách [us] 1 âm tại [sti]' },
  { word: 'exodus', ipa: '/ˈek.sə.dəs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [d] → nhấn [ex] ([x]→/ks/)' },
  { word: 'impetus', ipa: '/ˈɪm.pɪ.təs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [t] → cách [us] 1 âm tại [im]' },
  { word: 'lazarus', ipa: '/ˈlæ.zə.rəs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [r] → cách [us] 1 âm tại [la]' },
  { word: 'syllabus', ipa: '/ˈsɪ.lə.bəs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [b] → cách [us] 1 âm tại [sy]' },
  { word: 'pegasus', ipa: '/ˈpe.ɡə.səs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [s] → cách [us] 1 âm tại [pe]' },
  { word: 'modulus', ipa: '/ˈmɒ.djʊ.ləs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [l] → cách [us] 1 âm tại [mo]' },
  { word: 'octopus', ipa: '/ˈɒk.tə.pəs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [p] → cách [us] 1 âm tại [oc]' },
  { word: 'Olympus', ipa: '/əʊˈlɪm.pəs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 1, stressHint: '2 PA [mp] trước [us] → nhấn [lym]' },
  { word: 'tumulus', ipa: '/ˈtjuː.mjʊ.ləs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 1, stressHint: '1 PA [l] → nhấn [tu] (/tjuː/)' },

  // Bảng từ 2 (9 từ dài)
  { word: 'asparagus', ipa: '/əˈspæ.rə.ɡəs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 2, stressHint: '1 PA [g] → cách [us] 1 âm tại [spa]' },
  { word: 'hippocampus', ipa: '/ˌhɪ.pəʊˈkæm.pəs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 2, stressHint: '2 PA [mp] → chính [cam], phụ [hi]' },
  { word: 'hippopotamus', ipa: '/ˌhɪ.pəˈpɒ.tə.məs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 2, stressHint: '1 PA [m] → chính [po], phụ [hi]' },
  { word: 'hypothalamus', ipa: '/ˌhaɪ.pəˈθæ.lə.məs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 2, stressHint: '1 PA [m] → chính [tha], phụ [hy]' },
  { word: 'sarcophagus', ipa: '/səˈkɒ.fə.ɡəs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 2, stressHint: '1 PA [g] → cách [us] 1 âm tại [co]' },
  { word: 'eucalyptus', ipa: '/ˌjuː.kəˈlɪp.təs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 2, stressHint: '2 PA [pt] → chính [lyp], phụ [eu]' },
  { word: 'prospectus', ipa: '/prəˈspek.təs/', sound: 'Ngay trước', group: '2 PA trước [us] → ngay trước [us]', table: 2, stressHint: '2 PA [ct] → nhấn ngay trước [spec]' },
  { word: 'umbilicus', ipa: '/ʌmˈbɪ.lɪ.kəs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 2, stressHint: '1 PA [c] → cách [us] 1 âm tại [bi]' },
  { word: 'phosphorus', ipa: '/ˈfɒs.fə.rəs/', sound: 'Cách 1 âm', group: '1 PA trước [us] → cách 1 âm', table: 2, stressHint: '1 PA [r] → cách [us] 1 âm tại [phos]' },
];

// =========================================================================
// CHẶNG 6 · TRANG 355–357 · BÀI 106 (redundant – lubricant · Đuôi [ant])
// =========================================================================

export const B106_MINDMAP: MindmapNode342[] = [
  { step: '1. Trọng âm', label: "Trọng âm (') ở [dun]", detail: 'Quy luật [ant]: trước [ant] có 2 phụ âm [nd] → nhấn ngay trước [ant]', color: 'rose' },
  { step: '2. Âm [u]', label: '[u] → /ʌ/', detail: 'TH(1): [u] + 2 phụ âm [nd] nên [u] đọc là /ʌ/', color: 'amber' },
  { step: '3. Âm [e]', label: '[e] → /ɪ/', detail: '[e] không nhấn trong [re] đọc là /ɪ/ (thêm huyền)', color: 'emerald' },
  { step: '4. Âm [a]', label: '[a] → /ə/', detail: '[a] không nhấn trong đuôi [ant] đọc là /ə/ → /dənt/', color: 'indigo' },
];

export const B106_PRACTICE_WORDS: PracticeWord342[] = [
  // Bảng từ 1 (Trang 356 · 16 từ đuôi [ant])
  { word: 'abundant', ipa: '/əˈbʌn.dənt/', sound: 'Ngay trước', group: '2 PA trước [ant] → ngay trước', table: 1, stressHint: '2 PA [nd] → nhấn [bun] (/ʌ/)' },
  { word: 'redundant', ipa: '/rɪˈdʌn.dənt/', sound: 'Ngay trước', group: '2 PA trước [ant] → ngay trước', table: 1, stressHint: 'Từ mẫu Bài 106 · 2 PA [nd] → [dun]' },
  { word: 'consultant', ipa: '/kənˈsʌl.tənt/', sound: 'Ngay trước', group: '2 PA trước [ant] → ngay trước', table: 1, stressHint: '2 PA [lt] → nhấn [sul] (/ʌ/)' },
  { word: 'fulminant', ipa: '/ˈfʌl.mɪ.nənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 1, stressHint: '1 PA [n] → nhấn [ful] (/ʌ/)' },
  { word: 'resultant', ipa: '/rɪˈzʌl.tənt/', sound: 'Ngay trước', group: '2 PA trước [ant] → ngay trước', table: 1, stressHint: '2 PA [lt] → nhấn [zul] (/ʌ/)' },
  { word: 'supplicant', ipa: '/ˈsʌp.lɪ.kənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 1, stressHint: '1 PA [c] → nhấn [sup] (/ʌ/)' },
  { word: 'reluctant', ipa: '/rɪˈlʌk.tənt/', sound: 'Ngay trước', group: '2 PA trước [ant] → ngay trước', table: 1, stressHint: '2 PA [ct] → nhấn [luc] (/ʌ/)' },
  { word: 'repugnant', ipa: '/rɪˈpʌɡ.nənt/', sound: 'Ngay trước', group: '2 PA trước [ant] → ngay trước', table: 1, stressHint: '2 PA [gn] → nhấn [pug] (/ʌ/)' },
  { word: 'ruminant', ipa: '/ˈruː.mɪ.nənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 1, stressHint: '1 PA [n] → nhấn [ru] (sau [r] → /uː/)' },
  { word: 'jubilant', ipa: '/ˈdʒuː.bɪ.lənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 1, stressHint: '1 PA [l] → nhấn [ju] (sau [j] → /uː/)' },
  { word: 'lubricant', ipa: '/ˈluː.brɪ.kənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 1, stressHint: 'Từ mẫu Bài 106 · 1 PA [c] → [lu] (/uː/)' },
  { word: 'convulsant', ipa: '/kənˈvʌl.sənt/', sound: 'Ngay trước', group: '2 PA trước [ant] → ngay trước', table: 1, stressHint: '2 PA [ls] → nhấn [vul] (/ʌ/)' },
  { word: 'pollutant', ipa: '/pəˈluː.tənt/', sound: 'Ngay trước', group: 'Ngoại lệ gốc pollute', table: 1, stressHint: 'Gốc [pollute] → giữ nhấn [lu] (/uː/)', highlightNote: 'Giữ nguyên trọng âm của động từ gốc pollute (/pəˈluːt/).' },
  { word: 'exultant', ipa: '/ɪɡˈzʌl.tənt/', sound: 'Ngay trước', group: '2 PA trước [ant] → ngay trước', table: 1, stressHint: '2 PA [lt] → nhấn [zul] ([x]→/ɡz/)' },
  { word: 'tolerant', ipa: '/ˈtɒ.lə.rənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 1, stressHint: '1 PA [r] → nhấn [to] (/ɒ/)' },
  { word: 'occupant', ipa: '/ˈɒ.kjʊ.pənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 1, stressHint: '1 PA [p] → nhấn [oc] (/ɒ/)' },

  // Bảng từ 2 (Trang 357 · 24 từ ôn [io] & [ant])
  { word: 'disjunction', ipa: '/dɪsˈdʒʌŋk.ʃn/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [junc] ([n]+[c]→/ŋk/)' },
  { word: 'disruption', ipa: '/dɪsˈrʌp.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [rup] (/ʌ/)' },
  { word: 'dysfunction', ipa: '/dɪsˈfʌŋk.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [func] ([n]+[c]→/ŋk/)' },
  { word: 'eduction', ipa: '/iˈdʌk.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [duc] (/ʌ/)' },
  { word: 'emulsion', ipa: '/ɪˈmʌl.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [mul] (/ʌ/)' },
  { word: 'eruption', ipa: '/ɪˈrʌp.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [rup] (/ʌ/)' },
  { word: 'expulsion', ipa: '/ɪkˈspʌl.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [spul] (/ʌ/)' },
  { word: 'function', ipa: '/ˈfʌŋk.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [func] ([n]→/ŋ/)' },
  { word: 'functional', ipa: '/ˈfʌŋk.ʃə.nl/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [func] · [al]→/l/' },
  { word: 'illustrious', ipa: '/ɪˈlʌs.trɪ.əs/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [lus] (/ʌ/)' },
  { word: 'impulsion', ipa: '/ɪmˈpʌl.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [pul] (/ʌ/)' },
  { word: 'induction', ipa: '/ɪnˈdʌk.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [duc] (/ʌ/)' },
  { word: 'industrious', ipa: '/ɪnˈdʌs.trɪ.əs/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [dus] (/ʌ/)' },
  { word: 'injunction', ipa: '/ɪnˈdʒʌŋk.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [junc] ([n]→/ŋ/)' },
  { word: 'instruction', ipa: '/ɪnˈstrʌk.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [struc] (/ʌ/)' },
  { word: 'instructional', ipa: '/ɪnˈstrʌk.ʃənl/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [struc] · [al]→/l/' },
  { word: 'irruption', ipa: '/ɪˈrʌp.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [rup] (/ʌ/)' },
  { word: 'junction', ipa: '/ˈdʒʌŋk.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [junc] ([n]→/ŋ/)' },
  { word: 'luscious', ipa: '/ˈlʌ.ʃəs/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [lu] · [sc]+[io]→/ʃ/' },
  { word: 'obstruction', ipa: '/əbˈstrʌk.ʃən/', sound: 'Ôn [io]', group: 'Ôn [io] + [ant] (Bảng 2)', table: 2, stressHint: 'Trước [io] → [struc] (/ʌ/)' },
  { word: 'dominant', ipa: '/ˈdɒ.mɪ.nənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 2, stressHint: '1 PA [n] → nhấn [do] (/ɒ/)' },
  { word: 'combatant', ipa: '/ˈkɒm.bə.tnt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 2, stressHint: '1 PA [t] → nhấn [com] (/ɒ/)' },
  { word: 'intolerant', ipa: '/ɪnˈtɒ.lə.rənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 2, stressHint: '1 PA [r] → nhấn [to] (/ɒ/)' },
  { word: 'consonant', ipa: '/ˈkɒn.sə.nənt/', sound: 'Cách 1 âm', group: '1 PA trước [ant] → cách 1 âm', table: 2, stressHint: '1 PA [n] → nhấn [con] (/ɒ/)' },

  // Bảng từ 3 (Trang 357 · 24 từ 1 âm tiết ôn tập [o]/[i]+1 PA+[e] vs [i]+2 PA)
  { word: 'whole', ipa: '/həʊl/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/ · [w] câm' },
  { word: 'stoke', ipa: '/stəʊk/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'trope', ipa: '/trəʊp/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'smoke', ipa: '/sməʊk/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'throne', ipa: '/θrəʊn/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'thole', ipa: '/θəʊl/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'chrome', ipa: '/krəʊm/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/ · [ch]→/k/' },
  { word: 'stone', ipa: '/stəʊn/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'quite', ipa: '/kwaɪt/', sound: '/aɪ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[i]+1 PA+[e] → /aɪ/' },
  { word: 'flick', ipa: '/flɪk/', sound: '/ɪ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[i]+2 PA [ck] → /ɪ/' },
  { word: 'joke', ipa: '/dʒəʊk/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'lone', ipa: '/ləʊn/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'smile', ipa: '/smaɪl/', sound: '/aɪ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[i]+1 PA+[e] → /aɪ/' },
  { word: 'hinge', ipa: '/hɪndʒ/', sound: '/ɪ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[i]+2 PA [ng] → /ɪ/' },
  { word: 'lope', ipa: '/ləʊp/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'mope', ipa: '/məʊp/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'prize', ipa: '/praɪz/', sound: '/aɪ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[i]+1 PA+[e] → /aɪ/' },
  { word: 'fridge', ipa: '/frɪdʒ/', sound: '/ɪ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[i]+2 PA [dg] → /ɪ/' },
  { word: 'mole', ipa: '/məʊl/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'nope', ipa: '/nəʊp/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'spite', ipa: '/spaɪt/', sound: '/aɪ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[i]+1 PA+[e] → /aɪ/' },
  { word: 'hint', ipa: '/hɪnt/', sound: '/ɪ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[i]+2 PA [nt] → /ɪ/' },
  { word: 'nose', ipa: '/nəʊz/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
  { word: 'pole', ipa: '/pəʊl/', sound: '/əʊ/', group: 'Ôn 1 âm tiết (Bảng 3)', table: 3, stressHint: '[o]+1 PA+[e] → /əʊ/' },
];

// =========================================================================
// CHẶNG 7 · TRANG 358–360 · BÀI 107 (unafraid – unconscious · Tiền tố [un])
// =========================================================================

export const B107_MINDMAP: MindmapNode342[] = [
  { step: '1. Trọng âm chính', label: "Chính (') ở [fraid]", detail: 'Quy luật dấu hiệu [ai]: trọng âm chính rơi thẳng vào [ai]', color: 'rose' },
  { step: '2. Trọng âm phụ', label: 'Phụ (,) ở [un]', detail: 'Cách trọng âm chính 1 âm tiết ([a]) nên [un] mang trọng âm phụ (,)', color: 'amber' },
  { step: '3. Âm [ai]', label: '[ai] → /eɪ/', detail: 'Cụm [ai] được nhấn trọng âm đọc là /eɪ/ → /ˈfreɪd/', color: 'emerald' },
  { step: '4. Âm [un]', label: '[un] → /ˌʌn/ (ngang)', detail: 'Mang trọng âm phụ (,) nên đọc ngang giọng [ân], không thêm dấu huyền', color: 'indigo' },
];

export const B107_PRACTICE_WORDS: PracticeWord342[] = [
  // Bảng từ 1 (Trang 360 · 26 từ tiền tố [un])
  { word: 'unable', ipa: '/ʌnˈeɪ.bl/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [a] liền sau → [un] đọc dấu huyền' },
  { word: 'unbalance', ipa: '/ʌnˈbæ.ləns/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [ba] liền sau → [un] đọc dấu huyền' },
  { word: 'unpleasant', ipa: '/ʌnˈple.znt/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [plea] liền sau → [un] đọc dấu huyền' },
  { word: 'unpack', ipa: '/ʌnˈpæk/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [pack] liền sau → [un] đọc dấu huyền' },
  { word: 'unbelief', ipa: '/ˌʌn.bɪˈliːf/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [lief] cách 1 âm → [un] đọc ngang /ˌʌn/' },
  { word: 'unblock', ipa: '/ʌnˈblɒk/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [block] liền sau → [un] đọc dấu huyền' },
  { word: 'unchain', ipa: '/ʌnˈtʃeɪn/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [chain] liền sau → [un] đọc dấu huyền' },
  { word: 'unpopular', ipa: '/ʌnˈpɒ.pjʊ.lə/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [po] liền sau → [un] đọc dấu huyền' },
  { word: 'unequal', ipa: '/ʌnˈiː.kwəl/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [e] liền sau → [un] đọc dấu huyền' },
  { word: 'unexcited', ipa: '/ˌʌ.nɪkˈsaɪ.tɪd/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [ci] cách 1 âm → [un] đọc ngang /ˌʌn/' },
  { word: 'unfailing', ipa: '/ʌnˈfeɪ.lɪŋ/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [fai] liền sau → [un] đọc dấu huyền' },
  { word: 'unresisting', ipa: '/ˌʌn.rɪˈzɪs.tɪŋ/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [sis] cách 1 âm → [un] đọc ngang /ˌʌn/' },
  { word: 'unclasp', ipa: '/ʌnˈklæsp/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [clasp] liền sau → [un] đọc dấu huyền' },
  { word: 'unfold', ipa: '/ʌnˈfəʊld/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [fold] liền sau → [un] đọc dấu huyền' },
  { word: 'unfreeze', ipa: '/ʌnˈfriːz/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [freeze] liền sau → [un] đọc dấu huyền' },
  { word: 'unhappy', ipa: '/ʌnˈhæ.pi/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [hap] liền sau → [un] đọc dấu huyền' },
  { word: 'unhealthy', ipa: '/ʌnˈhel.θi/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [heal] liền sau → [un] đọc dấu huyền' },
  { word: 'unlock', ipa: '/ʌnˈlɒk/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [lock] liền sau → [un] đọc dấu huyền' },
  { word: 'unlucky', ipa: '/ʌnˈlʌ.ki/', sound: '/ʌn/ (huyền)', group: '[un] không nhấn → [ần]', table: 1, stressHint: 'Chính [luck] liền sau → [un] đọc dấu huyền' },
  { word: 'unofficial', ipa: '/ˌʌ.nəˈfɪ.ʃəl/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [fi] (trước [ia]) cách 1 âm → /ˌʌn/' },
  { word: 'unacceptable', ipa: '/ˌʌ.nəkˈsep.tə.bl/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [cep] cách 1 âm → [un] đọc ngang /ˌʌn/' },
  { word: 'unadaptive', ipa: '/ˌʌ.nəˈdæp.tɪv/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [dap] cách 1 âm → [un] đọc ngang /ˌʌn/' },
  { word: 'unbelievable', ipa: '/ˌʌn.bɪˈliː.və.bl/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [lie] cách 1 âm → [un] đọc ngang /ˌʌn/' },
  { word: 'unavailable', ipa: '/ˌʌ.nəˈveɪ.lə.bl/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [vai] cách 1 âm → [un] đọc ngang /ˌʌn/' },
  { word: 'unattractive', ipa: '/ˌʌ.nəˈtræk.tɪv/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [trac] cách 1 âm → [un] đọc ngang /ˌʌn/' },
  { word: 'unfamiliar', ipa: '/ˌʌn.fəˈmɪ.li.ə/', sound: '/ˌʌn/ (ngang)', group: '[un] trọng âm phụ → [ân]', table: 1, stressHint: 'Chính [mi] (trước [ia]) cách 1 âm → /ˌʌn/' },

  // Bảng từ 2 (Trang 360 · 12 từ ôn tập chốt Phần VII)
  { word: 'percussion', ipa: '/pəˈkʌ.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [cus] ([u]+2 PA → /ʌ/)' },
  { word: 'consumption', ipa: '/kənˈsʌmp.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [sump] ([u]+3 PA → /ʌ/)' },
  { word: 'production', ipa: '/prəˈdʌk.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [duc] ([u]+2 PA → /ʌ/)' },
  { word: 'propulsion', ipa: '/prəˈpʌl.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [pul] ([u]+2 PA → /ʌ/)' },
  { word: 'reduction', ipa: '/rɪˈdʌk.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [duc] ([u]+2 PA → /ʌ/)' },
  { word: 'repulsion', ipa: '/rɪˈpʌl.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [pul] ([u]+2 PA → /ʌ/)' },
  { word: 'resumption', ipa: '/rɪˈzʌmp.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [zump] ([u]+3 PA → /ʌ/)' },
  { word: 'union', ipa: '/ˈjuː.ni.ən/', sound: 'Ôn [u]→/juː/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [u] · TH(3) → /juː/' },
  { word: 'ruction', ipa: '/ˈrʌk.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [ruc] ([u]+2 PA → /ʌ/)' },
  { word: 'junior', ipa: '/ˈdʒuː.ni.ə/', sound: 'Ôn [u]→/uː/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [ju] · sau [j] → /uː/' },
  { word: 'construction', ipa: '/kənˈstrʌk.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [struc] ([u]+2 PA → /ʌ/)' },
  { word: 'subduction', ipa: '/səbˈdʌk.ʃən/', sound: 'Ôn [u]→/ʌ/', group: 'Ôn chốt Phần VII (Bảng 2)', table: 2, stressHint: 'Trước [io] → [duc] ([u]+2 PA → /ʌ/)' },
];

// =========================================================================
// CHẶNG 8 · TRANG 361–362 · MỞ KHÓA PHẦN VIII ([ar]) · BÀI 108 + QUIZ 8 CÂU
// =========================================================================

export interface Part8IntroTriplet {
  word: string;
  ipa: string;
  pattern: string;
  sound: string;
  explanation: string;
  tone: 'rose' | 'indigo' | 'emerald';
}

export const B108_INTRO_TRIPLETS: Part8IntroTriplet[] = [
  {
    word: 'parking',
    ipa: '/ˈpɑː.kɪŋ/',
    pattern: '[ar] + phụ âm [k]',
    sound: '/ɑː/',
    explanation: 'Ngay sau [a] là phụ âm [r] + phụ âm [k] → [ar] tạo âm dài /ɑː/ (hoặc /ɑːr/ giọng Mỹ).',
    tone: 'rose',
  },
  {
    word: 'paring',
    ipa: '/ˈpeə.rɪŋ/',
    pattern: '[ar] + nguyên âm [i]',
    sound: '/eə/',
    explanation: 'Ngay sau [a] là phụ âm [r] nhưng tiếp sau [r] là nguyên âm [i] → [ar] biến thành /eə/!',
    tone: 'indigo',
  },
  {
    word: 'packing',
    ipa: '/ˈpæ.kɪŋ/',
    pattern: '[a] + phụ âm khác [R] ([ck])',
    sound: '/æ/',
    explanation: 'Sau [a] không phải [r] mà là [ck] → quay về quy luật Phần III, [a] đọc /æ/.',
    tone: 'emerald',
  },
];

export const P342_362_RAPID_QUIZ: RapidQuiz342[] = [
  {
    word: 'language',
    ipa: '/ˈlæŋ.ɡwɪdʒ/',
    question: 'Trong từ "language", cụm [gu] đứng ở âm không nhấn đọc thế nào?',
    options: ['/ɡw/', '/ɡ/', '/dʒ/'],
    correct: '/ɡw/',
    explain: 'Bài 102 (Trang 344): [gu] + nguyên âm ở âm KHÔNG nhấn đọc /ɡw/; còn ở âm NHẤN đọc /ɡ/.',
  },
  {
    word: 'massage',
    ipa: '/ˈmæ.sɑːʒ/',
    question: 'Đuôi [age] trong từ gốc tiếng Pháp "massage" đọc là gì?',
    options: ['/ɪdʒ/', '/ɑːʒ/', '/eɪdʒ/'],
    correct: '/ɑːʒ/',
    explain: 'Bài 102 (Trang 344–345): Thông thường [age] không nhấn đọc /ɪdʒ/, riêng một số từ gốc Pháp như massage, garage đọc /ɑːʒ/.',
  },
  {
    word: 'parachute',
    ipa: '/ˈpæ.rə.ʃuːt/',
    question: 'Trong "parachute", trọng âm rơi ở đâu và âm [u] không nhấn đọc thành gì?',
    options: ['Nhấn [pa] · [u]→/uː/', 'Nhấn [ra] · [u]→/juː/', 'Nhấn [chute] · [u]→/ʌ/'],
    correct: 'Nhấn [pa] · [u]→/uː/',
    explain: 'Bài 103 (Trang 346–348): Đuôi [ute] kéo trọng âm cách 1 âm về [pa]; [u] sau [ch] đọc /uː/ (thêm dấu huyền).',
  },
  {
    word: 'deluxe',
    ipa: '/dɪˈlʌks/',
    question: 'Vì sao [u] trong "deluxe" đọc là /ʌ/ chứ không phải /uː/?',
    options: ['Vì [x] = /ks/ (2 phụ âm)', 'Vì đứng sau [l]', 'Vì nhấn âm 1'],
    correct: 'Vì [x] = /ks/ (2 phụ âm)',
    explain: 'Trang 351 (Bảng 3): Chữ [x] có phiên âm gồm 2 phụ âm /ks/, nên [u] + 2 PA rơi vào TH(1) → đọc /ʌ/!',
  },
  {
    word: 'ranunculus',
    ipa: '/rəˈnʌŋ.kjʊ.ləs/',
    question: 'Phụ âm [n] trước [c] trong "ranunculus" đọc thành âm nào?',
    options: ['/ŋ/', '/n/', '/ɲ/'],
    correct: '/ŋ/',
    explain: 'Bài 105 (Trang 353): [c] ở đây đọc /k/, nên [n] đứng trước /k/ phiên âm biến thành /ŋ/!',
  },
  {
    word: 'lubricant',
    ipa: '/ˈluː.brɪ.kənt/',
    question: 'Đếm số phụ âm ngay trước [ant] trong "lubricant" → trọng âm rơi vào âm nào?',
    options: ['Âm 1 [lu] (cách 1 âm)', 'Âm 2 [bri] (ngay trước)', 'Âm 3 [cant]'],
    correct: 'Âm 1 [lu] (cách 1 âm)',
    explain: 'Bài 106 (Trang 355): Ngay trước [ant] chỉ có 1 phụ âm [c] → trọng âm cách [ant] 1 âm tại [lu] (/luː/).',
  },
  {
    word: 'unbelievable',
    ipa: '/ˌʌn.bɪˈliː.və.bl/',
    question: 'Tiền tố [un] trong "unbelievable" đọc với ngữ điệu nào?',
    options: ['Đọc ngang [ân] (/ˌʌn/)', 'Đọc dấu huyền [ần] (/ʌn/)', 'Đọc /juːn/'],
    correct: 'Đọc ngang [ân] (/ˌʌn/)',
    explain: 'Bài 107 (Trang 358–360): [un] cách trọng âm chính [lie] 1 âm nên mang trọng âm phụ (,) → đọc ngang [ân] /ˌʌn/.',
  },
  {
    word: 'parking',
    ipa: '/ˈpɑː.kɪŋ/',
    question: 'Theo Bài 108 (Trang 362), câu hỏi ĐẦU TIÊN khi nhìn vào nguyên âm [a, e, i, o, u] là gì?',
    options: ['Sau nguyên âm là [R] hay phụ âm khác?', 'Từ có bao nhiêu chữ cái?', 'Có tiền tố [un] hay không?'],
    correct: 'Sau nguyên âm là [R] hay phụ âm khác?',
    explain: 'Trang 362 (Phần VIII): Phụ âm chia 2 nhánh lớn là [R] và các phụ âm khác — đi với [R] nguyên âm sẽ đổi hoàn toàn cách đọc.',
  },
];
