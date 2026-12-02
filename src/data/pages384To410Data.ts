export interface PracticeWord384 {
  word: string;
  ipa: string;
  sound: string;
  stressHint: string;
  table: 1 | 2 | 3;
  highlightNote?: string;
}

export interface MindmapNode384 {
  step: number;
  label: string;
  rule: string;
  detail: string;
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface BranchItem384 {
  id: string;
  sound: string;
  title: string;
  condition: string;
  formula: string;
  examples: { word: string; ipa: string; note?: string }[];
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface ExceptionWord384 {
  word: string;
  ipa: string;
  note: string;
}

export interface QuizQuestion384 {
  word: string;
  ipa: string;
  prompt: string;
  options: string[];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 384 · THỰC HÀNH BÀI 114 (TIỀN TỐ [con])
// =========================================================================

export const B114_PRACTICE_WORDS: PracticeWord384[] = [
  // Bảng ① (Trang 384)
  { word: 'concave', ipa: '/kənˈkeɪv/', sound: '/eɪ/', stressHint: 'con + [cave]: [a]+1 PA+[e] → /eɪ/', table: 1 },
  { word: 'conceal', ipa: '/kənˈsiːl/', sound: '/iː/', stressHint: 'con + [ceal]: [ea] → /iː/, [c]+e → /s/', table: 1 },
  { word: 'concede', ipa: '/kənˈsiːd/', sound: '/iː/', stressHint: 'con + [cede]: [e]+1 PA+[e] → /iː/', table: 1 },
  { word: 'conceit', ipa: '/kənˈsiːt/', sound: '/iː/', stressHint: 'con + [ceit]: [ei] sau [c] → /iː/', table: 1 },
  { word: 'conceive', ipa: '/kənˈsiːv/', sound: '/iː/', stressHint: 'con + [ceive]: [ei] sau [c] → /iː/', table: 1 },
  { word: 'concise', ipa: '/kənˈsaɪs/', sound: '/aɪ/', stressHint: 'con + [cise]: [i]+1 PA+[e] → /aɪ/', table: 1 },
  { word: 'conclude', ipa: '/kənˈkluːd/', sound: '/uː/', stressHint: 'con + [clude]: [u] sau [l] + [de] → /uː/', table: 1 },
  { word: 'concoct', ipa: '/kənˈkɒkt/', sound: '/ɒ/', stressHint: 'con + [coct]: [o]+2 PA [ct] → /ɒ/', table: 1 },
  { word: 'concern', ipa: '/kənˈsɜːn/', sound: '/ɜː/', stressHint: 'con + [cern]: [er]+PA [n] → /ɜː/', table: 1 },
  { word: 'concur', ipa: '/kənˈkɜː/', sound: '/ɜː/', stressHint: 'con + [cur]: [ur] cuối từ nhấn → /ɜː/', table: 1 },
  { word: 'concuss', ipa: '/kənˈkʌs/', sound: '/ʌ/', stressHint: 'con + [cuss]: [u]+2 PA [ss] → /ʌ/', table: 1 },
  { word: 'condemn', ipa: '/kənˈdem/', sound: '/e/', stressHint: 'con + [demn]: [e]+2 PA → /e/ ([n] cuối câm)', table: 1, highlightNote: 'Cụm [mn] cuối từ: [n] câm → /dem/' },
  { word: 'condense', ipa: '/kənˈdens/', sound: '/e/', stressHint: 'con + [dense]: [e]+2 PA [ns] → /e/', table: 1 },
  { word: 'condole', ipa: '/kənˈdəʊl/', sound: '/əʊ/', stressHint: 'con + [dole]: [o]+1 PA+[e] → /əʊ/', table: 1 },
  { word: 'condone', ipa: '/kənˈdəʊn/', sound: '/əʊ/', stressHint: 'con + [done]: [o]+1 PA+[e] → /əʊ/', table: 1 },
  { word: 'confer', ipa: '/kənˈfɜː/', sound: '/ɜː/', stressHint: 'con + [fer]: [er] cuối từ nhấn → /ɜː/', table: 1 },
  { word: 'converge', ipa: '/kənˈvɜːdʒ/', sound: '/ɜː/', stressHint: 'con + [verge]: [er]+PA [g] → /ɜː/, [ge] → /dʒ/', table: 1 },
  { word: 'converse', ipa: '/kənˈvɜːs/', sound: '/ɜː/', stressHint: 'con + [verse]: [er]+PA [s] → /ɜː/', table: 1 },
  { word: 'confess', ipa: '/kənˈfes/', sound: '/e/', stressHint: 'con + [fess]: [e]+2 PA [ss] → /e/', table: 1 },
  { word: 'contempt', ipa: '/kənˈtempt/', sound: '/e/', stressHint: 'con + [tempt]: [e]+3 PA → /e/', table: 1 },

  // Bảng ② (Trang 384 · 19 từ độc nhất, đã lược bỏ từ confess lặp từ Bảng ①)
  { word: 'consume', ipa: '/kənˈsjuːm/', sound: '/juː/', stressHint: 'con + [sume]: [u]+1 PA+[e] → /juː/', table: 2 },
  { word: 'contain', ipa: '/kənˈteɪn/', sound: '/eɪ/', stressHint: 'con + [tain]: [ai] → /eɪ/', table: 2 },
  { word: 'confound', ipa: '/kənˈfaʊnd/', sound: '/aʊ/', stressHint: 'con + [found]: [ou] → /aʊ/', table: 2 },
  { word: 'confront', ipa: '/kənˈfrʌnt/', sound: '/ʌ/', stressHint: 'con + [front]: nhóm [o] đọc /ʌ/', table: 2, highlightNote: '[o] đặc biệt đọc /ʌ/ giống front' },
  { word: 'confuse', ipa: '/kənˈfjuːz/', sound: '/juː/', stressHint: 'con + [fuse]: [u]+1 PA+[e] → /juː/, [s]→/z/', table: 2 },
  { word: 'congeal', ipa: '/kənˈdʒiːl/', sound: '/iː/', stressHint: 'con + [geal]: [g]+e → /dʒ/, [ea] → /iː/', table: 2 },
  { word: 'congest', ipa: '/kənˈdʒest/', sound: '/e/', stressHint: 'con + [gest]: [g]+e → /dʒ/, [e]+2 PA → /e/', table: 2 },
  { word: 'conjunct', ipa: '/kənˈdʒʌŋkt/', sound: '/ʌ/', stressHint: 'con + [junct]: [u]+3 PA → /ʌ/, [n]+c(/k/) → /ŋ/', table: 2 },
  { word: 'connect', ipa: '/kəˈnekt/', sound: '/e/', stressHint: 'con + [nect]: 2 chữ [nn] gộp /n/ → /kəˈnekt/', table: 2, highlightNote: 'Gặp [nn] kép: [con] đọc gọn /kə/' },
  { word: 'connive', ipa: '/kəˈnaɪv/', sound: '/aɪ/', stressHint: 'con + [nive]: [i]+1 PA+[e] → /aɪ/, [nn] gộp /n/', table: 2 },
  { word: 'connote', ipa: '/kəˈnəʊt/', sound: '/əʊ/', stressHint: 'con + [note]: [o]+1 PA+[e] → /əʊ/, [nn] gộp /n/', table: 2 },
  { word: 'consent', ipa: '/kənˈsent/', sound: '/e/', stressHint: 'con + [sent]: [e]+2 PA [nt] → /e/', table: 2 },
  { word: 'conserve', ipa: '/kənˈsɜːv/', sound: '/ɜː/', stressHint: 'con + [serve]: [er]+PA [v] → /ɜː/', table: 2 },
  { word: 'convulse', ipa: '/kənˈvʌls/', sound: '/ʌ/', stressHint: 'con + [vulse]: [u]+2 PA [ls] → /ʌ/', table: 2 },
  { word: 'constrain', ipa: '/kənˈstreɪn/', sound: '/eɪ/', stressHint: 'con + [strain]: [ai] → /eɪ/', table: 2 },
  { word: 'contuse', ipa: '/kənˈtjuːz/', sound: '/juː/', stressHint: 'con + [tuse]: [u]+1 PA+[e] → /juː/', table: 2 },
  { word: 'contend', ipa: '/kənˈtend/', sound: '/e/', stressHint: 'con + [tend]: [e]+2 PA [nd] → /e/', table: 2 },
  { word: 'convoke', ipa: '/kənˈvəʊk/', sound: '/əʊ/', stressHint: 'con + [voke]: [o]+1 PA+[e] → /əʊ/', table: 2 },
  { word: 'constraint', ipa: '/kənˈstreɪnt/', sound: '/eɪ/', stressHint: 'con + [straint]: [ai] → /eɪ/', table: 2 },
];

// =========================================================================
// CHẶNG 2 · TRANG 385–387 · BÀI 115 (convenience – experience)
// =========================================================================

export const B115_CONSONANT_X_BRANCHES: BranchItem384[] = [
  {
    id: 'x-gz',
    sound: '/ɡˈz/',
    title: 'Nhánh 1 · Đọc là /ɡˈz/ (Hữu thanh)',
    condition: '[x] đứng TRƯỚC trọng âm VÀ nằm GIỮA 2 nguyên âm',
    formula: 'NA + [x] + ˈNA → /ɡˈz/',
    examples: [
      { word: 'exert', ipa: '/ɪɡˈzɜːt/', note: 'e + [x] + ˈe → /ɡˈz/' },
      { word: 'exerting', ipa: '/ɪɡˈzɜː.tɪŋ/', note: '[x] giữa [e] và [e]' },
      { word: 'example', ipa: '/ɪɡˈzɑːm.pəl/', note: '[x] giữa [e] và [a]' },
    ],
    tone: 'rose',
  },
  {
    id: 'x-ks-before',
    sound: '/kˈs/',
    title: 'Nhánh 2 · Đọc là /kˈs/ (Vô thanh)',
    condition: '[x] đứng TRƯỚC trọng âm VÀ KHÔNG nằm giữa 2 nguyên âm',
    formula: 'NA + [x] + PA + ˈNA → /kˈs/',
    examples: [
      { word: 'experience', ipa: '/ɪkˈspɪə.ri.əns/', note: 'sau [x] là phụ âm [p] → /ɪkˈs/' },
      { word: 'exterior', ipa: '/ɪkˈstɪə.ri.ə/', note: 'sau [x] là [t] → /ɪkˈs/' },
      { word: 'extinguish', ipa: '/ɪkˈstɪŋ.ɡwɪʃ/', note: 'sau [x] là [t] → /ɪkˈs/' },
    ],
    tone: 'amber',
  },
  {
    id: 'x-ks-after',
    sound: '/ks/',
    title: 'Nhánh 3 · Đọc là /ks/ (Sau trọng âm)',
    condition: '[x] đứng SAU âm nhấn trọng âm',
    formula: 'ˈNA + [x] → /ks/',
    examples: [
      { word: 'expo', ipa: '/ˈeks.pəʊ/', note: 'trọng âm ở [e] trước [x]' },
      { word: 'explicative', ipa: '/ˈeks.plɪ.kə.tɪv/', note: 'nhấn ở [e] đầu từ' },
      { word: 'taxi', ipa: '/ˈtæk.si/', note: '[x] đứng sau trọng âm [a]' },
    ],
    tone: 'emerald',
  },
];

export const B115_MINDMAP: MindmapNode384[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [ien]',
    detail: 'Từ chứa [ia, ien, io, iu] → trọng âm rơi ngay trước nó ở [pe].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [er]',
    rule: '[er] + [ia, ien, io, iu]',
    detail: 'Sau [e] là [r] và tiếp theo là [ien] → [e] đọc /ɪə/ → /ˈpɪə/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [x]',
    rule: '[x] đọc là /kˈs/',
    detail: '[x] trước trọng âm, không ở giữa 2 nguyên âm (sau là [p]) → [ex] đọc /ɪkˈs/ (thêm dấu huyền vào /ɪk/).',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [ie]',
    rule: '[ie] không đứng sau [s, g, c, t]',
    detail: 'Sau phụ âm [r] nên [ie] giữ 2 âm nhẹ /i.ə/ → [rience] đọc /ri.əns/.',
    tone: 'indigo',
  },
];

export const B115_PRACTICE_WORDS: PracticeWord384[] = [
  { word: 'alert', ipa: '/əˈlɜːt/', sound: '/ɜː/', stressHint: 'tiền tố [a] nhấn âm 2 · [er]+PA [t] → /ɜː/', table: 1 },
  { word: 'alerting', ipa: '/əˈlɜː.tɪŋ/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/', table: 1 },
  { word: 'allergic', ipa: '/əˈlɜː.dʒɪk/', sound: '/ɜː/', stressHint: 'đuôi [ic] nhấn trước nó · [er]+PA [g] → /ɜː/', table: 1 },
  { word: 'assert', ipa: '/əˈsɜːt/', sound: '/ɜː/', stressHint: 'tiền tố [a] nhấn âm 2 · [er]+PA [t] → /ɜː/', table: 1 },
  { word: 'asserting', ipa: '/əˈsɜː.tɪŋ/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/', table: 1 },
  { word: 'assertive', ipa: '/əˈsɜː.tɪv/', sound: '/ɜː/', stressHint: 'trước [ive] có 2 PA [rt] → nhấn ngay trước nó', table: 1 },
  { word: 'astern', ipa: '/əˈstɜːn/', sound: '/ɜː/', stressHint: 'tiền tố [a] nhấn âm 2 · [er]+PA [n] → /ɜː/', table: 1 },
  { word: 'averse', ipa: '/əˈvɜːs/', sound: '/ɜː/', stressHint: 'tiền tố [a] nhấn âm 2 · [er]+PA [s] → /ɜː/', table: 1 },
  { word: 'aversive', ipa: '/əˈvɜː.sɪv/', sound: '/ɜː/', stressHint: 'trước [ive] có 2 PA [rs] → nhấn [ver]', table: 1 },
  { word: 'avert', ipa: '/əˈvɜːt/', sound: '/ɜː/', stressHint: 'tiền tố [a] nhấn âm 2 · [er]+PA [t] → /ɜː/', table: 1 },
  { word: 'averting', ipa: '/əˈvɜː.tɪŋ/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/', table: 1 },
  { word: 'disperse', ipa: '/dɪˈspɜːs/', sound: '/ɜː/', stressHint: 'tiền tố [dis] nhấn âm 2 · [er]+PA [s] → /ɜː/', table: 1 },
  { word: 'dispersing', ipa: '/dɪˈspɜː.sɪŋ/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 1 },
  { word: 'dispersive', ipa: '/dɪˈspɜː.sɪv/', sound: '/ɜː/', stressHint: 'trước [ive] có 2 PA [rs] → nhấn [sper]', table: 1 },
  { word: 'diversity', ipa: '/daɪˈvɜː.sɪ.ti/', sound: '/ɜː/', stressHint: 'đuôi [ty] cách 1 âm → nhấn [ver], [er]+PA → /ɜː/', table: 1 },
  { word: 'eternity', ipa: '/ɪˈtɜː.nɪ.ti/', sound: '/ɜː/', stressHint: 'đuôi [ty] cách 1 âm → nhấn [ter], [er]+PA → /ɜː/', table: 1 },
  { word: 'exert', ipa: '/ɪɡˈzɜːt/', sound: '/ɜː/', stressHint: '[x] giữa 2 NA → /ɡˈz/, [er]+PA [t] → /ɜː/', table: 1, highlightNote: 'Cẩn thận [x] đọc /ɡˈz/ (Nhánh 1)' },
  { word: 'exerting', ipa: '/ɪɡˈzɜː.tɪŋ/', sound: '/ɜː/', stressHint: '[x] → /ɡˈz/, [er]+PA [t] → /ɜː/', table: 1 },
  { word: 'fertilise', ipa: '/ˈfɜː.tɪ.laɪz/', sound: '/ɜː/', stressHint: 'đuôi [ise] cách 1 âm → nhấn [fer] → /ɜː/', table: 1 },
  { word: 'Germany', ipa: '/ˈdʒɜː.mə.ni/', sound: '/ɜː/', stressHint: 'đuôi [y] 3 âm tiết nhấn âm 1 · [g]+e → /dʒ/', table: 1 },
  { word: 'germinate', ipa: '/ˈdʒɜː.mɪ.neɪt/', sound: '/ɜː/', stressHint: 'đuôi [ate] 3 âm tiết nhấn âm 1 · [er]+PA → /ɜː/', table: 1 },
  { word: 'inserting', ipa: '/ɪnˈsɜː.tɪŋ/', sound: '/ɜː/', stressHint: 'gốc insert nhấn âm 2 · [er]+PA [t] → /ɜː/', table: 1 },
  { word: 'interning', ipa: '/ɪnˈtɜː.nɪŋ/', sound: '/ɜː/', stressHint: 'gốc intern nhấn âm 2 · [er]+PA [n] → /ɜː/', table: 1 },
  { word: 'interpolate', ipa: '/ɪnˈtɜː.pəʊ.leɪt/', sound: '/ɜː/', stressHint: 'đuôi [ate] cách 1 âm → nhấn [ter] → /ɜː/', table: 1 },
];

// =========================================================================
// CHẶNG 3 · TRANG 388–390 · BÀI 116 (logo – Apollo)
// =========================================================================

export const B116_MINDMAP: MindmapNode384[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: 'Dấu hiệu [o] ở cuối',
    detail: 'Từ kết thúc bằng [o] → trọng âm rơi vào nguyên âm ngay trước [o] là [po].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [o]',
    rule: '[o] không ở quy luật đọc là /əʊ/',
    detail: 'Sau [o] có 2 phụ âm [ll] (không phải 1 PA+[o]) → [o] đọc là /ɒ/ → /ˈpɒ/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [lo]',
    rule: '[o] cuối từ đọc là /əʊ/',
    detail: '[o] ở cuối từ luôn đọc /əʊ/ không nhấn → thêm dấu huyền thành /ləʊ/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [a]',
    rule: '[a] không nhấn, đọc là /ə/',
    detail: 'Ghép 3 âm tiết: /ə/ (huyền) + /ˈpɒ/ + /ləʊ/ (huyền) → /əˈpɒ.ləʊ/.',
    tone: 'indigo',
  },
];

export const B116_PRACTICE_WORDS: PracticeWord384[] = [
  // Bảng ① (Trang 390 · 20 từ [o] nhấn /əʊ/ vs /ɒ/)
  { word: 'solo', ipa: '/ˈsəʊ.ləʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [l]+[o] → /əʊ/', table: 1 },
  { word: 'dodo', ipa: '/ˈdəʊ.dəʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [d]+[o] → /əʊ/', table: 1 },
  { word: 'bronco', ipa: '/ˈbrɒŋ.kəʊ/', sound: '/ɒ/', stressHint: '[o]+2 PA [nc] → /ɒ/, [n]+c(/k/) → /ŋ/', table: 1 },
  { word: 'Congo', ipa: '/ˈkɒŋ.ɡəʊ/', sound: '/ɒ/', stressHint: '[o]+2 PA [ng] → /ɒ/, [n]+g(/ɡ/) → /ŋ/', table: 1 },
  { word: 'soso', ipa: '/ˈsəʊ.səʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [s]+[o] → /əʊ/', table: 1 },
  { word: 'hobo', ipa: '/ˈhəʊ.bəʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [b]+[o] → /əʊ/', table: 1 },
  { word: 'grotto', ipa: '/ˈɡrɒ.təʊ/', sound: '/ɒ/', stressHint: '[o]+2 PA [tt] → /ɒ/', table: 1 },
  { word: 'logo', ipa: '/ˈləʊ.ɡəʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [g]+[o] → /əʊ/', table: 1 },
  { word: 'motto', ipa: '/ˈmɒ.təʊ/', sound: '/ɒ/', stressHint: '[o]+2 PA [tt] → /ɒ/', table: 1 },
  { word: 'lotto', ipa: '/ˈlɒ.təʊ/', sound: '/ɒ/', stressHint: '[o]+2 PA [tt] → /ɒ/', table: 1 },
  { word: 'mono', ipa: '/ˈməʊ.nəʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [n]+[o] → /əʊ/', table: 1 },
  { word: 'loco', ipa: '/ˈləʊ.kəʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [c]+[o] → /əʊ/', table: 1 },
  { word: 'Oslo', ipa: '/ˈɒz.ləʊ/', sound: '/ɒ/', stressHint: '[o]+2 PA [sl] → /ɒ/', table: 1 },
  { word: 'photo', ipa: '/ˈfəʊ.təʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [t]+[o] → /əʊ/, [ph] → /f/', table: 1 },
  { word: 'polo', ipa: '/ˈpəʊ.ləʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [l]+[o] → /əʊ/', table: 1 },
  { word: 'yoyo', ipa: '/ˈjəʊ.jəʊ/', sound: '/əʊ/', stressHint: '[o]+1 PA [y]+[o] → /əʊ/', table: 1 },
  { word: 'poncho', ipa: '/ˈpɒn.tʃəʊ/', sound: '/ɒ/', stressHint: '[o]+3 chữ PA [nch] → /ɒ/', table: 1 },
  { word: 'pronto', ipa: '/ˈprɒn.təʊ/', sound: '/ɒ/', stressHint: '[o]+2 PA [nt] → /ɒ/', table: 1 },
  { word: 'risotto', ipa: '/rɪˈsɒ.təʊ/', sound: '/ɒ/', stressHint: 'nhấn ngay trước [o] · [o]+2 PA [tt] → /ɒ/', table: 1 },
  { word: 'Apollo', ipa: '/əˈpɒ.ləʊ/', sound: '/ɒ/', stressHint: 'nhấn ngay trước [o] · [o]+2 PA [ll] → /ɒ/', table: 1 },

  // Bảng ② (Trang 390 · 20 từ đuôi [o] mở rộng đa nguyên âm)
  { word: 'Toronto', ipa: '/təˈrɒn.təʊ/', sound: '/ɒ/', stressHint: 'nhấn [ron] · [o]+2 PA [nt] → /ɒ/', table: 2 },
  { word: 'kimono', ipa: '/kɪˈməʊ.nəʊ/', sound: '/əʊ/', stressHint: 'nhấn [mo] · [o]+1 PA [n]+[o] → /əʊ/', table: 2 },
  { word: 'lesotho', ipa: '/ləˈsəʊ.təʊ/', sound: '/əʊ/', stressHint: 'nhấn [so] · [o]+1 cụm PA [th]+[o] → /əʊ/', table: 2 },
  { word: 'Morocco', ipa: '/məˈrɒ.kəʊ/', sound: '/ɒ/', stressHint: 'nhấn [ro] · [o]+2 PA [cc] → /ɒ/', table: 2 },
  { word: 'psycho', ipa: '/ˈsaɪ.kəʊ/', sound: 'Khác', stressHint: 'nhấn [sy] → /aɪ/, [p] đầu câm, [ch] → /k/', table: 2 },
  { word: 'salvo', ipa: '/ˈsæl.vəʊ/', sound: 'Khác', stressHint: 'nhấn [sal] · [a]+2 PA [lv] → /æ/', table: 2 },
  { word: 'zero', ipa: '/ˈzɪə.rəʊ/', sound: 'Khác', stressHint: 'nhấn [ze] · [er]+[o] → /ɪə/', table: 2, highlightNote: 'Cụm [er] trước [o] đọc /ɪə/' },
  { word: 'rococo', ipa: '/rəʊˈkəʊ.kəʊ/', sound: '/əʊ/', stressHint: 'nhấn [co] thứ 2 · [o]+1 PA [c]+[o] → /əʊ/', table: 2 },
  { word: 'tomato', ipa: '/təˈmeɪ.təʊ/', sound: 'Khác', stressHint: 'nhấn [ma] · [a]+1 PA [t]+[o] → /eɪ/ (theo sách/US)', table: 2 },
  { word: 'tobacco', ipa: '/təˈbæ.kəʊ/', sound: 'Khác', stressHint: 'nhấn [ba] · [a]+2 PA [cc] → /æ/', table: 2 },
  { word: 'tempo', ipa: '/ˈtem.pəʊ/', sound: 'Khác', stressHint: 'nhấn [tem] · [e]+2 PA [mp] → /e/', table: 2 },
  { word: 'tango', ipa: '/ˈtæŋ.ɡəʊ/', sound: 'Khác', stressHint: 'nhấn [tan] · [a]+2 PA [ng] → /æ/, [n]→/ŋ/', table: 2 },
  { word: 'stucco', ipa: '/ˈstʌ.kəʊ/', sound: 'Khác', stressHint: 'nhấn [stuc] · [u]+2 PA [cc] → /ʌ/', table: 2 },
  { word: 'retro', ipa: '/ˈre.trəʊ/', sound: 'Khác', stressHint: 'nhấn [re] · [e]+2 PA [tr] → /e/', table: 2 },
  { word: 'pluto', ipa: '/ˈpluː.təʊ/', sound: 'Khác', stressHint: 'nhấn [plu] · [u] sau [l]+1 PA+[o] → /uː/', table: 2 },
  { word: 'Picasso', ipa: '/pɪˈkæ.səʊ/', sound: 'Khác', stressHint: 'nhấn [ca] · [a]+2 PA [ss] → /æ/', table: 2 },
  { word: 'info', ipa: '/ˈɪn.fəʊ/', sound: 'Khác', stressHint: 'nhấn [in] · [i]+2 PA [nf] → /ɪ/', table: 2 },
  { word: 'auto', ipa: '/ˈɔː.təʊ/', sound: 'Khác', stressHint: 'nhấn [au] · [au] → /ɔː/', table: 2 },
  { word: 'expo', ipa: '/ˈeks.pəʊ/', sound: 'Khác', stressHint: 'nhấn [ex] · [e]→/e/, [x] sau trọng âm → /ks/', table: 2 },
  { word: 'presto', ipa: '/ˈpres.təʊ/', sound: 'Khác', stressHint: 'nhấn [pres] · [e]+2 PA [st] → /e/', table: 2 },
];

// =========================================================================
// CHẶNG 4 · TRANG 391–393 · BÀI 117 (establish – demolish)
// =========================================================================

export const B117_MINDMAP: MindmapNode384[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [ish]',
    detail: 'Từ có [ish] ở cuối → trọng âm rơi vào nguyên âm ngay trước [ish] là [sta].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [a]',
    rule: '[a] không đọc theo quy luật /eɪ/',
    detail: 'Sau [a] có 2 phụ âm [bl] → [a] đọc là /æ/ → /ˈstæ/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [sh]',
    rule: '[sh] đọc là /ʃ/',
    detail: 'Đuôi [ish] không nhấn luôn đọc là /ɪʃ/ (thêm dấu huyền) → [blish] /blɪʃ/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [e]',
    rule: '[e] không nhấn, đọc là /ɪ/',
    detail: 'Ghép 3 âm tiết: /ɪ/ (huyền) + /ˈstæ/ + /blɪʃ/ (huyền) → /ɪˈstæ.blɪʃ/.',
    tone: 'indigo',
  },
];

export const B117_EXCEPTIONS: ExceptionWord384[] = [
  { word: 'feverish', ipa: '/ˈfiː.və.rɪʃ/', note: 'Gốc fever + [ish] → giữ trọng âm ở âm 1 /ˈfiː/' },
  { word: 'gibberish', ipa: '/ˈɡɪ.bə.rɪʃ/', note: 'Có [er] chen giữa → nhấn âm 1 /ˈɡɪ/' },
  { word: 'liquorish', ipa: '/ˈlɪ.kə.rɪʃ/', note: 'Có [or] chen giữa → nhấn âm 1 /ˈlɪ/' },
  { word: 'liverish', ipa: '/ˈlɪ.və.rɪʃ/', note: 'Gốc liver + [ish] → giữ trọng âm ở âm 1 /ˈlɪ/' },
];

export const B117_PRACTICE_WORDS: PracticeWord384[] = [
  // Bảng ① (Trang 393)
  { word: 'abolish', ipa: '/əˈbɒ.lɪʃ/', sound: '/ɒ/', stressHint: 'nhấn [bo] ngay trước [ish] → /ɒ/', table: 1 },
  { word: 'blockish', ipa: '/ˈblɒ.kɪʃ/', sound: '/ɒ/', stressHint: 'nhấn [blo] → /ɒ/', table: 1 },
  { word: 'demolish', ipa: '/dɪˈmɒ.lɪʃ/', sound: '/ɒ/', stressHint: 'nhấn [mo] ngay trước [ish] → /ɒ/', table: 1 },
  { word: 'folkish', ipa: '/ˈfəʊ.kɪʃ/', sound: 'Khác', stressHint: 'gốc folk ([olk]→/əʊk/, [l] câm) + [ish]', table: 1, highlightNote: '[olk] đọc /əʊk/ ([l] câm)' },
  { word: 'astonish', ipa: '/əˈstɒ.nɪʃ/', sound: '/ɒ/', stressHint: 'nhấn [sto] ngay trước [ish] → /ɒ/', table: 1 },
  { word: 'trollish', ipa: '/ˈtrəʊ.lɪʃ/', sound: 'Khác', stressHint: 'gốc troll ([oll]→/əʊl/) + [ish]', table: 1, highlightNote: '[oll] đọc /əʊl/' },
  { word: 'scottish', ipa: '/ˈskɒ.tɪʃ/', sound: '/ɒ/', stressHint: 'nhấn [sco] → /ɒ/', table: 1 },
  { word: 'mobbish', ipa: '/ˈmɒ.bɪʃ/', sound: '/ɒ/', stressHint: 'nhấn [mo] → /ɒ/', table: 1 },
  { word: 'British', ipa: '/ˈbrɪ.tɪʃ/', sound: '/ɪ/', stressHint: 'nhấn [bri] → /ɪ/', table: 1 },
  { word: 'diminish', ipa: '/dɪˈmɪ.nɪʃ/', sound: '/ɪ/', stressHint: 'nhấn [mi] ngay trước [ish] → /ɪ/', table: 1 },
  { word: 'distinguish', ipa: '/dɪsˈtɪŋ.ɡwɪʃ/', sound: '/ɪ/', stressHint: 'nhấn [tin] · [n]+g(/ɡ/) → /ŋ/, [gu]→/ɡw/', table: 1 },
  { word: 'extinguish', ipa: '/ɪkˈstɪŋ.ɡwɪʃ/', sound: '/ɪ/', stressHint: 'nhấn [tin] · [ex]→/ɪkˈs/, [gu]→/ɡw/', table: 1 },
  { word: 'finish', ipa: '/ˈfɪ.nɪʃ/', sound: '/ɪ/', stressHint: 'nhấn [fi] → /ɪ/', table: 1 },
  { word: 'finnish', ipa: '/ˈfɪ.nɪʃ/', sound: '/ɪ/', stressHint: 'nhấn [fi] → /ɪ/', table: 1 },
  { word: 'highish', ipa: '/ˈhaɪ.ɪʃ/', sound: 'Khác', stressHint: 'gốc high ([igh]→/aɪ/, [gh] câm) + [ish]', table: 1, highlightNote: '[igh] đọc /aɪ/' },
  { word: 'impish', ipa: '/ˈɪm.pɪʃ/', sound: '/ɪ/', stressHint: 'nhấn [im] → /ɪ/', table: 1 },
  { word: 'relinquish', ipa: '/rɪˈlɪŋ.kwɪʃ/', sound: '/ɪ/', stressHint: 'nhấn [lin] · [n]+qu(/kw/) → /ŋ/', table: 1 },
  { word: 'blemish', ipa: '/ˈble.mɪʃ/', sound: '/e/', stressHint: 'nhấn [ble] → /e/', table: 1 },
  { word: 'embellish', ipa: '/ɪmˈbe.lɪʃ/', sound: '/e/', stressHint: 'nhấn [be] ngay trước [ish] → /e/', table: 1 },
  { word: 'flemish', ipa: '/ˈfle.mɪʃ/', sound: '/e/', stressHint: 'nhấn [fle] → /e/', table: 1 },

  // Bảng ② (Trang 393)
  { word: 'reddish', ipa: '/ˈre.dɪʃ/', sound: '/e/', stressHint: 'nhấn [re] → /e/', table: 2 },
  { word: 'replenish', ipa: '/rɪˈple.nɪʃ/', sound: '/e/', stressHint: 'nhấn [ple] ngay trước [ish] → /e/', table: 2 },
  { word: 'selfish', ipa: '/ˈsel.fɪʃ/', sound: '/e/', stressHint: 'nhấn [sel] → /e/', table: 2 },
  { word: 'relish', ipa: '/ˈre.lɪʃ/', sound: '/e/', stressHint: 'nhấn [re] → /e/', table: 2 },
  { word: 'anguish', ipa: '/ˈæŋ.ɡwɪʃ/', sound: '/æ/', stressHint: 'nhấn [an] → /æ/, [n]+g → /ŋ/, [gu]→/ɡw/', table: 2 },
  { word: 'darkish', ipa: '/ˈdɑː.kɪʃ/', sound: 'Khác', stressHint: '[ar]+PA [k] → /ɑː/', table: 2 },
  { word: 'coquettish', ipa: '/kɒˈke.tɪʃ/', sound: '/e/', stressHint: 'nhấn [que] ngay trước [ish] → /ke/', table: 2 },
  { word: 'dampish', ipa: '/ˈdæm.pɪʃ/', sound: '/æ/', stressHint: 'nhấn [dam] → /æ/', table: 2 },
  { word: 'vanish', ipa: '/ˈvæ.nɪʃ/', sound: '/æ/', stressHint: 'nhấn [va] → /æ/', table: 2 },
  { word: 'fairish', ipa: '/ˈfeə.rɪʃ/', sound: 'Khác', stressHint: 'cụm [air] → /eə/', table: 2 },
  { word: 'brutish', ipa: '/ˈbruː.tɪʃ/', sound: 'Khác', stressHint: 'gốc brute ([u] sau [r] → /uː/) + [ish]', table: 2 },
  { word: 'Polish', ipa: '/ˈpɒ.lɪʃ/', sound: '/ɒ/', stressHint: 'nhấn [po] → /ɒ/ (đánh bóng)', table: 2 },
  { word: 'establish', ipa: '/ɪsˈtæ.blɪʃ/', sound: '/æ/', stressHint: 'nhấn [sta] ngay trước [ish] → /æ/', table: 2 },
  { word: 'garnish', ipa: '/ˈɡɑː.nɪʃ/', sound: 'Khác', stressHint: '[ar]+PA [n] → /ɑː/', table: 2 },
  { word: 'famish', ipa: '/ˈfæ.mɪʃ/', sound: '/æ/', stressHint: 'nhấn [fa] → /æ/', table: 2 },
  { word: 'English', ipa: '/ˈɪŋ.ɡlɪʃ/', sound: '/ɪ/', stressHint: '[e] đặc biệt đọc /ɪ/, [n]+g → /ŋ/', table: 2, highlightNote: 'Ngoại lệ quen thuộc: [En] đọc /ɪŋ/' },
  { word: 'purplish', ipa: '/ˈpɜː.plɪʃ/', sound: 'Khác', stressHint: '[ur]+PA [p] → /ɜː/', table: 2 },
  { word: 'publish', ipa: '/ˈpʌ.blɪʃ/', sound: 'Khác', stressHint: '[u]+2 PA [bl] → /ʌ/', table: 2 },
  { word: 'accomplish', ipa: '/əˈkɒm.plɪʃ/', sound: '/ɒ/', stressHint: 'nhấn [com] ngay trước [ish] → /ɒ/', table: 2 },
  { word: 'Spanish', ipa: '/ˈspæ.nɪʃ/', sound: '/æ/', stressHint: 'nhấn [spa] → /æ/', table: 2 },
];

// =========================================================================
// CHẶNG 5 · TRANG 394–396 · BÀI 118 (beverage – percentage)
// =========================================================================

export const B118_MINDMAP: MindmapNode384[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [age]',
    detail: 'Trước [age] có 2 phụ âm [nt] → trọng âm rơi ngay trước [age] là [cen].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [e]',
    rule: '[e] không ở quy luật đọc là /iː/',
    detail: '[e] + 2 PA [nt] không rơi vào TH(1) hay TH(2) → [e] đọc /e/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [c]',
    rule: '[c] đi với [e], [c] đọc là /s/',
    detail: '[c] đứng trước [e] → đọc /s/, ghép thành [cen] /ˈsen/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [age]',
    rule: '[age] đọc là /ɪdʒ/',
    detail: 'Đuôi [age] không nhấn đọc /ɪdʒ/ (thêm dấu huyền) → /pəˈsen.tɪdʒ/.',
    tone: 'indigo',
  },
];

export const B118_PRACTICE_WORDS: PracticeWord384[] = [
  // Bảng ① (Trang 396 · 16 từ độc nhất, khử 4 ô lặp hàng 5 trong sách in)
  { word: 'acknowledge', ipa: '/əkˈnɒ.lɪdʒ/', sound: 'Ngay trước', stressHint: 'trước [edge] có cụm gốc knowl- → nhấn [kno] /ɒ/', table: 1, highlightNote: 'Đuôi [edge] cũng đọc /ɪdʒ/' },
  { word: 'advantage', ipa: '/ədˈvæn.tɪdʒ/', sound: 'Ngay trước', stressHint: 'trước [age] có 2 PA [nt] → nhấn [van]', table: 1 },
  { word: 'anchorage', ipa: '/ˈæŋ.kə.rɪdʒ/', sound: 'Cách 1 âm', stressHint: 'trước [age] có 1 PA [r] → cách 1 âm tại [an]', table: 1 },
  { word: 'appendage', ipa: '/əˈpen.dɪdʒ/', sound: 'Ngay trước', stressHint: 'trước [age] có 2 PA [nd] → nhấn [pen]', table: 1 },
  { word: 'arbitrage', ipa: '/ˈɑː.bɪ.trɪdʒ/', sound: 'Cách 1 âm', stressHint: 'nhấn [ar] → /ɑː/, [age] → /ɪdʒ/', table: 1 },
  { word: 'assemblage', ipa: '/əˈsem.blɪdʒ/', sound: 'Ngay trước', stressHint: 'trước [age] có 2 PA [mbl] → nhấn [sem]', table: 1 },
  { word: 'average', ipa: '/ˈæ.və.rɪdʒ/', sound: 'Cách 1 âm', stressHint: 'trước [age] có 1 PA [r] → cách 1 âm tại [a]', table: 1 },
  { word: 'badinage', ipa: '/ˈbæ.dɪ.nɑːʒ/', sound: 'Gốc Pháp /ɑːʒ/', stressHint: '1 PA [n] → cách 1 âm [ba] · gốc Pháp [age] → /ɑːʒ/', table: 1, highlightNote: 'Gốc Pháp: [age] đọc /ɑːʒ/' },
  { word: 'baronage', ipa: '/ˈbæ.rə.nɪdʒ/', sound: 'Cách 1 âm', stressHint: 'trước [age] có 1 PA [n] → cách 1 âm tại [ba]', table: 1 },
  { word: 'beverage', ipa: '/ˈbe.və.rɪdʒ/', sound: 'Cách 1 âm', stressHint: 'trước [age] có 1 PA [r] → cách 1 âm tại [be]', table: 1 },
  { word: 'brokerage', ipa: '/ˈbrəʊ.kə.rɪdʒ/', sound: 'Cách 1 âm', stressHint: 'trước [age] có 1 PA [r] → cách 1 âm tại [bro]', table: 1 },
  { word: 'camouflage', ipa: '/ˈkæ.mʊ.flɑːʒ/', sound: 'Gốc Pháp /ɑːʒ/', stressHint: 'gốc Pháp → nhấn âm 1 [ca], [age] → /ɑːʒ/', table: 1, highlightNote: 'Gốc Pháp: [age] đọc /ɑːʒ/' },
  { word: 'cartilage', ipa: '/ˈkɑː.tɪ.lɪdʒ/', sound: 'Cách 1 âm', stressHint: 'trước [age] có 1 PA [l] → cách 1 âm tại [car] → /ɑː/', table: 1 },
  { word: 'harborage', ipa: '/ˈhɑː.bə.rɪdʒ/', sound: 'Cách 1 âm', stressHint: 'trước [age] có 1 PA [r] → cách 1 âm tại [har] → /ɑː/', table: 1 },
  { word: 'hermitage', ipa: '/ˈhɜː.mɪ.tɪdʒ/', sound: 'Cách 1 âm', stressHint: '1 PA [t] → cách 1 âm tại [her] ([er]+PA → /ɜː/)', table: 1 },
  { word: 'heritage', ipa: '/ˈhe.rɪ.tɪdʒ/', sound: 'Cách 1 âm', stressHint: '1 PA [t] → cách 1 âm tại [he] ([e] → /e/)', table: 1 },

  // Bảng ② (Trang 396 · 8 từ)
  { word: 'parsonage', ipa: '/ˈpɑː.sə.nɪdʒ/', sound: 'Cách 1 âm', stressHint: '1 PA [n] → cách 1 âm tại [par] ([ar]+PA → /ɑː/)', table: 2 },
  { word: 'percentage', ipa: '/pəˈsen.tɪdʒ/', sound: 'Ngay trước', stressHint: 'trước [age] có 2 PA [nt] → nhấn [cen]', table: 2 },
  { word: 'personage', ipa: '/ˈpɜː.sə.nɪdʒ/', sound: 'Cách 1 âm', stressHint: '1 PA [n] → cách 1 âm tại [per] ([er]+PA → /ɜː/)', table: 2 },
  { word: 'pilgrimage', ipa: '/ˈpɪl.ɡrɪ.mɪdʒ/', sound: 'Cách 1 âm', stressHint: '1 PA [m] → cách 1 âm tại [pil]', table: 2 },
  { word: 'privilege', ipa: '/ˈprɪ.vɪ.lɪdʒ/', sound: 'Cách 1 âm', stressHint: '1 PA [l] trước [ege] → cách 1 âm tại [pri]', table: 2 },
  { word: 'pupillage', ipa: '/ˈpjuː.pɪ.lɪdʒ/', sound: 'Cách 1 âm', stressHint: 'gốc pupil + [age] → nhấn âm 1 [pu] /pjuː/', table: 2 },
  { word: 'sabotage', ipa: '/ˈsæ.bə.tɑːʒ/', sound: 'Gốc Pháp /ɑːʒ/', stressHint: '1 PA [t] → cách 1 âm [sa] · gốc Pháp [age] → /ɑːʒ/', table: 2, highlightNote: 'Gốc Pháp: [age] đọc /ɑːʒ/' },
  { word: 'sacrilege', ipa: '/ˈsæ.krɪ.lɪdʒ/', sound: 'Cách 1 âm', stressHint: '1 PA [l] trước [ege] → cách 1 âm tại [sa]', table: 2 },
];

// =========================================================================
// CHẶNG 6 · TRANG 397–399 · BÀI 119 (commercial – material)
// =========================================================================

export const B119_IA_BRANCHES: BranchItem384[] = [
  {
    id: 'ia-schwa',
    sound: '/ə/',
    title: 'Nhánh 1 · Đọc gộp thành /ə/',
    condition: 'Đứng sau bộ tứ phụ âm [s, g, c, t] + [ia, ie, io]',
    formula: '[s, g, c, t] + [ia, ie, io] → /ʃə, ʒə, dʒə/',
    examples: [
      { word: 'commercial', ipa: '/kəˈmɜː.ʃəl/', note: '[cial] đọc /ʃəl/' },
      { word: 'inertia', ipa: '/ɪˈnɜː.ʃə/', note: '[tia] đọc /ʃə/' },
      { word: 'persian', ipa: '/ˈpɜː.ʃən/', note: '[sian] đọc /ʃən/' },
    ],
    tone: 'rose',
  },
  {
    id: 'ia-ie-two',
    sound: '/i.ə/',
    title: 'Nhánh 2 · Đọc tách 2 âm /i.ə/',
    condition: 'Đứng sau các phụ âm KHÁC (r, b, n, l...) + [ia, ie, io]',
    formula: 'Phụ âm khác + [ia, ie, io] → /i.ə/',
    examples: [
      { word: 'material', ipa: '/məˈtɪə.ri.əl/', note: '[rial] đọc /ri.əl/' },
      { word: 'adverbial', ipa: '/ədˈvɜː.bi.əl/', note: '[bial] đọc /bi.əl/' },
      { word: 'hernia', ipa: '/ˈhɜː.ni.ə/', note: '[nia] đọc /ni.ə/' },
    ],
    tone: 'amber',
  },
  {
    id: 'iu-always',
    sound: '/i.ə/',
    title: 'Nhánh 3 · Cụm [iu] luôn tách /i.ə/',
    condition: '[iu] không phụ thuộc phụ âm đứng trước',
    formula: '[iu] → luôn đọc /i.ə/',
    examples: [
      { word: 'medium', ipa: '/ˈmiː.di.əm/', note: '[dium] đọc /di.əm/' },
      { word: 'stadium', ipa: '/ˈsteɪ.di.əm/', note: '[dium] đọc /di.əm/' },
      { word: 'calcium', ipa: '/ˈkæl.si.əm/', note: '[sium] vẫn đọc /si.əm/' },
    ],
    tone: 'emerald',
  },
];

export const B119_MINDMAP: MindmapNode384[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: 'Dấu hiệu [ia]',
    detail: 'Từ chứa [ia] → trọng âm rơi ngay trước nó ở [mer].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [er]',
    rule: '[er] + phụ âm (trừ R)',
    detail: 'Sau [er] là phụ âm [c] → cả cụm [er] đọc /ɜː/ → [mer] đọc /ˈmɜː/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [cia]',
    rule: '[c] ở quy luật đọc là /ʃ/',
    detail: '[c] + [ia] không nhấn → [c] biến đổi thành /ʃ/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [ia]',
    rule: '[ia] đứng sau [s, g, c, t]',
    detail: 'Vì [ia] đứng sau [c] nên [ia] đọc /ə/ → [cial] đọc /ʃəl/ → /kəˈmɜː.ʃəl/.',
    tone: 'indigo',
  },
];

export const B119_PRACTICE_WORDS: PracticeWord384[] = [
  // Bảng ① (Trang 399 · 20 từ)
  { word: 'adverbial', ipa: '/ədˈvɜː.bi.əl/', sound: '/ɜː/', stressHint: '[er]+PA [b] → /ɜː/, [bial] → /bi.əl/', table: 1 },
  { word: 'commercial', ipa: '/kəˈmɜː.ʃəl/', sound: '/ɜː/', stressHint: '[er]+PA [c] → /ɜː/, [cial] → /ʃəl/', table: 1 },
  { word: 'hernia', ipa: '/ˈhɜː.ni.ə/', sound: '/ɜː/', stressHint: '[er]+PA [n] → /ɜː/, [nia] → /ni.ə/', table: 1 },
  { word: 'inertia', ipa: '/ɪˈnɜː.ʃə/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/, [tia] → /ʃə/', table: 1 },
  { word: 'material', ipa: '/məˈtɪə.ri.əl/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/, [rial] → /ri.əl/', table: 1 },
  { word: 'persian', ipa: '/ˈpɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/, [sian] → /ʃən/', table: 1 },
  { word: 'persia', ipa: '/ˈpɜː.ʃə/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/, [sia] → /ʃə/', table: 1 },
  { word: 'tertiary', ipa: '/ˈtɜː.ʃə.ri/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/, [tia] → /ʃə/', table: 1 },
  { word: 'proverbial', ipa: '/prəˈvɜː.bi.əl/', sound: '/ɜː/', stressHint: '[er]+PA [b] → /ɜː/, [bial] → /bi.əl/', table: 1 },
  { word: 'algerian', ipa: '/ælˈdʒɪə.rɪ.ən/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/, [g]+e → /dʒ/', table: 1 },
  { word: 'bacteria', ipa: '/bækˈtɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 1 },
  { word: 'bacterial', ipa: '/bækˈtɪə.rɪ.əl/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 1 },
  { word: 'algeria', ipa: '/ælˈdʒɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/, [g]+e → /dʒ/', table: 1 },
  { word: 'imperial', ipa: '/ɪmˈpɪə.rɪ.əl/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 1 },
  { word: 'criteria', ipa: '/kraɪˈtɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 1 },
  { word: 'hysteria', ipa: '/hɪsˈtɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 1 },
  { word: 'Nigeria', ipa: '/naɪˈdʒɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/, [g]+e → /dʒ/', table: 1 },
  { word: 'serial', ipa: '/ˈsɪə.rɪ.əl/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 1 },
  { word: 'siberia', ipa: '/saɪˈbɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 1 },
  { word: 'liberia', ipa: '/laɪˈbɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 1 },

  // Bảng ② (Trang 399 · 12 từ dài có trọng âm phụ)
  { word: 'controversial', ipa: '/ˌkɒn.trəˈvɜː.ʃəl/', sound: '/ɜː/', stressHint: 'nhấn chính [ver] ([er]+PA [s] → /ɜː/), nhấn phụ [con]', table: 2 },
  { word: 'materialism', ipa: '/məˈtɪə.rɪ.ə.lɪ.zm/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/, đuôi [ism] → /ɪ.zm/', table: 2 },
  { word: 'imperialism', ipa: '/ɪmˈpɪə.rɪ.ə.lɪ.zm/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 2 },
  { word: 'ministerial', ipa: '/ˌmɪ.nɪˈstɪə.rɪ.əl/', sound: '/ɪə/', stressHint: 'nhấn chính [stɪə] trước [ia], nhấn phụ [mi]', table: 2 },
  { word: 'magisterial', ipa: '/ˌmæ.dʒɪˈstɪə.rɪ.əl/', sound: '/ɪə/', stressHint: 'nhấn chính [stɪə] trước [ia], nhấn phụ [ma]', table: 2 },
  { word: 'managerial', ipa: '/ˌmæ.nəˈdʒɪə.rɪ.əl/', sound: '/ɪə/', stressHint: 'nhấn chính [gɪə] trước [ia], nhấn phụ [ma]', table: 2 },
  { word: 'imperialist', ipa: '/ɪmˈpɪə.rɪ.ə.lɪst/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 2 },
  { word: 'materialist', ipa: '/məˈtɪə.rɪ.ə.lɪst/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 2 },
  { word: 'materiality', ipa: '/məˌtɪə.rɪˈæ.lɪ.ti/', sound: '/ɪə/', stressHint: 'đuôi [ty] kéo nhấn chính về [a], nhấn phụ ở [tɪə]!', table: 2, highlightNote: 'Trọng âm phụ (,) giữ [er]+[ia] → /ɪə/' },
  { word: 'immaterial', ipa: '/ˌɪ.məˈtɪə.rɪ.əl/', sound: '/ɪə/', stressHint: 'nhấn chính [tɪə] trước [ia], nhấn phụ [im]', table: 2 },
  { word: 'cafeteria', ipa: '/ˌkæ.fɪˈtɪə.rɪ.ə/', sound: '/ɪə/', stressHint: 'nhấn chính [tɪə] trước [ia], nhấn phụ [ca]', table: 2 },
  { word: 'siberian', ipa: '/saɪˈbɪə.rɪ.ən/', sound: '/ɪə/', stressHint: '[er]+[ia] → /ɪə/', table: 2 },
];

// =========================================================================
// CHẶNG 7 · TRANG 400–402 · BÀI 120 (detecting – deserve)
// =========================================================================

export const B120_MINDMAP: MindmapNode384[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: '[de] – Trọng âm ở âm (2)',
    detail: 'Từ 2 âm tiết bắt đầu bằng [de] → trọng âm rơi vào âm tiết thứ hai là [serve].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [er]',
    rule: '[er] + phụ âm (trừ R)',
    detail: 'Sau [er] là phụ âm [v] → [er] đọc thành /ɜː/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [s]',
    rule: '[s] ở giữa 2 nguyên âm',
    detail: '[s] nằm giữa [e] và [e] → biến đổi thành /z/ → [serve] đọc /ˈzɜːv/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [de]',
    rule: '[e] không nhấn, [e] đọc là /ɪ/',
    detail: 'Thêm dấu huyền vào /dɪ/ → ghép hoàn chỉnh /dɪˈzɜːv/.',
    tone: 'indigo',
  },
];

export const B120_EXCEPTIONS: ExceptionWord384[] = [
  { word: 'debit', ipa: '/ˈde.bɪt/', note: 'Danh/Động từ kế toán — nhấn âm 1 /ˈde/' },
  { word: 'desert', ipa: '/ˈde.zət/', note: 'Danh từ "sa mạc" nhấn âm 1 (khác động từ desert /dɪˈzɜːt/)' },
  { word: 'debut', ipa: '/ˈdeɪ.bjuːt/', note: 'Gốc tiếng Pháp — nhấn âm 1 /ˈdeɪ/' },
  { word: 'decent', ipa: '/ˈdiː.sənt/', note: 'Tính từ quen thuộc — nhấn âm 1 /ˈdiː/' },
];

export const B120_PRACTICE_WORDS: PracticeWord384[] = [
  // Bảng ① (Trang 402 · 20 từ 2 âm tiết có tiền tố [de])
  { word: 'depend', ipa: '/dɪˈpend/', sound: '/e/', stressHint: '[e]+2 PA [nd] → /e/', table: 1 },
  { word: 'defence', ipa: '/dɪˈfens/', sound: '/e/', stressHint: '[e]+2 PA [nc] → /e/', table: 1 },
  { word: 'defend', ipa: '/dɪˈfend/', sound: '/e/', stressHint: '[e]+2 PA [nd] → /e/', table: 1 },
  { word: 'defect', ipa: '/dɪˈfekt/', sound: '/e/', stressHint: '[e]+2 PA [ct] → /e/', table: 1 },
  { word: 'dement', ipa: '/dɪˈment/', sound: '/e/', stressHint: '[e]+2 PA [nt] → /e/', table: 1 },
  { word: 'deflect', ipa: '/dɪˈflekt/', sound: '/e/', stressHint: '[e]+2 PA [ct] → /e/', table: 1 },
  { word: 'deject', ipa: '/dɪˈdʒekt/', sound: '/e/', stressHint: '[e]+2 PA [ct] → /e/', table: 1 },
  { word: 'defer', ipa: '/dɪˈfɜː/', sound: '/ɜː/', stressHint: '[er] ở cuối từ nhấn → /ɜː/', table: 1 },
  { word: 'deplete', ipa: '/dɪˈpliːt/', sound: '/iː/', stressHint: '[e]+1 PA [t]+[e] → /iː/', table: 1 },
  { word: 'descend', ipa: '/dɪˈsend/', sound: '/e/', stressHint: '[e]+2 PA [nd] → /e/, [sc]+e → /s/', table: 1 },
  { word: 'depress', ipa: '/dɪˈpres/', sound: '/e/', stressHint: '[e]+2 PA [ss] → /e/', table: 1 },
  { word: 'deter', ipa: '/dɪˈtɜː/', sound: '/ɜː/', stressHint: '[er] ở cuối từ nhấn → /ɜː/', table: 1 },
  { word: 'descent', ipa: '/dɪˈsent/', sound: '/e/', stressHint: '[e]+2 PA [nt] → /e/', table: 1 },
  { word: 'deserve', ipa: '/dɪˈzɜːv/', sound: '/ɜː/', stressHint: '[er]+PA [v] → /ɜː/, [s] giữa 2 NA → /z/', table: 1 },
  { word: 'dessert', ipa: '/dɪˈzɜːt/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/ (món tráng miệng)', table: 1, highlightNote: 'Phân biệt desert /ˈde.zət/ (sa mạc) vs dessert /dɪˈzɜːt/' },
  { word: 'detect', ipa: '/dɪˈtekt/', sound: '/e/', stressHint: '[e]+2 PA [ct] → /e/', table: 1 },
  { word: 'detest', ipa: '/dɪˈtest/', sound: '/e/', stressHint: '[e]+2 PA [st] → /e/', table: 1 },
  { word: 'detent', ipa: '/dɪˈtent/', sound: '/e/', stressHint: '[e]+2 PA [nt] → /e/', table: 1 },
  { word: 'demerge', ipa: '/dɪˈmɜːdʒ/', sound: '/ɜː/', stressHint: '[er]+PA [g] → /ɜː/, [ge] → /dʒ/', table: 1 },
  { word: 'delete', ipa: '/dɪˈliːt/', sound: '/iː/', stressHint: '[e]+1 PA [t]+[e] → /iː/', table: 1 },

  // Bảng ② (Trang 402 · 12 từ 3 âm tiết [de] + NA + [ing])
  { word: 'depressing', ipa: '/dɪˈpre.sɪŋ/', sound: '/e/', stressHint: '[e]+2 PA [ss]+[ing] → /e/', table: 2 },
  { word: 'deleting', ipa: '/dɪˈliː.tɪŋ/', sound: '/iː/', stressHint: '[e]+1 PA [t]+[ing] → /iː/', table: 2 },
  { word: 'defecting', ipa: '/dɪˈfek.tɪŋ/', sound: '/e/', stressHint: '[e]+2 PA [ct]+[ing] → /e/', table: 2 },
  { word: 'depending', ipa: '/dɪˈpen.dɪŋ/', sound: '/e/', stressHint: '[e]+2 PA [nd]+[ing] → /e/', table: 2 },
  { word: 'depleting', ipa: '/dɪˈpliː.tɪŋ/', sound: '/iː/', stressHint: '[e]+1 PA [t]+[ing] → /iː/', table: 2 },
  { word: 'detecting', ipa: '/dɪˈtek.tɪŋ/', sound: '/e/', stressHint: '[e]+2 PA [ct]+[ing] → /e/', table: 2 },
  { word: 'deflecting', ipa: '/dɪˈflek.tɪŋ/', sound: '/e/', stressHint: '[e]+2 PA [ct]+[ing] → /e/', table: 2 },
  { word: 'descending', ipa: '/dɪˈsen.dɪŋ/', sound: '/e/', stressHint: '[e]+2 PA [nd]+[ing] → /e/', table: 2 },
  { word: 'deserting', ipa: '/dɪˈzɜː.tɪŋ/', sound: '/ɜː/', stressHint: '[er]+PA [t]+[ing] → /ɜː/', table: 2 },
  { word: 'defending', ipa: '/dɪˈfen.dɪŋ/', sound: '/e/', stressHint: '[e]+2 PA [nd]+[ing] → /e/', table: 2 },
  { word: 'deserving', ipa: '/dɪˈzɜː.vɪŋ/', sound: '/ɜː/', stressHint: '[er]+PA [v]+[ing] → /ɜː/', table: 2 },
  { word: 'detesting', ipa: '/dɪˈtes.tɪŋ/', sound: '/e/', stressHint: '[e]+2 PA [st]+[ing] → /e/', table: 2 },
];

// =========================================================================
// CHẶNG 8 · TRANG 403–405 · BÀI 121 (speculative – superlative)
// =========================================================================

export const B121_MINDMAP: MindmapNode384[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [ative]',
    detail: 'Trước [ative] có 2 phụ âm [rl] → trọng âm rơi ngay trước [ative] là [per].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [er]',
    rule: '[er] + phụ âm (trừ R)',
    detail: 'Sau [er] là phụ âm [l] → [per] đọc là /ˈpɜː/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [ative]',
    rule: '[ative] đọc là /ə.tɪv/',
    detail: '[a] không nhấn → /ə/, [tive] không nhấn → /tɪv/ → [lative] đọc /lə.tɪv/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [u]',
    rule: '[u] đọc là /ju/ hoặc /ə/',
    detail: 'Âm [su] đầu không nhấn đọc nhẹ /sju/ → /sjuˈpɜː.lə.tɪv/.',
    tone: 'indigo',
  },
];

export const B121_EXCEPTIONS: ExceptionWord384[] = [
  { word: 'accusative', ipa: '/əˈkjuː.zə.tɪv/', note: 'Dù trước [ative] chỉ có 1 PA [s] vẫn nhấn ngay trước [cu] (theo gốc accuse)' },
  { word: 'administrative', ipa: '/ədˈmɪ.nɪs.trə.tɪv/', note: 'Nhấn âm 2 [mi] (theo gốc administer)' },
  { word: 'comparative', ipa: '/kəmˈpæ.rə.tɪv/', note: 'Trước [ative] có 1 PA [r] vẫn nhấn ngay trước [pa] (theo gốc compare)' },
  { word: 'preparative', ipa: '/prɪˈpæ.rə.tɪv/', note: 'Nhấn ngay trước [pa] (theo gốc prepare)' },
];

export const B121_PRACTICE_WORDS: PracticeWord384[] = [
  // Bảng ① (Trang 405 · 20 từ đuôi [ative])
  { word: 'legislative', ipa: '/ˈle.dʒɪs.lə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [l] trước [ative] → cách 1 âm nhấn [le]', table: 1 },
  { word: 'penetrative', ipa: '/ˈpe.nɪ.trə.tɪv/', sound: 'Cách 1 âm', stressHint: 'cụm [tr] gộp → cách 1 âm nhấn [pe]', table: 1 },
  { word: 'authoritative', ipa: '/ɔːˈθɒ.rɪ.tə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [t] trước [ative] → cách 1 âm nhấn [tho]', table: 1 },
  { word: 'cogitative', ipa: '/ˈkɒ.dʒɪ.tə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [t] trước [ative] → cách 1 âm nhấn [co]', table: 1 },
  { word: 'figurative', ipa: '/ˈfɪ.ɡjʊ.rə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [r] trước [ative] → cách 1 âm nhấn [fi]', table: 1 },
  { word: 'innovative', ipa: '/ˈɪ.nə.və.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [v] trước [ative] → cách 1 âm nhấn [i]', table: 1 },
  { word: 'inoperative', ipa: '/ɪnˈɒ.pə.rə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [r] trước [ative] → cách 1 âm nhấn [o]', table: 1 },
  { word: 'illustrative', ipa: '/ˈɪ.ləs.treɪ.tɪv/', sound: 'Cách 1 âm', stressHint: 'nhấn [i] theo gốc illustrate', table: 1 },
  { word: 'palliative', ipa: '/ˈpæ.lɪ.ə.tɪv/', sound: 'Cách 1 âm', stressHint: 'trước [ative] là nguyên âm [i] → cách 1 âm nhấn [pa]', table: 1 },
  { word: 'vegetative', ipa: '/ˈve.dʒɪ.tə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [t] trước [ative] → cách 1 âm nhấn [ve]', table: 1 },
  { word: 'decorative', ipa: '/ˈde.kə.rə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [r] trước [ative] → cách 1 âm nhấn [de]', table: 1 },
  { word: 'imitative', ipa: '/ˈɪ.mɪ.tə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [t] trước [ative] → cách 1 âm nhấn [i]', table: 1 },
  { word: 'regulative', ipa: '/ˈre.ɡjʊ.lə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [l] trước [ative] → cách 1 âm nhấn [re]', table: 1 },
  { word: 'evaluative', ipa: '/ɪˈvæ.ljʊ.ə.tɪv/', sound: 'Cách 1 âm', stressHint: 'trước [ative] là NA [u] → cách 1 âm nhấn [va]', table: 1 },
  { word: 'evocative', ipa: '/ˈe.və.kə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [c] trước [ative] → cách 1 âm nhấn [e]', table: 1 },
  { word: 'iterative', ipa: '/ˈɪ.tə.rə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [r] trước [ative] → cách 1 âm nhấn [i]', table: 1 },
  { word: 'deliberative', ipa: '/dɪˈlɪ.bə.rə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [r] trước [ative] → cách 1 âm nhấn [li]', table: 1 },
  { word: 'nominative', ipa: '/ˈnɒ.mɪ.nə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [n] trước [ative] → cách 1 âm nhấn [no]', table: 1 },
  { word: 'operative', ipa: '/ˈɒ.pə.rə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [r] trước [ative] → cách 1 âm nhấn [o]', table: 1 },
  { word: 'meditative', ipa: '/ˈme.dɪ.tə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [t] trước [ative] → cách 1 âm nhấn [me]', table: 1 },

  // Bảng ② (Trang 405 · 9 từ siêu dài 4–5 âm tiết)
  { word: 'accumulative', ipa: '/əˈkjuː.mjʊ.lə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [l] → cách 1 âm nhấn [cu] /kjuː/', table: 2 },
  { word: 'communicative', ipa: '/kəˈmjuː.nɪ.kə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [c] → cách 1 âm nhấn [mu] /mjuː/', table: 2 },
  { word: 'speculative', ipa: '/ˈspe.kjʊ.lə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [l] → cách 1 âm nhấn [spe] /e/', table: 2 },
  { word: 'discriminative', ipa: '/dɪˈskrɪ.mɪ.nə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [n] → cách 1 âm nhấn [cri] /ɪ/', table: 2 },
  { word: 'corroborative', ipa: '/kəˈrɒ.bə.rə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [r] → cách 1 âm nhấn [ro] /ɒ/', table: 2 },
  { word: 'investigative', ipa: '/ɪnˈves.tɪ.ɡeɪ.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [g] → cách 1 âm nhấn [ves] /e/', table: 2 },
  { word: 'degenerative', ipa: '/dɪˈdʒe.nə.rə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [r] → cách 1 âm nhấn [ge] /dʒe/', table: 2 },
  { word: 'agglutinative', ipa: '/əˈɡluː.tɪ.nə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [n] → cách 1 âm nhấn [glu] /ɡluː/', table: 2 },
  { word: 'manipulative', ipa: '/məˈnɪ.pjʊ.lə.tɪv/', sound: 'Cách 1 âm', stressHint: '1 PA [l] → cách 1 âm nhấn [ni] /ɪ/', table: 2 },
];

// =========================================================================
// CHẶNG 9 · TRANG 406–409 · BÀI 122 (interior – conversion)
// =========================================================================

export const B122_CONSONANT_S_BRANCHES: BranchItem384[] = [
  {
    id: 's-sh',
    sound: '/ʃ/',
    title: 'Nhánh 1 · Đọc là /ʃ/',
    condition: 'Phụ âm + [s] + [u, ia, io]',
    formula: 'PA + [s] + [u, ia, io] → /ʃ/',
    examples: [
      { word: 'conversion', ipa: '/kənˈvɜː.ʃən/', note: '[r] + [s] + [io] → /ʃ/' },
      { word: 'persian', ipa: '/ˈpɜː.ʃən/', note: '[r] + [s] + [ia] → /ʃ/' },
      { word: 'aversion', ipa: '/əˈvɜː.ʃən/', note: '[r] + [s] + [io] → /ʃ/' },
    ],
    tone: 'rose',
  },
  {
    id: 's-zh',
    sound: '/ʒ/',
    title: 'Nhánh 2 · Đọc là /ʒ/',
    condition: 'Nguyên âm + [s] + [u, ia, io]',
    formula: 'NA + [s] + [u, ia, io] → /ʒ/',
    examples: [
      { word: 'vision', ipa: '/ˈvɪ.ʒən/', note: '[i] + [s] + [io] → /ʒ/' },
      { word: 'measure', ipa: '/ˈme.ʒə/', note: '[ea] + [s] + [u] → /ʒ/' },
      { word: 'usual', ipa: '/ˈjuː.ʒu.əl/', note: '[u] + [s] + [u] → /ʒ/' },
    ],
    tone: 'amber',
  },
  {
    id: 's-z',
    sound: '/z/',
    title: 'Nhánh 3 · Đọc là /z/',
    condition: '[s] đứng giữa 2 nguyên âm (không thuộc nhánh 2)',
    formula: 'NA + [s] + NA → /z/',
    examples: [
      { word: 'deserve', ipa: '/dɪˈzɜːv/', note: '[e] + [s] + [e] → /z/' },
      { word: 'confuse', ipa: '/kənˈfjuːz/', note: '[u] + [s] + [e] → /z/' },
      { word: 'preservative', ipa: '/prɪˈzɜː.və.tɪv/', note: '[e] + [s] + [e] → /z/' },
    ],
    tone: 'emerald',
  },
  {
    id: 's-s',
    sound: '/s/',
    title: 'Nhánh 4 · Giữ nguyên /s/',
    condition: 'Tất cả các trường hợp còn lại',
    formula: 'Đầu từ / cạnh phụ âm thường → /s/',
    examples: [
      { word: 'serious', ipa: '/ˈsɪə.rɪ.əs/', note: '[s] đứng đầu từ → /s/' },
      { word: 'superlative', ipa: '/sjuːˈpɜː.lə.tɪv/', note: '[s] đầu từ → /s/' },
      { word: 'dispense', ipa: '/dɪˈspens/', note: '[s] cạnh phụ âm [p, n] → /s/' },
    ],
    tone: 'indigo',
  },
];

export const B122_MINDMAP: MindmapNode384[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: 'Dấu hiệu [io]',
    detail: 'Từ có chứa [io] → trọng âm rơi ngay trước [io] là âm [te].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [er]',
    rule: '[er] + [ia, ien, io, iu]',
    detail: 'Sau [er] là [io] → [e] đọc là /ɪə/ → [te] đọc /ˈtɪə/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [t]',
    rule: '[t] ở trường hợp giữ nguyên',
    detail: '[t] đứng trước [e] nhấn trọng âm (không đi với [ia/io/u]) → giữ /t/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [io]',
    rule: '[io] không đứng sau [s, g, c, t]',
    detail: 'Đứng sau [r] nên [io] tách 2 âm nhẹ /ɪ.ə/ → [rior] đọc /rɪ.ə/ → /ɪnˈtɪə.rɪ.ə/.',
    tone: 'indigo',
  },
];

export const B122_PRACTICE_WORDS: PracticeWord384[] = [
  // Bảng ① (Trang 408 · 24 từ [er]+[io] → /ɪə/ vs [er]+PA+[io] → /ɜː/)
  { word: 'imperious', ipa: '/ɪmˈpɪə.rɪ.əs/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 1 },
  { word: 'inferior', ipa: '/ɪnˈfɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 1 },
  { word: 'interior', ipa: '/ɪnˈtɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 1 },
  { word: 'exterior', ipa: '/ɪkˈstɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/, [ex]→/ɪkˈs/', table: 1 },
  { word: 'period', ipa: '/ˈpɪə.rɪ.əd/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 1 },
  { word: 'superior', ipa: '/sjuːˈpɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 1 },
  { word: 'ulterior', ipa: '/ʌlˈtɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 1 },
  { word: 'posterior', ipa: '/pəˈstɪə.rɪ.ə/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 1 },
  { word: 'serious', ipa: '/ˈsɪə.rɪ.əs/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 1 },
  { word: 'aversion', ipa: '/əˈvɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/, PA+[s]+[io] → /ʃən/', table: 1 },
  { word: 'coercion', ipa: '/kəʊˈɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [c] → /ɜː/, [cion] → /ʃən/', table: 1 },
  { word: 'aspersion', ipa: '/əˈspɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/, [sion] → /ʃən/', table: 1 },
  { word: 'assertion', ipa: '/əˈsɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/, [tion] → /ʃən/', table: 1 },
  { word: 'dispersion', ipa: '/dɪˈspɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 1 },
  { word: 'desertion', ipa: '/dɪˈzɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/, [s] giữa 2 NA → /z/', table: 1 },
  { word: 'conversion', ipa: '/kənˈvɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/, [sion] → /ʃən/', table: 1 },
  { word: 'exertion', ipa: '/ɪɡˈzɜː.ʃən/', sound: '/ɜː/', stressHint: '[x] giữa 2 NA → /ɡˈz/, [er]+PA [t] → /ɜː/', table: 1 },
  { word: 'immersion', ipa: '/ɪˈmɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 1 },
  { word: 'diversion', ipa: '/daɪˈvɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 1 },
  { word: 'emersion', ipa: '/ɪˈmɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 1 },
  { word: 'version', ipa: '/ˈvɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 1 },
  { word: 'seriously', ipa: '/ˈsɪə.rɪ.əs.li/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 1 },
  { word: 'insertion', ipa: '/ɪnˈsɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/', table: 1 },
  { word: 'inversion', ipa: '/ɪnˈvɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 1 },

  // Bảng ② (Trang 408 · 12 từ mở rộng & trọng âm phụ)
  { word: 'deleterious', ipa: '/ˌde.lɪˈtɪə.rɪ.əs/', sound: '/ɪə/', stressHint: 'nhấn chính [tɪə] trước [io], nhấn phụ [de]', table: 2 },
  { word: 'deteriorate', ipa: '/dɪˈtɪə.rɪ.ə.reɪt/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/, đuôi [ate] → /reɪt/', table: 2 },
  { word: 'inferiority', ipa: '/ɪnˌfɪə.rɪˈɒ.rɪ.ti/', sound: '/ɪə/', stressHint: 'đuôi [ty] kéo nhấn chính về [o], nhấn phụ ở [fɪə]', table: 2, highlightNote: 'Trọng âm phụ (,) giữ [er]+[io] → /ɪə/' },
  { word: 'periodical', ipa: '/ˌpɪə.rɪˈɒ.dɪ.kəl/', sound: '/ɪə/', stressHint: 'đuôi [ical] nhấn [o], nhấn phụ [pɪə]', table: 2 },
  { word: 'mysterious', ipa: '/mɪˈstɪə.rɪ.əs/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 2 },
  { word: 'quaternion', ipa: '/kwəˈtɜː.nɪ.ən/', sound: '/ɜː/', stressHint: '[er]+PA [n] → /ɜː/, [nion] → /nɪ.ən/', table: 2 },
  { word: 'criterion', ipa: '/kraɪˈtɪə.rɪ.ən/', sound: '/ɪə/', stressHint: '[er]+[io] → /ɪə/', table: 2 },
  { word: 'periodic', ipa: '/ˌpɪə.rɪˈɒ.dɪk/', sound: '/ɪə/', stressHint: 'đuôi [ic] nhấn [o], nhấn phụ [pɪə]', table: 2 },
  { word: 'submersion', ipa: '/səbˈmɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 2 },
  { word: 'reversion', ipa: '/rɪˈvɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 2 },
  { word: 'subversion', ipa: '/səbˈvɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 2 },
  { word: 'perversion', ipa: '/pəˈvɜː.ʃən/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 2 },

  // Bảng ③ (Trang 409 · 18 từ dài ôn tập tổng hợp [ative])
  { word: 'alternative', ipa: '/ɔːlˈtɜː.nə.tɪv/', sound: 'Đuôi [ative]', stressHint: '2 PA [rn] trước [ative] → nhấn ngay [ter] /ɜː/', table: 3 },
  { word: 'affirmative', ipa: '/əˈfɜː.mə.tɪv/', sound: 'Đuôi [ative]', stressHint: '2 PA [rm] trước [ative] → nhấn ngay [fir] /ɜː/', table: 3 },
  { word: 'explicative', ipa: '/ˈeks.plɪ.kə.tɪv/', sound: 'Đuôi [ative]', stressHint: '1 PA [c] → cách 1 âm nhấn [ex] /eks/', table: 3 },
  { word: 'argumentative', ipa: '/ˌɑː.ɡjʊˈmen.tə.tɪv/', sound: 'Đuôi [ative]', stressHint: '2 PA [nt] trước [ative] → nhấn ngay [men], phụ [ar]', table: 3 },
  { word: 'preservative', ipa: '/prɪˈzɜː.və.tɪv/', sound: 'Đuôi [ative]', stressHint: '2 PA [rv] trước [ative] → nhấn ngay [ser] /zɜː/', table: 3 },
  { word: 'representative', ipa: '/ˌre.prɪˈzen.tə.tɪv/', sound: 'Đuôi [ative]', stressHint: '2 PA [nt] trước [ative] → nhấn ngay [sen], phụ [re]', table: 3 },
  { word: 'conservative', ipa: '/kənˈsɜː.və.tɪv/', sound: 'Đuôi [ative]', stressHint: '2 PA [rv] trước [ative] → nhấn ngay [ser] /sɜː/', table: 3 },
  { word: 'consultative', ipa: '/kənˈsʌl.tə.tɪv/', sound: 'Đuôi [ative]', stressHint: '2 PA [lt] trước [ative] → nhấn ngay [sul] /sʌl/', table: 3 },
  { word: 'contemplative', ipa: '/kənˈtemp.lə.tɪv/', sound: 'Đuôi [ative]', stressHint: '3 PA [mpl] trước [ative] → nhấn ngay [tem]', table: 3 },
  { word: 'demonstrative', ipa: '/dɪˈmɒn.strə.tɪv/', sound: 'Đuôi [ative]', stressHint: 'nhiều PA [nstr] trước [ative] → nhấn ngay [mon]', table: 3 },
  { word: 'superlative', ipa: '/sjuːˈpɜː.lə.tɪv/', sound: 'Đuôi [ative]', stressHint: '2 PA [rl] trước [ative] → nhấn ngay [per] /pɜː/', table: 3 },
  { word: 'consummative', ipa: '/kənˈsʌ.mə.tɪv/', sound: 'Đuôi [ative]', stressHint: '2 PA [mm] trước [ative] → nhấn ngay [sum] /sʌ/', table: 3 },
  { word: 'collaborative', ipa: '/kəˈlæ.bə.rə.tɪv/', sound: 'Đuôi [ative]', stressHint: '1 PA [r] → cách 1 âm nhấn [la] /læ/', table: 3 },
  { word: 'cumulative', ipa: '/ˈkjuː.mjʊ.lə.tɪv/', sound: 'Đuôi [ative]', stressHint: '1 PA [l] → cách 1 âm nhấn [cu] /kjuː/', table: 3 },
  { word: 'interpretative', ipa: '/ɪnˈtɜː.prɪ.tə.tɪv/', sound: 'Đuôi [ative]', stressHint: '1 PA [t] → cách 1 âm nhấn [ter] /tɜː/', table: 3 },
  { word: 'commemorative', ipa: '/kəˈme.mə.rə.tɪv/', sound: 'Đuôi [ative]', stressHint: '1 PA [r] → cách 1 âm nhấn [me] /me/', table: 3 },
  { word: 'determinative', ipa: '/dɪˈtɜː.mɪ.nə.tɪv/', sound: 'Đuôi [ative]', stressHint: '1 PA [n] → cách 1 âm nhấn [ter] /tɜː/', table: 3 },
  { word: 'regenerative', ipa: '/rɪˈdʒe.nə.rə.tɪv/', sound: 'Đuôi [ative]', stressHint: '1 PA [r] → cách 1 âm nhấn [ge] /dʒe/', table: 3 },
];

// =========================================================================
// CHẶNG 10 · TRANG 410 · BÀI 123 (detergent – deterrent) + QUIZ 10 CÂU
// =========================================================================

export const B123_ER_THREE_CASES: BranchItem384[] = [
  {
    id: 'er-case1',
    sound: '/ɜː/',
    title: 'Trường hợp 1 · [er] + phụ âm (trừ R)',
    condition: 'Sau [er] là 1 phụ âm bất kỳ KHÁC [r] (hoặc [er] đứng cuối từ nhấn)',
    formula: '[er] + PA (≠ r) → cả [er] đọc /ɜː/',
    examples: [
      { word: 'detergent', ipa: '/dɪˈtɜː.dʒənt/', note: '[er] + [g] → /ɜː/' },
      { word: 'commercial', ipa: '/kəˈmɜː.ʃəl/', note: '[er] + [c] → /ɜː/' },
      { word: 'deserve', ipa: '/dɪˈzɜːv/', note: '[er] + [v] → /ɜː/' },
    ],
    tone: 'rose',
  },
  {
    id: 'er-case2',
    sound: '/ɪə/',
    title: 'Trường hợp 2 · [er] + [ia, ie, io, iu, e]',
    condition: 'Ngay sau [er] là cụm nguyên âm [ia, ie, io, iu] hoặc [e]',
    formula: '[er] + [ia, ie, io, iu, e] → [e] đọc /ɪə/',
    examples: [
      { word: 'experience', ipa: '/ɪkˈspɪə.ri.əns/', note: '[er] + [ie] → /ɪə/' },
      { word: 'material', ipa: '/məˈtɪə.ri.əl/', note: '[er] + [ia] → /ɪə/' },
      { word: 'interior', ipa: '/ɪnˈtɪə.rɪ.ə/', note: '[er] + [io] → /ɪə/' },
    ],
    tone: 'amber',
  },
  {
    id: 'er-case3',
    sound: '/e/',
    title: 'Trường hợp 3 · Còn lại (đặc biệt [err] kép!)',
    condition: 'Sau [er] là chính chữ [r] nữa ([err]) hoặc nguyên âm khác → rơi vào TH còn lại',
    formula: '[er] + [r] ([err]) → [e] đọc /e/',
    examples: [
      { word: 'deterrent', ipa: '/dɪˈte.rənt/', note: '[er] + [r] (trừ R khỏi TH1!) → /e/' },
      { word: 'heritage', ipa: '/ˈhe.rɪ.tɪdʒ/', note: '[er] + [i] → /e/' },
      { word: 'very', ipa: '/ˈve.ri/', note: '[er] + [y] → /e/' },
    ],
    tone: 'emerald',
  },
];

export const P384_410_RAPID_QUIZ: QuizQuestion384[] = [
  {
    word: 'experience',
    ipa: '/ɪkˈspɪə.ri.əns/',
    prompt: 'Âm [ex] và [er] trong "experience" đọc lần lượt thế nào?',
    options: ['/ɪkˈs/ & /ɪə/', '/ɪɡˈz/ & /ɜː/', '/ɪkˈs/ & /iː/'],
    correct: '/ɪkˈs/ & /ɪə/',
    explain: 'Sau [x] là phụ âm [p] (không ở giữa 2 NA) nên [ex] → /ɪkˈs/; [er]+[ien] rơi vào TH(2) nên đọc /ɪə/.',
  },
  {
    word: 'exert',
    ipa: '/ɪɡˈzɜːt/',
    prompt: 'Tại sao [x] trong "exert" đọc là /ɡˈz/ thay vì /kˈs/?',
    options: [
      'Vì [x] đứng trước trọng âm và nằm giữa 2 nguyên âm [e] – [e]',
      'Vì [x] đứng sau trọng âm',
      'Vì sau [x] là phụ âm [r]',
    ],
    correct: 'Vì [x] đứng trước trọng âm và nằm giữa 2 nguyên âm [e] – [e]',
    explain: 'Theo sơ đồ Phụ âm [x] (Trang 386): trước trọng âm + giữa 2 nguyên âm → /ɡˈz/ → /ɪɡˈzɜːt/.',
  },
  {
    word: 'Apollo',
    ipa: '/əˈpɒ.ləʊ/',
    prompt: 'Trong từ "Apollo" (đuôi [o]), âm nhấn [po] đọc là gì?',
    options: ['/ˈpɒ/', '/ˈpəʊ/', '/ˈpʌ/'],
    correct: '/ˈpɒ/',
    explain: 'Đuôi [o] nhấn ngay trước nó là [po]. Vì sau [o] có 2 PA [ll] (không phải 1 PA+[o]) nên đọc /ɒ/; [o] cuối luôn đọc /əʊ/.',
  },
  {
    word: 'feverish',
    ipa: '/ˈfiː.və.rɪʃ/',
    prompt: 'Từ "feverish" có phải ngoại lệ của quy luật đuôi [ish] không?',
    options: [
      'Có — trọng âm lùi về âm 1 /ˈfiː/ (không nhấn ngay trước [ish])',
      'Không — nhấn ngay trước [ish] ở [ve]',
      'Có — nhấn ngay vào đuôi [ish]',
    ],
    correct: 'Có — trọng âm lùi về âm 1 /ˈfiː/ (không nhấn ngay trước [ish])',
    explain: 'Trang 392 liệt kê 4 ngoại lệ của [ish]: feverish, gibberish, liquorish, liverish đều nhấn âm 1.',
  },
  {
    word: 'camouflage',
    ipa: '/ˈkæ.mʊ.flɑːʒ/',
    prompt: 'Đuôi [age] trong "camouflage" (cũng như badinage, sabotage) đọc thế nào?',
    options: ['/ɑːʒ/ (từ gốc tiếng Pháp)', '/ɪdʒ/ (thông thường)', '/eɪdʒ/ (nhấn mạnh)'],
    correct: '/ɑːʒ/ (từ gốc tiếng Pháp)',
    explain: 'Bài 118 (Trang 395–396): [age] không nhấn thường đọc /ɪdʒ/, riêng từ gốc tiếng Pháp đọc /ɑːʒ/.',
  },
  {
    word: 'commercial',
    ipa: '/kəˈmɜː.ʃəl/',
    prompt: 'So với "material" (/məˈtɪə.ri.əl/), vì sao [er] trong "commercial" đọc /ɜː/?',
    options: [
      'Vì sau [er] là phụ âm [c] (TH1), còn "material" là [er]+[ia] (TH2)',
      'Vì "commercial" có tiền tố [com]',
      'Vì [ia] đứng sau [c]',
    ],
    correct: 'Vì sau [er] là phụ âm [c] (TH1), còn "material" là [er]+[ia] (TH2)',
    explain: 'Đặt câu hỏi "Sau [er] là gì?": commercial có [er]+PA [c] → /ɜː/; material có [er]+[ia] → /ɪə/.',
  },
  {
    word: 'deleting',
    ipa: '/dɪˈliː.tɪŋ/',
    prompt: 'Cùng có [de] + NA + [ing], vì sao "deleting" đọc /iː/ còn "detecting" đọc /e/?',
    options: [
      'deleting có [e]+1 PA [t]+[ing] → /iː/; detecting có [e]+2 PA [ct] → /e/',
      'deleting là ngoại lệ của tiền tố [de]',
      'detecting có trọng âm ở âm 1',
    ],
    correct: 'deleting có [e]+1 PA [t]+[ing] → /iː/; detecting có [e]+2 PA [ct] → /e/',
    explain: 'Bài 120 (Trang 401): [e] + 1 PA (trừ R) + [ing] đọc /iː/ (deleting, depleting), còn lại đọc /e/ (detecting).',
  },
  {
    word: 'superlative',
    ipa: '/sjuːˈpɜː.lə.tɪv/',
    prompt: 'Tại sao "superlative" nhấn [per] còn "speculative" nhấn [spe]?',
    options: [
      'Trước [ative]: superlative có 2 PA [rl] (ngay trước); speculative có 1 PA [l] (cách 1 âm)',
      'superlative bắt đầu bằng [su]',
      'speculative là ngoại lệ',
    ],
    correct: 'Trước [ative]: superlative có 2 PA [rl] (ngay trước); speculative có 1 PA [l] (cách 1 âm)',
    explain: 'Quy luật đếm phụ âm trước [ative] (Bài 121): 1 PA → cách 1 âm; 2 PA → ngay trước [ative].',
  },
  {
    word: 'conversion',
    ipa: '/kənˈvɜː.ʃən/',
    prompt: 'Theo sơ đồ 4 nhánh Phụ âm [s] (Trang 407), [s] trong "conversion" đọc thế nào?',
    options: ['/ʃ/ (vì PA [r] + [s] + [io])', '/ʒ/ (vì NA + [s] + [io])', '/z/ (giữa 2 nguyên âm)'],
    correct: '/ʃ/ (vì PA [r] + [s] + [io])',
    explain: 'Nhánh 1 sơ đồ [s]: Phụ âm + [s] + [u, ia, io] → đọc /ʃ/ (conversion, aversion, dispersion).',
  },
  {
    word: 'deterrent',
    ipa: '/dɪˈte.rənt/',
    prompt: 'Cùng nhấn [ter] trước [ent], tại sao "detergent" đọc /ɜː/ còn "deterrent" đọc /e/?',
    options: [
      'detergent là [er]+[g] (PA trừ R → /ɜː/); deterrent là [er]+[r] kép → TH(3) đọc /e/',
      'deterrent có 2 chữ [t]',
      'detergent đọc theo đuôi [ent]',
    ],
    correct: 'detergent là [er]+[g] (PA trừ R → /ɜː/); deterrent là [er]+[r] kép → TH(3) đọc /e/',
    explain: 'Bài 123 (Trang 410): Điều kiện TH(1) là [er] + phụ âm TRỪ R! Khi gặp [rr] kép (deterrent), [e] rơi vào TH(3) và đọc /e/ → /dɪˈte.rənt/.',
  },
];
