// Dữ liệu chi tiết, chuẩn xác 100% theo sách "Quy luật Đánh vần Tiếng Anh"
// Phạm vi: Trang 474 – Trang 494 (Bài 142 tiếp – Bài 148)

export interface PracticeWord474 {
  word: string;
  ipa: string;
  table: 1 | 2 | 3;
  soundTag: string;
  ruleHint: string;
}

export interface MindmapNode474 {
  step: string;
  label: string;
  detail: string;
  tone: 'blue' | 'amber' | 'emerald' | 'slate';
}

export interface BranchItem474 {
  id: string;
  phoneme: string;
  label: string;
  rule: string;
  examples: { word: string; ipa: string; highlight: string }[];
}

export interface ExceptionWord474 {
  word: string;
  ipa: string;
  note: string;
}

export interface DualStressPair474 {
  word: string;
  nounIpa: string;
  verbIpa: string;
  meaningNoun: string;
  meaningVerb: string;
}

export interface RapidQuizItem474 {
  id: string;
  prompt: string;
  word: string;
  ipa: string;
  options: string[];
  correct: string;
  explain: string;
}

// ============================================================================
// CHẶNG 1: TRANG 474–475 — BÀI 142 (TIẾP) & THỰC HÀNH ĐUÔI [x]
// ============================================================================

export const B142_EXTRA_RULES: {
  id: '1pa' | '2pa';
  title: string;
  formula: string;
  mapping: { letter: string; sound: string }[];
  sampleWord: string;
  samplePart: string;
  sampleIpa: string;
  sampleNote: string;
}[] = [
  {
    id: '1pa',
    title: 'Trường hợp 1: Có 1 phụ âm ở giữa 2 nguyên âm',
    formula: '[a, e, i, o, u] + 1 PA + [NA + x] → đọc âm dài / nguyên âm đôi',
    mapping: [
      { letter: '[a]', sound: '/eɪ/' },
      { letter: '[e]', sound: '/iː/' },
      { letter: '[i]', sound: '/aɪ/' },
      { letter: '[o]', sound: '/əʊ/' },
      { letter: '[u]', sound: 'theo quy luật [u]' },
    ],
    sampleWord: 'codex',
    samplePart: '[co]',
    sampleIpa: '/ˈkəʊ.deks/',
    sampleNote: '[o] đọc /əʊ/ vì giữa [o] và [ex] chỉ có đúng 1 phụ âm [d].',
  },
  {
    id: '2pa',
    title: 'Trường hợp 2: Có 2 phụ âm trở lên ở giữa 2 nguyên âm',
    formula: '[a, e, i, o] + ≥ 2 PA + [NA + x] → đọc âm ngắn',
    mapping: [
      { letter: '[a]', sound: '/æ/' },
      { letter: '[e]', sound: '/e/' },
      { letter: '[i]', sound: '/ɪ/' },
      { letter: '[o]', sound: '/ɒ/' },
      { letter: '[u]', sound: '/ʌ/ (nhóm ngắn)' },
    ],
    sampleWord: 'complex',
    samplePart: '[com]',
    sampleIpa: '/ˈkɒm.pleks/',
    sampleNote: '[o] đọc /ɒ/ vì giữa [o] và [ex] có tới 3 phụ âm [mpl] (≥ 2 PA).',
  },
];

export const B142_PRACTICE_WORDS: PracticeWord474[] = [
  // Bảng ① — Trang 474–475 (24 từ)
  { word: 'affix', ipa: '/ˈæ.fɪks/', table: 1, soundTag: '/æ/', ruleHint: '[a] + 2 PA (ff) → /æ/; [ix] → /ɪks/' },
  { word: 'afflux', ipa: '/ˈæ.flʌks/', table: 1, soundTag: '/æ/', ruleHint: '[a] + 3 PA (ffl) → /æ/; [ux] → /ʌks/' },
  { word: 'annex', ipa: '/ˈæ.neks/', table: 1, soundTag: '/æ/', ruleHint: '[a] + 2 PA (nn) → /æ/; [ex] → /eks/' },
  { word: 'anthrax', ipa: '/ˈæn.θræks/', table: 1, soundTag: '/æ/', ruleHint: '[a] + 3 PA (nthr) → /æ/; [ax] → /æks/' },
  { word: 'apex', ipa: '/ˈeɪ.peks/', table: 1, soundTag: '/eɪ/', ruleHint: '[a] + 1 PA (p) → /eɪ/; [ex] → /eks/' },
  { word: 'borax', ipa: '/ˈbɔː.ræks/', table: 1, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/; [ax] → /æks/' },
  { word: 'cervix', ipa: '/ˈsɜː.vɪks/', table: 1, soundTag: '/ɜː/', ruleHint: '[er] + PA (v) → /ɜː/; [c]+e → /s/' },
  { word: 'climax', ipa: '/ˈklaɪ.mæks/', table: 1, soundTag: '/aɪ/', ruleHint: '[i] + 1 PA (m) → /aɪ/; [ax] → /æks/' },
  { word: 'codex', ipa: '/ˈkəʊ.deks/', table: 1, soundTag: '/əʊ/', ruleHint: '[o] + 1 PA (d) → /əʊ/; [ex] → /eks/' },
  { word: 'complex', ipa: '/ˈkɒm.pleks/', table: 1, soundTag: '/ɒ/', ruleHint: '[o] + 3 PA (mpl) → /ɒ/; [ex] → /eks/' },
  { word: 'convex', ipa: '/ˈkɒn.veks/', table: 1, soundTag: '/ɒ/', ruleHint: '[o] + 2 PA (nv) → /ɒ/; [ex] → /eks/' },
  { word: 'cortex', ipa: '/ˈkɔː.teks/', table: 1, soundTag: '/ɔː/', ruleHint: '[or] → /ɔː/; [ex] → /eks/' },
  { word: 'detox', ipa: '/ˈdiː.tɒks/', table: 1, soundTag: '/iː/', ruleHint: '[e] + 1 PA (t) → /iː/; [ox] → /ɒks/' },
  { word: 'duplex', ipa: '/ˈdjuː.pleks/', table: 1, soundTag: '/juː/', ruleHint: '[u] theo quy luật /juː/ (cụm [pl] đi liền)' },
  { word: 'helix', ipa: '/ˈhiː.lɪks/', table: 1, soundTag: '/iː/', ruleHint: '[e] + 1 PA (l) → /iː/; [ix] → /ɪks/' },
  { word: 'matrix', ipa: '/ˈmeɪ.trɪks/', table: 1, soundTag: '/eɪ/', ruleHint: '[a] + cụm [tr] (1 nhóm PA) → /eɪ/' },
  { word: 'infix', ipa: '/ˈɪn.fɪks/', table: 1, soundTag: '/ɪ/', ruleHint: '[i] + 2 PA (nf) → /ɪ/; [ix] → /ɪks/' },
  { word: 'index', ipa: '/ˈɪn.deks/', table: 1, soundTag: '/ɪ/', ruleHint: '[i] + 2 PA (nd) → /ɪ/; [ex] → /eks/' },
  { word: 'influx', ipa: '/ˈɪn.flʌks/', table: 1, soundTag: '/ɪ/', ruleHint: '[i] + 3 PA (nfl) → /ɪ/; [ux] → /ʌks/' },
  { word: 'larynx', ipa: '/ˈlæ.rɪŋks/', table: 1, soundTag: '/æ/', ruleHint: '[a] → /æ/; [n] trước /k/ (trong x=/ks/) → /ŋ/' },
  { word: 'latex', ipa: '/ˈleɪ.teks/', table: 1, soundTag: '/eɪ/', ruleHint: '[a] + 1 PA (t) → /eɪ/; [ex] → /eks/' },
  { word: 'onyx', ipa: '/ˈɒ.nɪks/', table: 1, soundTag: '/ɒ/', ruleHint: 'Từ gốc Hy Lạp ngắn: [o] → /ɒ/; [yx] → /ɪks/' },
  { word: 'phalanx', ipa: '/ˈfæ.læŋks/', table: 1, soundTag: '/æ/', ruleHint: '[ph] → /f/; [n] trước /k/ → /ŋ/' },
  { word: 'pharynx', ipa: '/ˈfæ.rɪŋks/', table: 1, soundTag: '/æ/', ruleHint: '[ph] → /f/; [n] trước /k/ → /ŋ/' },

  // Bảng ② — Trang 475 (24 từ)
  { word: 'phoenix', ipa: '/ˈfiː.nɪks/', table: 2, soundTag: '/iː/', ruleHint: '[ph] → /f/; [oe] → /iː/; [ix] → /ɪks/' },
  { word: 'prefix', ipa: '/ˈpriː.fɪks/', table: 2, soundTag: '/iː/', ruleHint: '[e] + 1 PA (f) → /iː/; [ix] → /ɪks/' },
  { word: 'prolix', ipa: '/ˈprəʊ.lɪks/', table: 2, soundTag: '/əʊ/', ruleHint: '[o] + 1 PA (l) → /əʊ/; [ix] → /ɪks/' },
  { word: 'radix', ipa: '/ˈreɪ.dɪks/', table: 2, soundTag: '/eɪ/', ruleHint: '[a] + 1 PA (d) → /eɪ/; [ix] → /ɪks/' },
  { word: 'reflex', ipa: '/ˈriː.fleks/', table: 2, soundTag: '/iː/', ruleHint: '[e] + cụm [fl] → /iː/; [ex] → /eks/' },
  { word: 'reflux', ipa: '/ˈriː.flʌks/', table: 2, soundTag: '/iː/', ruleHint: '[e] + cụm [fl] → /iː/; [ux] → /ʌks/' },
  { word: 'remix', ipa: '/ˈriː.mɪks/', table: 2, soundTag: '/iː/', ruleHint: '[e] + 1 PA (m) → /iː/; [ix] → /ɪks/' },
  { word: 'simplex', ipa: '/ˈsɪm.pleks/', table: 2, soundTag: '/ɪ/', ruleHint: '[i] + 3 PA (mpl) → /ɪ/; [ex] → /eks/' },
  { word: 'suffix', ipa: '/ˈsʌ.fɪks/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ff) → /ʌ/; [ix] → /ɪks/' },
  { word: 'syntax', ipa: '/ˈsɪn.tæks/', table: 2, soundTag: '/ɪ/', ruleHint: '[y] + 2 PA (nt) → /ɪ/; [ax] → /æks/' },
  { word: 'surtax', ipa: '/ˈsɜː.tæks/', table: 2, soundTag: '/ɜː/', ruleHint: '[ur] + PA (t) → /ɜː/; [ax] → /æks/' },
  { word: 'thorax', ipa: '/ˈθɔː.ræks/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] → /ɔː/; [ax] → /æks/' },
  { word: 'telex', ipa: '/ˈte.leks/', table: 2, soundTag: '/e/', ruleHint: 'Từ viết tắt teleprinter → [e] đọc ngắn /e/' },
  { word: 'vortex', ipa: '/ˈvɔː.teks/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] → /ɔː/; [ex] → /eks/' },
  { word: 'triplex', ipa: '/ˈtrɪ.pleks/', table: 2, soundTag: '/ɪ/', ruleHint: '[i] trước 2 PA (pl) → /ɪ/; [ex] → /eks/' },
  { word: 'vertex', ipa: '/ˈvɜː.teks/', table: 2, soundTag: '/ɜː/', ruleHint: '[er] + PA (t) → /ɜː/; [ex] → /eks/' },
  { word: 'circumflex', ipa: '/ˈsɜː.kəm.fleks/', table: 2, soundTag: '/ɜː/', ruleHint: 'Từ 3 âm tiết đuôi [x]: nhấn âm 1 [cir] → /sɜː/' },
  { word: 'crucifix', ipa: '/ˈkruː.sɪ.fɪks/', table: 2, soundTag: '/uː/', ruleHint: 'Nhấn âm 1 [cru]: [u] sau [r] → /uː/' },
  { word: 'multiplex', ipa: '/ˈmʌl.tɪ.pleks/', table: 2, soundTag: '/ʌ/', ruleHint: 'Nhấn âm 1 [mul]: [u] + 2 PA → /ʌ/' },
  { word: 'orthodox', ipa: '/ˈɔː.θə.dɒks/', table: 2, soundTag: '/ɔː/', ruleHint: 'Nhấn âm 1 [or] → /ɔː/; [ox] → /ɒks/' },
  { word: 'paradox', ipa: '/ˈpæ.rə.dɒks/', table: 2, soundTag: '/æ/', ruleHint: 'Nhấn âm 1 [pa] → /æ/; [ox] → /ɒks/' },
  { word: 'parallax', ipa: '/ˈpæ.rə.læks/', table: 2, soundTag: '/æ/', ruleHint: 'Nhấn âm 1 [pa] → /æ/; [ax] → /æks/' },
  { word: 'cicatrix', ipa: '/ˈsɪ.kə.trɪks/', table: 2, soundTag: '/ɪ/', ruleHint: 'Nhấn âm 1 [ci] → /sɪ/; [ix] → /ɪks/' },
  { word: 'Electrolux', ipa: '/ɪˈleks.trə.lʌks/', table: 2, soundTag: '/e/', ruleHint: 'Thương hiệu 4 âm tiết: nhấn âm 2 [lec] → /e/' },
];

export const B142_EXCEPTIONS: ExceptionWord474[] = [
  { word: 'admix', ipa: '/ədˈmɪks/', note: 'Động từ ghép ad- + mix → nhấn âm 2 [mix], không nhấn âm 1.' },
  { word: 'appendix', ipa: '/əˈpen.dɪks/', note: 'Nhấn âm 2 [pen] thay vì âm 1 như paradox.' },
  { word: 'perplex', ipa: '/pəˈpleks/', note: 'Động từ 2 âm tiết nhấn âm 2 [plex]; [per] thành /pə/.' },
  { word: 'relax', ipa: '/rɪˈlæks/', note: 'Động từ rất quen thuộc: nhấn âm 2 [lax] /læks/.' },
];

// ============================================================================
// CHẶNG 2: TRANG 476–478 — BÀI 143: confirm – consider
// ============================================================================

export const B143_IR_BRANCHES: BranchItem474[] = [
  {
    id: 'ir-pa',
    phoneme: '/ɜː/',
    label: 'Trường hợp (1): [ir] + phụ âm (trừ R)',
    rule: 'Cả 2 chữ [ir] gộp đọc thành 1 âm dài /ɜː/ (âm [r] không đọc rời trong giọng Anh-Anh).',
    examples: [
      { word: 'confirm', ipa: '/kənˈfɜːm/', highlight: 'firm' },
      { word: 'confirmer', ipa: '/kənˈfɜː.mə/', highlight: 'firm' },
    ],
  },
  {
    id: 'ir-end',
    phoneme: '/ɜː/',
    label: 'Trường hợp (2): [ir] đứng ở cuối từ',
    rule: 'Khi [ir] nằm ở cuối từ, cả 2 chữ [ir] cũng gộp đọc thành /ɜː/.',
    examples: [
      { word: 'sir', ipa: '/sɜː/', highlight: 'sir' },
      { word: 'stir', ipa: '/stɜː/', highlight: 'stir' },
    ],
  },
  {
    id: 'ir-na',
    phoneme: '/aɪə/',
    label: 'Trường hợp (3): [ir] + nguyên âm',
    rule: 'Khi sau [ir] là nguyên âm, [i] đọc /aɪ/ nối thêm /ə/ tạo thành /aɪə/.',
    examples: [
      { word: 'conspire', ipa: '/kənˈspaɪə/', highlight: 'spire' },
      { word: 'admire', ipa: '/ədˈmaɪə/', highlight: 'mire' },
    ],
  },
];

export const B143_I_BRANCHES: BranchItem474[] = [
  {
    id: 'i-ing-e',
    phoneme: '/aɪ/',
    label: 'Trường hợp (1): [i] + 1 PA (trừ R) + [ing, e] cuối từ',
    rule: 'Có đúng 1 phụ âm ngăn cách trước [e] hoặc [ing] cuối từ → [i] đọc /aɪ/.',
    examples: [
      { word: 'confide', ipa: '/kənˈfaɪd/', highlight: 'fide' },
      { word: 'contrive', ipa: '/kənˈtraɪv/', highlight: 'trive' },
    ],
  },
  {
    id: 'i-ign-ind',
    phoneme: '/aɪ/',
    label: 'Trường hợp (2): [ign, ind] nhấn trọng âm',
    rule: 'Cụm [ign] (g câm) và [ind] khi được nhấn trọng âm đọc /aɪ/.',
    examples: [
      { word: 'consign', ipa: '/kənˈsaɪn/', highlight: 'sign' },
      { word: 'behind', ipa: '/bɪˈhaɪnd/', highlight: 'hind' },
    ],
  },
  {
    id: 'i-other',
    phoneme: '/ɪ/',
    label: 'Trường hợp còn lại: [i] đọc ngắn /ɪ/',
    rule: 'Không rơi vào 2 trường hợp trên (như consider, consist, convince) → [i] đọc /ɪ/.',
    examples: [
      { word: 'consider', ipa: '/kənˈsɪ.də/', highlight: 'si' },
      { word: 'consist', ipa: '/kənˈsɪst/', highlight: 'sist' },
    ],
  },
];

export const B143_MINDMAP: MindmapNode474[] = [
  { step: '1', label: 'Trọng âm', detail: 'Quy luật dấu hiệu [con] ở đầu từ 2 âm tiết → nhấn âm 2 [firm]', tone: 'blue' },
  { step: '2', label: 'Âm [ir]', detail: '[ir] + phụ âm [m] (trừ R) → đọc /ɜː/ → [firm] = /ˈfɜːm/', tone: 'amber' },
  { step: '3', label: 'Âm [c]', detail: '[c] trước [o] → giữ nguyên /k/', tone: 'emerald' },
  { step: '4', label: 'Âm [o]', detail: '[o] trong [con] không nhấn trọng âm → đọc /ə/ → /kənˈfɜːm/', tone: 'slate' },
];

export const B143_DUAL_STRESS_PAIRS: DualStressPair474[] = [
  {
    word: 'convict',
    nounIpa: '/ˈkɒn.vɪkt/',
    verbIpa: '/kənˈvɪkt/',
    meaningNoun: 'tù nhân, người bị kết án',
    meaningVerb: 'kết án, tuyên bố có tội',
  },
  {
    word: 'conflict',
    nounIpa: '/ˈkɒn.flɪkt/',
    verbIpa: '/kənˈflɪkt/',
    meaningNoun: 'cuộc xung đột, mâu thuẫn',
    meaningVerb: 'xung đột, mâu thuẫn với',
  },
  {
    word: 'contact',
    nounIpa: '/ˈkɒn.tækt/',
    verbIpa: '/kənˈtækt/',
    meaningNoun: 'sự liên lạc, đầu mối',
    meaningVerb: 'liên lạc (hoặc /ˈkɒn.tækt/)',
  },
  {
    word: 'conduct',
    nounIpa: '/ˈkɒn.dʌkt/',
    verbIpa: '/kənˈdʌkt/',
    meaningNoun: 'hạnh kiểm, cách cư xử',
    meaningVerb: 'tiến hành, chỉ huy, dẫn truyền',
  },
];

export const B143_PRACTICE_WORDS: PracticeWord474[] = [
  // Bảng ① — Trang 478 (20 từ [con] 2 âm tiết)
  { word: 'constrict', ipa: '/kənˈstrɪkt/', table: 1, soundTag: '/ɪ/', ruleHint: '[con] 2 âm tiết nhấn âm 2; [i] + 2 PA → /ɪ/' },
  { word: 'construct', ipa: '/kənˈstrʌkt/', table: 1, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ct) → /ʌ/' },
  { word: 'construe', ipa: '/kənˈstruː/', table: 1, soundTag: '/uː/', ruleHint: '[ue] sau [r] → /uː/' },
  { word: 'consult', ipa: '/kənˈsʌlt/', table: 1, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (lt) → /ʌ/' },
  { word: 'contend', ipa: '/kənˈtend/', table: 1, soundTag: '/e/', ruleHint: '[e] + 2 PA (nd) → /e/' },
  { word: 'contort', ipa: '/kənˈtɔːt/', table: 1, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'control', ipa: '/kənˈtrəʊl/', table: 1, soundTag: '/əʊ/', ruleHint: 'Nhóm [ol] nhấn trọng âm → /əʊl/' },
  { word: 'contuse', ipa: '/kənˈtjuːz/', table: 1, soundTag: '/juː/', ruleHint: '[u] + 1 PA + [e] → /juː/; [s] giữa 2 NA → /z/' },
  { word: 'convene', ipa: '/kənˈviːn/', table: 1, soundTag: '/iː/', ruleHint: '[e] + 1 PA (n) + [e] → /iː/' },
  { word: 'consign', ipa: '/kənˈsaɪn/', table: 1, soundTag: '/aɪ/', ruleHint: '[ign] nhấn trọng âm → /aɪn/ ([g] câm)' },
  { word: 'consist', ipa: '/kənˈsɪst/', table: 1, soundTag: '/ɪ/', ruleHint: '[i] + 2 PA (st) → /ɪ/' },
  { word: 'confide', ipa: '/kənˈfaɪd/', table: 1, soundTag: '/aɪ/', ruleHint: '[i] + 1 PA (d) + [e] → /aɪ/' },
  { word: 'conform', ipa: '/kənˈfɔːm/', table: 1, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'convex', ipa: '/ˈkɒn.veks/', table: 1, soundTag: '/ɒ/', ruleHint: 'Đuôi [x] thắng [con] → nhấn âm 1 /ˈkɒn.veks/' },
  { word: 'convey', ipa: '/kənˈveɪ/', table: 1, soundTag: '/eɪ/', ruleHint: '[ey] nhấn trọng âm → /eɪ/' },
  { word: 'convince', ipa: '/kənˈvɪns/', table: 1, soundTag: '/ɪ/', ruleHint: '[i] + 2 PA (nc) → /ɪ/; [c]+e → /s/' },
  { word: 'contrive', ipa: '/kənˈtraɪv/', table: 1, soundTag: '/aɪ/', ruleHint: '[i] + 1 PA (v) + [e] → /aɪ/' },
  { word: 'confirm', ipa: '/kənˈfɜːm/', table: 1, soundTag: '/ɜː/', ruleHint: '[ir] + PA (m) → /ɜː/' },
  { word: 'conspire', ipa: '/kənˈspaɪə/', table: 1, soundTag: '/aɪə/', ruleHint: '[ir] + NA [e] → /aɪə/' },
  { word: 'convolve', ipa: '/kənˈvɒlv/', table: 1, soundTag: '/ɒ/', ruleHint: '[o] + 2 PA (lv) → /ɒ/' },

  // Bảng ② — Trang 478 (16 từ [con] + NA + [er/or])
  { word: 'condenser', ipa: '/kənˈden.sə/', table: 2, soundTag: '/e/', ruleHint: '[con]+NA+[er] nhấn âm 2; [e] + 2 PA → /e/' },
  { word: 'confuser', ipa: '/kənˈfjuː.zə/', table: 2, soundTag: '/juː/', ruleHint: '[u] + 1 PA + [er] → /juː/; [s] giữa 2 NA → /z/' },
  { word: 'consider', ipa: '/kənˈsɪ.də/', table: 2, soundTag: '/ɪ/', ruleHint: '[i] không thuộc nhóm /aɪ/ → /ɪ/' },
  { word: 'consumer', ipa: '/kənˈsjuː.mə/', table: 2, soundTag: '/juː/', ruleHint: '[u] + 1 PA + [er] → /juː/' },
  { word: 'container', ipa: '/kənˈteɪ.nə/', table: 2, soundTag: '/eɪ/', ruleHint: '[ai] nhấn trọng âm → /eɪ/' },
  { word: 'contender', ipa: '/kənˈten.də/', table: 2, soundTag: '/e/', ruleHint: '[e] + 2 PA (nd) → /e/' },
  { word: 'controller', ipa: '/kənˈtrəʊ.lə/', table: 2, soundTag: '/əʊ/', ruleHint: 'Gốc control → [o] đọc /əʊ/' },
  { word: 'convener', ipa: '/kənˈviː.nə/', table: 2, soundTag: '/iː/', ruleHint: '[e] + 1 PA + [er] → /iː/' },
  { word: 'converter', ipa: '/kənˈvɜː.tə/', table: 2, soundTag: '/ɜː/', ruleHint: '[er] + PA (t) → /ɜː/' },
  { word: 'confirmer', ipa: '/kənˈfɜː.mə/', table: 2, soundTag: '/ɜː/', ruleHint: '[ir] + PA (m) → /ɜː/' },
  { word: 'consenter', ipa: '/kənˈsen.tə/', table: 2, soundTag: '/e/', ruleHint: '[e] + 2 PA (nt) → /e/' },
  { word: 'concealer', ipa: '/kənˈsiː.lə/', table: 2, soundTag: '/iː/', ruleHint: '[ea] → /iː/; [c]+e → /s/' },
  { word: 'concoctor', ipa: '/kənˈkɒk.tə/', table: 2, soundTag: '/ɒ/', ruleHint: '[o] + 2 PA (ct) → /ɒ/' },
  { word: 'conformer', ipa: '/kənˈfɔː.mə/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'consoler', ipa: '/kənˈsəʊ.lə/', table: 2, soundTag: '/əʊ/', ruleHint: '[o] + 1 PA (l) + [er] → /əʊ/' },
  { word: 'conveyer', ipa: '/kənˈveɪ.ə/', table: 2, soundTag: '/eɪ/', ruleHint: '[ey] nhấn trọng âm → /eɪ/' },
];

// ============================================================================
// CHẶNG 3: TRANG 479–482 — BÀI 144: incurious – illustrious
// ============================================================================

export const B144_IA_IE_IO_IU_BRANCHES: BranchItem474[] = [
  {
    id: 'sgct',
    phoneme: '/ə/',
    label: '1. [s, g, c, t] + [ia, ie, io] → "Sài Gòn City"',
    rule: 'Gặp 4 chữ cái "Sài Gòn City" [s, g, c, t] đứng ngay trước [ia, ie, io], cụm này gộp gọn thành 1 âm /ə/.',
    examples: [
      { word: 'precious', ipa: '/ˈpre.ʃəs/', highlight: 'cious' },
      { word: 'surreptitious', ipa: '/ˌsʌ.rəpˈtɪ.ʃəs/', highlight: 'tious' },
    ],
  },
  {
    id: 'other-pa',
    phoneme: '/i.ə/',
    label: '2. Phụ âm khác + [ia, ie, io, iou]',
    rule: 'Đứng sau các phụ âm ngoài [s, g, c, t] (như r, l, m, d, v…), cụm [ia, ie, io, iou] tách thành 2 âm /i.ə/.',
    examples: [
      { word: 'incurious', ipa: '/ɪnˈkjʊə.ri.əs/', highlight: 'rious' },
      { word: 'illustrious', ipa: '/ɪˈlʌs.tri.əs/', highlight: 'trious' },
    ],
  },
  {
    id: 'iu-always',
    phoneme: '/i.ə/',
    label: '3. Cụm [iu] luôn đọc là /i.ə/',
    rule: 'Riêng cụm [iu] dù đứng sau phụ âm nào vẫn luôn tách đọc 2 âm /i.ə/.',
    examples: [
      { word: 'stadium', ipa: '/ˈsteɪ.di.əm/', highlight: 'dium' },
      { word: 'chromium', ipa: '/ˈkrəʊ.mi.əm/', highlight: 'mium' },
    ],
  },
];

export const B144_MINDMAP: MindmapNode474[] = [
  { step: '1', label: 'Trọng âm', detail: 'Quy luật dấu hiệu [io/iou] → nhấn ngay trước nó là âm [cur]', tone: 'blue' },
  { step: '2', label: 'Âm [ur]', detail: '[ur] + nguyên âm [i] → đọc /jʊə/ → [cur] = /ˈkjʊə/', tone: 'amber' },
  { step: '3', label: 'Âm [c]', detail: '[c] trước [u] → đọc /k/', tone: 'emerald' },
  { step: '4', label: 'Âm [iou]', detail: '[iou] đứng sau [r] (không thuộc [s, g, c, t]) → đọc /i.ə/ → /ɪnˈkjʊə.ri.əs/', tone: 'slate' },
];

export const B144_PRACTICE_WORDS: PracticeWord474[] = [
  // Bảng ① — Trang 481 (20 từ [ur])
  { word: 'blurb', ipa: '/blɜːb/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (b) → /ɜː/' },
  { word: 'blurt', ipa: '/blɜːt/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (t) → /ɜː/' },
  { word: 'burn', ipa: '/bɜːn/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (n) → /ɜː/' },
  { word: 'curve', ipa: '/kɜːv/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (v) → /ɜː/' },
  { word: 'concur', ipa: '/kənˈkɜː/', table: 1, soundTag: '/ɜː/', ruleHint: '[con] 2 âm tiết nhấn âm 2; [ur] cuối từ → /ɜː/' },
  { word: 'curdle', ipa: '/ˈkɜː.dəl/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (d) → /ɜː/; [le] → /əl/' },
  { word: 'cure', ipa: '/kjʊə/', table: 1, soundTag: '/jʊə/', ruleHint: '[ur] + NA [e] → /jʊə/' },
  { word: 'curlier', ipa: '/ˈkɜː.li.ə/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (l) → /ɜː/; [ie] sau [l] → /i.ə/' },
  { word: 'curtsy', ipa: '/ˈkɜːt.si/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (t) → /ɜː/' },
  { word: 'burning', ipa: '/ˈbɜː.nɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (n) → /ɜː/' },
  { word: 'curvy', ipa: '/ˈkɜː.vi/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (v) → /ɜː/' },
  { word: 'demur', ipa: '/dɪˈmɜː/', table: 1, soundTag: '/ɜː/', ruleHint: '[de] 2 âm tiết nhấn âm 2; [ur] cuối từ → /ɜː/' },
  { word: 'bursary', ipa: '/ˈbɜː.sə.ri/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (s) → /ɜː/' },
  { word: 'church', ipa: '/tʃɜːtʃ/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (ch) → /ɜː/' },
  { word: 'burnishing', ipa: '/ˈbɜː.nɪ.ʃɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (n) → /ɜː/' },
  { word: 'churlish', ipa: '/ˈtʃɜː.lɪʃ/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (l) → /ɜː/' },
  { word: 'demure', ipa: '/dɪˈmjʊə/', table: 1, soundTag: '/jʊə/', ruleHint: '[ur] + NA [e] → /jʊə/' },
  { word: 'disburse', ipa: '/dɪsˈbɜːs/', table: 1, soundTag: '/ɜː/', ruleHint: '[dis] nhấn âm 2; [ur] + PA (s) → /ɜː/' },
  { word: 'disturb', ipa: '/dɪˈstɜːb/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (b) → /ɜː/' },
  { word: 'absurd', ipa: '/əbˈsɜːd/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (d) → /ɜː/' },

  // Bảng ② — Trang 481 (20 từ [u/ur] + [le])
  { word: 'fumble', ipa: '/ˈfʌm.bəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (mb) → /ʌ/; [le] → /əl/' },
  { word: 'grumble', ipa: '/ˈɡrʌm.bəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (mb) → /ʌ/' },
  { word: 'huddle', ipa: '/ˈhʌ.dəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (dd) → /ʌ/' },
  { word: 'humble', ipa: '/ˈhʌm.bəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (mb) → /ʌ/' },
  { word: 'rustle', ipa: '/ˈrʌ.səl/', table: 2, soundTag: '/ʌ/', ruleHint: '[stle] câm [t] → /səl/; [u] + 2 PA → /ʌ/' },
  { word: 'scuttle', ipa: '/ˈskʌ.təl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (tt) → /ʌ/' },
  { word: 'shuffle', ipa: '/ˈʃʌ.fəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ff) → /ʌ/' },
  { word: 'uncle', ipa: '/ˈʌŋ.kəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[n] trước /k/ → /ŋ/; [u] + 2 PA → /ʌ/' },
  { word: 'mumble', ipa: '/ˈmʌm.bəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (mb) → /ʌ/' },
  { word: 'nuzzle', ipa: '/ˈnʌ.zəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (zz) → /ʌ/' },
  { word: 'muzzle', ipa: '/ˈmʌ.zəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (zz) → /ʌ/' },
  { word: 'puddle', ipa: '/ˈpʌ.dəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (dd) → /ʌ/' },
  { word: 'purple', ipa: '/ˈpɜː.pəl/', table: 2, soundTag: '/ɜː/', ruleHint: '[ur] + PA (p) → /ɜː/ (nhận ra [r]!)' },
  { word: 'puzzle', ipa: '/ˈpʌ.zəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (zz) → /ʌ/' },
  { word: 'rubble', ipa: '/ˈrʌ.bəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (bb) → /ʌ/' },
  { word: 'supple', ipa: '/ˈsʌ.pəl/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (pp) → /ʌ/' },
  { word: 'ruffle', ipa: '/ˈrʌ.fl̩/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ff) → /ʌ/' },
  { word: 'rumble', ipa: '/ˈrʌm.bl̩/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (mb) → /ʌ/' },
  { word: 'scuffle', ipa: '/ˈskʌ.fl̩/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ff) → /ʌ/' },
  { word: 'shuttle', ipa: '/ˈʃʌ.tl̩/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (tt) → /ʌ/' },

  // Bảng ③ — Trang 482 (28 từ nâng cao [ur] /jʊə/ · /ɜː/ & [le/ible])
  { word: 'curio', ipa: '/ˈkjʊə.ri.əʊ/', table: 3, soundTag: '/jʊə/', ruleHint: 'Nhấn trước [io]: [ur]+NA → /jʊə/' },
  { word: 'adjure', ipa: '/əˈdʒʊə/', table: 3, soundTag: '/ʊə/', ruleHint: '[ur]+NA [e] sau [dʒ] → /ʊə/' },
  { word: 'curious', ipa: '/ˈkjʊə.ri.əs/', table: 3, soundTag: '/jʊə/', ruleHint: '[ur]+NA [i] → /jʊə/; [iou] → /i.ə/' },
  { word: 'durative', ipa: '/ˈdjʊə.rə.tɪv/', table: 3, soundTag: '/jʊə/', ruleHint: '[ur]+NA [a] → /jʊə/ (hoặc /ˈdʒʊə.rə.tɪv/)' },
  { word: 'excursion', ipa: '/ɪkˈskɜː.ʃən/', table: 3, soundTag: '/ɜː/', ruleHint: '[ur]+PA [s] → /ɜː/; [s]+[io] → /ʃə/' },
  { word: 'furious', ipa: '/ˈfjʊə.ri.əs/', table: 3, soundTag: '/jʊə/', ruleHint: '[ur]+NA [i] → /jʊə/; [iou] → /i.ə/' },
  { word: 'incursion', ipa: '/ɪnˈkɜː.ʃən/', table: 3, soundTag: '/ɜː/', ruleHint: '[ur]+PA [s] → /ɜː/' },
  { word: 'injurious', ipa: '/ɪnˈdʒʊə.ri.əs/', table: 3, soundTag: '/ʊə/', ruleHint: '[ur]+NA [i] sau [j]=/dʒ/ → /ʊə/' },
  { word: 'suburbia', ipa: '/səˈbɜː.bi.ə/', table: 3, soundTag: '/ɜː/', ruleHint: 'Nhấn trước [ia]: [ur]+PA [b] → /ɜː/' },
  { word: 'luxurious', ipa: '/lʌɡˈzjʊə.ri.əs/', table: 3, soundTag: '/jʊə/', ruleHint: '[x] trước nguyên âm nhấn → /ɡz/; [ur]+NA → /jʊə/' },
  { word: 'penurious', ipa: '/pɪˈnjʊə.ri.əs/', table: 3, soundTag: '/jʊə/', ruleHint: '[ur]+NA [i] → /jʊə/' },
  { word: 'spurious', ipa: '/ˈspjʊə.ri.əs/', table: 3, soundTag: '/jʊə/', ruleHint: '[ur]+NA [i] → /jʊə/' },
  { word: 'surreptitious', ipa: '/ˌsʌ.rəpˈtɪ.ʃəs/', table: 3, soundTag: '/ʌ/', ruleHint: 'Bẫy [rr] kép: [u]+[rr] → /ʌ/; [t]+[iou] → /ʃə/' },
  { word: 'usurious', ipa: '/juːˈzjʊə.ri.əs/', table: 3, soundTag: '/jʊə/', ruleHint: '[ur]+NA [i] → /jʊə/' },
  { word: 'infuriate', ipa: '/ɪnˈfjʊə.ri.eɪt/', table: 3, soundTag: '/jʊə/', ruleHint: 'Nhấn trước [ia]: [ur]+NA → /jʊə/' },
  { word: 'absurdity', ipa: '/əbˈsɜː.dɪ.ti/', table: 3, soundTag: '/ɜː/', ruleHint: 'Nhấn trước [ty] cách 1 âm: [ur]+PA → /ɜː/' },
  { word: 'struggle', ipa: '/ˈstrʌ.ɡəl/', table: 3, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (gg) → /ʌ/' },
  { word: 'subtle', ipa: '/ˈsʌ.təl/', table: 3, soundTag: '/ʌ/', ruleHint: 'Âm [b] câm trong subtle; [u] → /ʌ/' },
  { word: 'suckle', ipa: '/ˈsʌ.kəl/', table: 3, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ck) → /ʌ/' },
  { word: 'snuffle', ipa: '/ˈsnʌ.fəl/', table: 3, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ff) → /ʌ/' },
  { word: 'snuggle', ipa: '/ˈsnʌ.ɡl̩/', table: 3, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (gg) → /ʌ/' },
  { word: 'stubble', ipa: '/ˈstʌ.bl̩/', table: 3, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (bb) → /ʌ/' },
  { word: 'stumble', ipa: '/ˈstʌm.bl̩/', table: 3, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (mb) → /ʌ/' },
  { word: 'turtle', ipa: '/ˈtɜː.tl̩/', table: 3, soundTag: '/ɜː/', ruleHint: '[ur] + PA (t) → /ɜː/' },
  { word: 'combustible', ipa: '/kəmˈbʌs.tə.bl̩/', table: 3, soundTag: '/ʌ/', ruleHint: 'Trước [ible] có 2 PA (st) → nhấn [bus] /ʌ/' },
  { word: 'corruptible', ipa: '/kəˈrʌp.tə.bl̩/', table: 3, soundTag: '/ʌ/', ruleHint: 'Trước [ible] có 2 PA (pt) → nhấn [rup] /ʌ/' },
  { word: 'deducible', ipa: '/dɪˈdjuː.sɪ.bl̩/', table: 3, soundTag: '/juː/', ruleHint: '[u] + 1 PA (c) + [ible] → /juː/' },
  { word: 'curiosity', ipa: '/ˌkjʊə.riˈɒ.sɪ.ti/', table: 3, soundTag: '/jʊə/', ruleHint: 'Trọng âm phụ (,) rơi vào [cur] → /ˌkjʊə/' },
];

// ============================================================================
// CHẶNG 4: TRANG 483–485 — BÀI 145: scholastic – psycho
// ============================================================================

export const B145_CH_BRANCHES: BranchItem474[] = [
  {
    id: 'ch-tf',
    phoneme: '/tʃ/',
    label: '1. Âm /tʃ/ (Quy luật chung)',
    rule: 'Đa số từ tiếng Anh phổ thông, [ch] đọc là /tʃ/ (như church, chair, artichoke).',
    examples: [
      { word: 'church', ipa: '/tʃɜːtʃ/', highlight: 'ch' },
      { word: 'artichoke', ipa: '/ˈɑː.tɪ.tʃəʊk/', highlight: 'choke' },
    ],
  },
  {
    id: 'ch-k',
    phoneme: '/k/',
    label: '2. Âm /k/ (Từ gốc Hy Lạp — 4 dấu hiệu vàng)',
    rule: 'Nhận diện nhanh qua 4 mẫu: ① [y]+[ch], ② [arch], ③ [chr], ④ [sch] → [ch] đọc /k/!',
    examples: [
      { word: 'psycho', ipa: '/ˈsaɪ.kəʊ/', highlight: 'y+ch' },
      { word: 'architect', ipa: '/ˈɑː.kɪ.tekt/', highlight: 'arch' },
      { word: 'chrome', ipa: '/krəʊm/', highlight: 'chr' },
      { word: 'scholastic', ipa: '/skəˈlæs.tɪk/', highlight: 'sch' },
    ],
  },
  {
    id: 'ch-sh',
    phoneme: '/ʃ/',
    label: '3. Âm /ʃ/ (Một số từ gốc Pháp)',
    rule: 'Các từ vay mượn từ tiếng Pháp (như chef, machine, brochure, Chicago) đọc [ch] là /ʃ/.',
    examples: [
      { word: 'Chicago', ipa: '/ʃɪˈkɑː.ɡəʊ/', highlight: 'Chi' },
      { word: 'machine', ipa: '/məˈʃiːn/', highlight: 'chine' },
    ],
  },
];

export const B145_CH_K_PATTERNS: { num: string; pattern: string; sample: string; ipa: string }[] = [
  { num: '1', pattern: '[y] + [ch]', sample: 'psycho, psychic, psychology', ipa: '/k/' },
  { num: '2', pattern: '[arch]', sample: 'architect, anarchy, anarchic', ipa: '/k/' },
  { num: '3', pattern: '[chr]', sample: 'chrome, chronic, chromium, synchronise', ipa: '/k/' },
  { num: '4', pattern: '[sch]', sample: 'school, scheme, scholar, scholastic', ipa: '/k/' },
];

export const B145_MINDMAP: MindmapNode474[] = [
  { step: '1', label: 'Trọng âm', detail: 'Đuôi [ic] → trọng âm rơi ngay trước nó là âm [las]', tone: 'blue' },
  { step: '2', label: 'Âm [a]', detail: '[a] không thuộc nhóm /eɪ/ → đọc /æ/ → [las] = /ˈlæs/', tone: 'amber' },
  { step: '3', label: 'Âm [ch]', detail: 'Cụm [sch] (Quy luật 4) → [ch] đọc /k/ → [scho] = /skə/', tone: 'emerald' },
  { step: '4', label: 'Âm [ic]', detail: 'Đuôi [ic] không nhấn đọc /ɪk/ → /skəˈlæs.tɪk/', tone: 'slate' },
];

export const B145_PRACTICE_WORDS: PracticeWord474[] = [
  // Bảng ① — Trang 485 (20 từ)
  { word: 'ache', ipa: '/eɪk/', table: 1, soundTag: '/k/', ruleHint: 'Từ gốc Hy Lạp: [ch] → /k/; [a]+1 PA+[e] → /eɪ/' },
  { word: 'echo', ipa: '/ˈe.kəʊ/', table: 1, soundTag: '/k/', ruleHint: 'Nhấn trước [o]: [e] → /e/; [ch] → /k/' },
  { word: 'tech', ipa: '/tek/', table: 1, soundTag: '/k/', ruleHint: 'Viết tắt technology: [ch] → /k/' },
  { word: 'school', ipa: '/skuːl/', table: 1, soundTag: '/k/', ruleHint: 'Mẫu 4 [sch] → /sk/' },
  { word: 'epoch', ipa: '/ˈiː.pɒk/', table: 1, soundTag: '/k/', ruleHint: 'Gốc Hy Lạp: [ch] cuối từ → /k/' },
  { word: 'psychic', ipa: '/ˈsaɪ.kɪk/', table: 1, soundTag: '/k/', ruleHint: 'Mẫu 1 [y]+[ch] → /k/; [psy] → /saɪ/' },
  { word: 'scheme', ipa: '/skiːm/', table: 1, soundTag: '/k/', ruleHint: 'Mẫu 4 [sch] → /sk/; [e]+1 PA+[e] → /iː/' },
  { word: 'scholar', ipa: '/ˈskɒ.lə/', table: 1, soundTag: '/k/', ruleHint: 'Mẫu 4 [sch] → /sk/' },
  { word: 'schema', ipa: '/ˈskiː.mə/', table: 1, soundTag: '/k/', ruleHint: 'Mẫu 4 [sch] → /sk/; [e] → /iː/' },
  { word: 'chrome', ipa: '/krəʊm/', table: 1, soundTag: '/k/', ruleHint: 'Mẫu 3 [chr] → /kr/' },
  { word: 'chaos', ipa: '/ˈkeɪ.ɒs/', table: 1, soundTag: '/k/', ruleHint: 'Gốc Hy Lạp: [ch] → /k/; [a]+NA → /eɪ/' },
  { word: 'chorus', ipa: '/ˈkɔː.rəs/', table: 1, soundTag: '/k/', ruleHint: 'Gốc Hy Lạp: [ch] → /k/; [or] → /ɔː/' },
  { word: 'chaotic', ipa: '/keɪˈɒ.tɪk/', table: 1, soundTag: '/k/', ruleHint: 'Nhấn trước [ic] là [o] → /ɒ/; [ch] → /k/' },
  { word: 'anchor', ipa: '/ˈæŋ.kə/', table: 1, soundTag: '/k/', ruleHint: '[ch] → /k/ nên [n] trước /k/ đọc /ŋ/' },
  { word: 'chronic', ipa: '/ˈkrɒ.nɪk/', table: 1, soundTag: '/k/', ruleHint: 'Mẫu 3 [chr] → /kr/; nhấn trước [ic]' },
  { word: 'stomach', ipa: '/ˈstʌ.mək/', table: 1, soundTag: '/k/', ruleHint: 'Gốc Hy Lạp: [ch] → /k/; [o] → /ʌ/' },
  { word: 'scheming', ipa: '/ˈskiː.mɪŋ/', table: 1, soundTag: '/k/', ruleHint: 'Mẫu 4 [sch] → /sk/' },
  { word: 'chemical', ipa: '/ˈke.mɪ.kəl/', table: 1, soundTag: '/k/', ruleHint: 'Gốc Hy Lạp: [ch] → /k/; nhấn cách [al] 1 âm' },
  { word: 'headache', ipa: '/ˈhe.deɪk/', table: 1, soundTag: '/k/', ruleHint: 'Ghép head + ache ([ch] → /k/)' },
  { word: 'technique', ipa: '/tekˈniːk/', table: 1, soundTag: '/k/', ruleHint: '[ch] → /k/; đuôi [ique] nhấn chính nó /ˈniːk/' },

  // Bảng ② — Trang 485 (20 từ)
  { word: 'chemistry', ipa: '/ˈke.mɪs.tri/', table: 2, soundTag: '/k/', ruleHint: 'Gốc Hy Lạp: [ch] → /k/' },
  { word: 'architect', ipa: '/ˈɑː.kɪ.tekt/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 2 [arch] → /ɑːk/' },
  { word: 'anarchy', ipa: '/ˈæ.nə.ki/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 2 [arch] → /k/; đuôi [y] 3 âm tiết nhấn âm 1' },
  { word: 'artichoke', ipa: '/ˈɑː.tɪ.tʃəʊk/', table: 2, soundTag: '/tʃ/', ruleHint: 'Cảnh giác! Không phải [arch], [ch] đọc /tʃ/ bình thường' },
  { word: 'epochal', ipa: '/ˈe.pɒ.kəl/', table: 2, soundTag: '/k/', ruleHint: 'Gốc epoch: [ch] → /k/' },
  { word: 'character', ipa: '/ˈkæ.rɪk.tə/', table: 2, soundTag: '/k/', ruleHint: 'Gốc Hy Lạp: [ch] → /k/' },
  { word: 'anarchic', ipa: '/æˈnɑː.kɪk/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 2 [arch] → /k/; nhấn ngay trước [ic]' },
  { word: 'scholarship', ipa: '/ˈskɒ.lə.ʃɪp/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 4 [sch] → /sk/' },
  { word: 'psychology', ipa: '/saɪˈkɒ.lə.dʒi/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 1 [y]+[ch] → /k/; [psy] → /saɪ/; nhấn trước [logy]' },
  { word: 'chromium', ipa: '/ˈkrəʊ.mi.əm/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 3 [chr] → /kr/; nhấn trước [iu]' },
  { word: 'scholastic', ipa: '/skəˈlæs.tɪk/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 4 [sch] → /sk/; nhấn ngay trước [ic]' },
  { word: 'sepulchral', ipa: '/sɪˈpʌl.krəl/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 3 [chr] → /kr/' },
  { word: 'synchronise', ipa: '/ˈsɪŋ.krə.naɪz/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 3 [chr] → /kr/; [n] trước /k/ → /ŋ/' },
  { word: 'synchronous', ipa: '/ˈsɪŋ.krə.nəs/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 3 [chr] → /kr/; [n] trước /k/ → /ŋ/' },
  { word: 'psychiatric', ipa: '/ˌsaɪ.kiˈæ.trɪk/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 1 [y]+[ch] → /k/; nhấn ngay trước [ic]' },
  { word: 'psychiatry', ipa: '/saɪˈkaɪə.tri/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 1 [y]+[ch] → /k/; [psy] → /saɪ/' },
  { word: 'technical', ipa: '/ˈtek.nɪ.kəl/', table: 2, soundTag: '/k/', ruleHint: 'Gốc Hy Lạp: [ch] → /k/' },
  { word: 'technician', ipa: '/tekˈnɪ.ʃən/', table: 2, soundTag: '/k/', ruleHint: 'Nhấn trước [ia]: [ch] → /k/; [c]+[ia] → /ʃə/' },
  { word: 'technology', ipa: '/tekˈnɒ.lə.dʒi/', table: 2, soundTag: '/k/', ruleHint: 'Nhấn trước [logy]: [ch] → /k/' },
  { word: 'schematic', ipa: '/skɪˈmæ.tɪk/', table: 2, soundTag: '/k/', ruleHint: 'Mẫu 4 [sch] → /sk/; nhấn ngay trước [ic]' },
];

// ============================================================================
// CHẶNG 5: TRANG 486–488 — BÀI 146: conserving – consorting
// ============================================================================

export const B146_CONSONANT_S_BRANCHES: BranchItem474[] = [
  {
    id: 's-sh',
    phoneme: '/ʃ/',
    label: '1. Phụ âm + [s] + [u, ia, io]',
    rule: 'Trước [s] là phụ âm, sau [s] là [u, ia, io] → đọc âm gió mạnh /ʃ/.',
    examples: [
      { word: 'excursion', ipa: '/ɪkˈskɜː.ʃən/', highlight: 'rsion' },
      { word: 'ensure', ipa: '/ɪnˈʃʊə/', highlight: 'nsure' },
    ],
  },
  {
    id: 's-zh',
    phoneme: '/ʒ/',
    label: '2. Nguyên âm + [s] + [u, ia, io]',
    rule: 'Trước [s] là nguyên âm, sau [s] là [u, ia, io] → rung dây thanh đọc /ʒ/.',
    examples: [
      { word: 'vision', ipa: '/ˈvɪ.ʒən/', highlight: 'ision' },
      { word: 'measure', ipa: '/ˈme.ʒə/', highlight: 'easure' },
    ],
  },
  {
    id: 's-z',
    phoneme: '/z/',
    label: '3. [s] đứng giữa 2 nguyên âm',
    rule: 'Không thuộc nhánh 2 mà [s] kẹp giữa 2 nguyên âm (như confusing) → đọc /z/.',
    examples: [
      { word: 'confusing', ipa: '/kənˈfjuː.zɪŋ/', highlight: 'using' },
      { word: 'usurious', ipa: '/juːˈzjʊə.ri.əs/', highlight: 'usu' },
    ],
  },
  {
    id: 's-s',
    phoneme: '/s/',
    label: '4. Trường hợp còn lại → đọc /s/',
    rule: 'Trong conserving và consorting, trước [s] là phụ âm [n] và sau là [e, o] → đọc /s/.',
    examples: [
      { word: 'conserving', ipa: '/kənˈsɜː.vɪŋ/', highlight: 'ser' },
      { word: 'consorting', ipa: '/kənˈsɔː.tɪŋ/', highlight: 'sor' },
    ],
  },
];

export const B146_MINDMAP: MindmapNode474[] = [
  { step: '1', label: 'Trọng âm', detail: 'Mẫu [con] + NA + [ing] (3 âm tiết) → nhấn âm tiết thứ 2 [ser]', tone: 'blue' },
  { step: '2', label: 'Âm [er]', detail: '[er] + phụ âm [v] (trừ R) → đọc /ɜː/ → [ser] = /ˈsɜː/', tone: 'amber' },
  { step: '3', label: 'Âm [ng]', detail: 'Cụm [ng] ở cuối [ing] luôn đọc /ŋ/ → [ving] = /vɪŋ/', tone: 'emerald' },
  { step: '4', label: 'Âm [con]', detail: '[con] không nhấn trọng âm đọc /kən/ → /kənˈsɜː.vɪŋ/', tone: 'slate' },
];

export const B146_PRACTICE_WORDS: PracticeWord474[] = [
  // Bảng ① — Trang 488 (20 từ nhóm [e, er, ea, ei])
  { word: 'conceding', ipa: '/kənˈsiː.dɪŋ/', table: 1, soundTag: '/iː/', ruleHint: '[e] + 1 PA (d) + [ing] → /iː/' },
  { word: 'concerting', ipa: '/kənˈsɜː.tɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: '[er] + PA (t) → /ɜː/' },
  { word: 'confessing', ipa: '/kənˈfe.sɪŋ/', table: 1, soundTag: '/e/', ruleHint: '[e] + 2 PA (ss) → /e/' },
  { word: 'condemning', ipa: '/kənˈde.mɪŋ/', table: 1, soundTag: '/e/', ruleHint: '[e] + 2 PA (mn, [n] câm) → /e/' },
  { word: 'condensing', ipa: '/kənˈden.sɪŋ/', table: 1, soundTag: '/e/', ruleHint: '[e] + 2 PA (ns) → /e/' },
  { word: 'congesting', ipa: '/kənˈdʒes.tɪŋ/', table: 1, soundTag: '/e/', ruleHint: '[g]+e → /dʒ/; [e] + 2 PA (st) → /e/' },
  { word: 'connecting', ipa: '/kəˈnek.tɪŋ/', table: 1, soundTag: '/e/', ruleHint: '[e] + 2 PA (ct) → /e/' },
  { word: 'concealing', ipa: '/kənˈsiː.lɪŋ/', table: 1, soundTag: '/iː/', ruleHint: '[ea] → /iː/; [c]+e → /s/' },
  { word: 'consenting', ipa: '/kənˈsen.tɪŋ/', table: 1, soundTag: '/e/', ruleHint: '[e] + 2 PA (nt) → /e/' },
  { word: 'conserving', ipa: '/kənˈsɜː.vɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: '[er] + PA (v) → /ɜː/' },
  { word: 'contending', ipa: '/kənˈten.dɪŋ/', table: 1, soundTag: '/e/', ruleHint: '[e] + 2 PA (nd) → /e/' },
  { word: 'contesting', ipa: '/kənˈtes.tɪŋ/', table: 1, soundTag: '/e/', ruleHint: '[e] + 2 PA (st) → /e/' },
  { word: 'contenting', ipa: '/kənˈten.tɪŋ/', table: 1, soundTag: '/e/', ruleHint: '[e] + 2 PA (nt) → /e/' },
  { word: 'conversing', ipa: '/kənˈvɜː.sɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: '[er] + PA (s) → /ɜː/' },
  { word: 'convening', ipa: '/kənˈviː.nɪŋ/', table: 1, soundTag: '/iː/', ruleHint: '[e] + 1 PA (n) + [ing] → /iː/' },
  { word: 'converging', ipa: '/kənˈvɜː.dʒɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: '[er] + PA (g) → /ɜː/; [g]+i → /dʒ/' },
  { word: 'converting', ipa: '/kənˈvɜː.tɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: '[er] + PA (t) → /ɜː/' },
  { word: 'conceiving', ipa: '/kənˈsiː.vɪŋ/', table: 1, soundTag: '/iː/', ruleHint: '[ei] sau [c] → /iː/' },
  { word: 'congealing', ipa: '/kənˈdʒiː.lɪŋ/', table: 1, soundTag: '/iː/', ruleHint: '[g]+e → /dʒ/; [ea] → /iː/' },
  { word: 'concerning', ipa: '/kənˈsɜː.nɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: '[er] + PA (n) → /ɜː/; [c]+e → /s/' },

  // Bảng ② — Trang 488 (20 từ nhóm [u, o, or, ir, i])
  { word: 'concluding', ipa: '/kənˈkluː.dɪŋ/', table: 2, soundTag: '/uː/', ruleHint: '[u] sau [l] + 1 PA + [ing] → /uː/' },
  { word: 'conducting', ipa: '/kənˈdʌk.tɪŋ/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ct) → /ʌ/' },
  { word: 'consulting', ipa: '/kənˈsʌl.tɪŋ/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (lt) → /ʌ/' },
  { word: 'confusing', ipa: '/kənˈfjuː.zɪŋ/', table: 2, soundTag: '/juː/', ruleHint: '[u] + 1 PA + [ing] → /juː/; [s] giữa 2 NA → /z/' },
  { word: 'constructing', ipa: '/kənˈstrʌk.tɪŋ/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ct) → /ʌ/' },
  { word: 'construing', ipa: '/kənˈstruː.ɪŋ/', table: 2, soundTag: '/uː/', ruleHint: '[u] sau [r] + NA → /uː/' },
  { word: 'conforming', ipa: '/kənˈfɔː.mɪŋ/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'consuming', ipa: '/kənˈsjuː.mɪŋ/', table: 2, soundTag: '/juː/', ruleHint: '[u] + 1 PA (m) + [ing] → /juː/' },
  { word: 'condoning', ipa: '/kənˈdəʊ.nɪŋ/', table: 2, soundTag: '/əʊ/', ruleHint: '[o] + 1 PA (n) + [ing] → /əʊ/' },
  { word: 'concocting', ipa: '/kənˈkɒk.tɪŋ/', table: 2, soundTag: '/ɒ/', ruleHint: '[o] + 2 PA (ct) → /ɒ/' },
  { word: 'contorting', ipa: '/kənˈtɔː.tɪŋ/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'connoting', ipa: '/kɒˈnəʊ.tɪŋ/', table: 2, soundTag: '/əʊ/', ruleHint: '[o] + 1 PA (t) + [ing] → /əʊ/' },
  { word: 'consoling', ipa: '/kənˈsəʊ.lɪŋ/', table: 2, soundTag: '/əʊ/', ruleHint: '[o] + 1 PA (l) + [ing] → /əʊ/' },
  { word: 'consorting', ipa: '/kənˈsɔː.tɪŋ/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'confirming', ipa: '/kənˈfɜː.mɪŋ/', table: 2, soundTag: '/ɜː/', ruleHint: '[ir] + PA (m) → /ɜː/' },
  { word: 'controlling', ipa: '/kənˈtrəʊ.lɪŋ/', table: 2, soundTag: '/əʊ/', ruleHint: 'Gốc control: [o] → /əʊ/' },
  { word: 'convulsing', ipa: '/kənˈvʌl.sɪŋ/', table: 2, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ls) → /ʌ/' },
  { word: 'conspiring', ipa: '/kənˈspaɪə.rɪŋ/', table: 2, soundTag: '/aɪə/', ruleHint: '[ir] + NA [i] → /aɪə/' },
  { word: 'constricting', ipa: '/kənˈstrɪk.tɪŋ/', table: 2, soundTag: '/ɪ/', ruleHint: '[i] + 2 PA (ct) → /ɪ/' },
  { word: 'contriving', ipa: '/kənˈtraɪ.vɪŋ/', table: 2, soundTag: '/aɪ/', ruleHint: '[i] + 1 PA (v) + [ing] → /aɪ/' },
];

// ============================================================================
// CHẶNG 6: TRANG 489–492 — BÀI 147: flamenco – concerto
// ============================================================================

export const B147_FINAL_O_VOWELS: {
  letter: string;
  rule: string;
  example: string;
  ipa: string;
}[] = [
  { letter: '[a]', rule: 'Đọc là /æ/', example: 'macro, mango, fiasco', ipa: '/æ/' },
  { letter: '[e]', rule: 'Đọc là /e/', example: 'flamenco, metro, espresso', ipa: '/e/' },
  { letter: '[i]', rule: '/iː/ nếu [i]+1 PA+[o] · /ɪ/ ở trường hợp còn lại', example: 'casino /iː/ vs disco /ɪ/', ipa: '/iː/ · /ɪ/' },
  { letter: '[o]', rule: '/əʊ/ nếu [o]+1 PA+[o] · /ɒ/ ở trường hợp còn lại', example: 'solo /əʊ/ vs bronco /ɒ/', ipa: '/əʊ/ · /ɒ/' },
  { letter: '[u]', rule: 'Đọc theo quy luật chung của [u] (/uː, juː, ʌ/)', example: 'judo /uː/ vs jumbo /ʌ/', ipa: '/uː/ · /ʌ/' },
];

export const B147_CONSONANT_N_BRANCHES: BranchItem474[] = [
  {
    id: 'n-k-letter',
    phoneme: '/ŋ/',
    label: '1. [n] + chữ [k] trên mặt chữ',
    rule: 'Thấy [nk] viết liền → [n] đổi thành âm mũi /ŋ/.',
    examples: [{ word: 'bank', ipa: '/bæŋk/', highlight: 'nk' }],
  },
  {
    id: 'n-gk-phoneme',
    phoneme: '/ŋ/',
    label: '2. [n] + âm /ɡ, k/ trong phiên âm',
    rule: 'Trong flamenco, [c] đọc /k/ → [n] đứng trước /k/ cũng đổi thành /ŋ/!',
    examples: [
      { word: 'flamenco', ipa: '/fləˈmeŋ.kəʊ/', highlight: 'nc' },
      { word: 'mango', ipa: '/ˈmæŋ.ɡəʊ/', highlight: 'ng' },
    ],
  },
  {
    id: 'n-other',
    phoneme: '/n/',
    label: '3. Trường hợp còn lại',
    rule: 'Không đứng trước /ɡ, k/ → giữ nguyên âm /n/.',
    examples: [
      { word: 'casino', ipa: '/kəˈsiː.nəʊ/', highlight: 'no' },
      { word: 'inferno', ipa: '/ɪnˈfɜː.nəʊ/', highlight: 'no' },
    ],
  },
];

export const B147_CONSONANT_C_BRANCHES: BranchItem474[] = [
  {
    id: 'c-sh',
    phoneme: '/ʃ/',
    label: '1. [c] + [ia, ie, io]',
    rule: '[c] thuộc nhóm "Sài Gòn City" trước [ia, ie, io] → đọc /ʃ/.',
    examples: [{ word: 'special', ipa: '/ˈspe.ʃəl/', highlight: 'cial' }],
  },
  {
    id: 'c-s',
    phoneme: '/s/',
    label: '2. [c] + [e, i, y]',
    rule: 'Từ tiếng Anh thông thường có [c] trước [e, i, y] → đọc /s/.',
    examples: [{ word: 'cinema', ipa: '/ˈsɪ.nə.mə/', highlight: 'ci' }],
  },
  {
    id: 'c-k',
    phoneme: '/k/',
    label: '3. Trường hợp còn lại',
    rule: '[c] trước [a, o, u] hoặc phụ âm → đọc /k/.',
    examples: [
      { word: 'flamenco', ipa: '/fləˈmeŋ.kəʊ/', highlight: 'co' },
      { word: 'cargo', ipa: '/ˈkɑː.ɡəʊ/', highlight: 'ca' },
    ],
  },
  {
    id: 'c-ch-italian',
    phoneme: '/tʃ/',
    label: '4. Một số từ gốc tiếng Ý (Italian)',
    rule: 'Trong các từ âm nhạc/ẩm thực gốc Ý, [c/cc] trước [e, i] đọc /tʃ/ (concerto, cello, cappuccino)!',
    examples: [
      { word: 'concerto', ipa: '/kənˈtʃɜː.təʊ/', highlight: 'cer' },
      { word: 'cello', ipa: '/ˈtʃe.ləʊ/', highlight: 'ce' },
      { word: 'cappuccino', ipa: '/ˌkæ.pʊˈtʃiː.nəʊ/', highlight: 'cci' },
    ],
  },
];

export const B147_MINDMAP: MindmapNode474[] = [
  { step: '1', label: 'Trọng âm', detail: 'Dấu hiệu [o] ở cuối từ → trọng âm rơi ngay trước [o] là [cer]', tone: 'blue' },
  { step: '2', label: 'Âm [er]', detail: '[er] + phụ âm [t] (trừ R) → đọc /ɜː/', tone: 'amber' },
  { step: '3', label: 'Âm [ce]', detail: 'Từ gốc tiếng Ý → [c] đọc /tʃ/ → [cer] = /ˈtʃɜː/', tone: 'emerald' },
  { step: '4', label: 'Âm [to]', detail: '[o] đứng cuối luôn đọc /əʊ/ → /kənˈtʃɜː.təʊ/', tone: 'slate' },
];

export const B147_PRACTICE_WORDS: PracticeWord474[] = [
  // Bảng ① — Trang 491 (20 từ)
  { word: 'jingo', ipa: '/ˈdʒɪŋ.ɡəʊ/', table: 1, soundTag: '/ɪ/', ruleHint: '[i]+2 PA → /ɪ/; [n] trước /ɡ/ → /ŋ/' },
  { word: 'judo', ipa: '/ˈdʒuː.dəʊ/', table: 1, soundTag: '/uː/', ruleHint: '[u] sau [j] + 1 PA + [o] → /uː/' },
  { word: 'jumbo', ipa: '/ˈdʒʌm.bəʊ/', table: 1, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (mb) → /ʌ/' },
  { word: 'juno', ipa: '/ˈdʒuː.nəʊ/', table: 1, soundTag: '/uː/', ruleHint: '[u] sau [j] + 1 PA + [o] → /uː/' },
  { word: 'largo', ipa: '/ˈlɑː.ɡəʊ/', table: 1, soundTag: '/ɑː/', ruleHint: '[ar] + PA (g) → /ɑː/' },
  { word: 'macro', ipa: '/ˈmæ.krəʊ/', table: 1, soundTag: '/æ/', ruleHint: 'Đuôi [o]: [a] đọc /æ/' },
  { word: 'mango', ipa: '/ˈmæŋ.ɡəʊ/', table: 1, soundTag: '/æ/', ruleHint: 'Đuôi [o]: [a] → /æ/; [n] trước /ɡ/ → /ŋ/' },
  { word: 'intro', ipa: '/ˈɪn.trəʊ/', table: 1, soundTag: '/ɪ/', ruleHint: '[i] + 3 PA (ntr) → /ɪ/' },
  { word: 'metro', ipa: '/ˈme.trəʊ/', table: 1, soundTag: '/e/', ruleHint: 'Đuôi [o]: [e] đọc /e/' },
  { word: 'micro', ipa: '/ˈmaɪ.krəʊ/', table: 1, soundTag: '/aɪ/', ruleHint: 'Tiền tố [mi] gốc Hy Lạp → /maɪ/' },
  { word: 'gusto', ipa: '/ˈɡʌs.təʊ/', table: 1, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (st) → /ʌ/' },
  { word: 'hello', ipa: '/ˈhe.ləʊ/', table: 1, soundTag: '/e/', ruleHint: '[e] đọc /e/; [o] cuối → /əʊ/ (hoặc nhấn âm 2)' },
  { word: 'hydro', ipa: '/ˈhaɪ.drəʊ/', table: 1, soundTag: '/aɪ/', ruleHint: '[y] + cụm [dr] → /aɪ/' },
  { word: 'hero', ipa: '/ˈhɪə.rəʊ/', table: 1, soundTag: '/ɪə/', ruleHint: '[er] + NA [o] → /ɪə/' },
  { word: 'Euro', ipa: '/ˈjʊə.rəʊ/', table: 1, soundTag: '/jʊə/', ruleHint: '[eur] + NA [o] → /jʊə/' },
  { word: 'cello', ipa: '/ˈtʃe.ləʊ/', table: 1, soundTag: '/e/', ruleHint: 'Gốc Ý: [c]+e → /tʃ/; [e] → /e/' },
  { word: 'cargo', ipa: '/ˈkɑː.ɡəʊ/', table: 1, soundTag: '/ɑː/', ruleHint: '[ar] + PA (g) → /ɑː/' },
  { word: 'demo', ipa: '/ˈde.məʊ/', table: 1, soundTag: '/e/', ruleHint: 'Đuôi [o]: [e] đọc /e/' },
  { word: 'disco', ipa: '/ˈdɪs.kəʊ/', table: 1, soundTag: '/ɪ/', ruleHint: '[i] + 2 PA (sc) → /ɪ/' },
  { word: 'echo', ipa: '/ˈe.kəʊ/', table: 1, soundTag: '/e/', ruleHint: 'Đuôi [o]: [e] → /e/; [ch] → /k/' },

  // Bảng ② — Trang 492 (20 từ)
  { word: 'ergo', ipa: '/ˈɜː.ɡəʊ/', table: 2, soundTag: '/ɜː/', ruleHint: '[er] + PA (g) → /ɜː/' },
  { word: 'expo', ipa: '/ˈeks.pəʊ/', table: 2, soundTag: '/e/', ruleHint: '[e] → /e/; [x] trước PA → /ks/' },
  { word: 'bingo', ipa: '/ˈbɪŋ.ɡəʊ/', table: 2, soundTag: '/ɪ/', ruleHint: '[i] + 2 PA → /ɪ/; [n] trước /ɡ/ → /ŋ/' },
  { word: 'fresco', ipa: '/ˈfres.kəʊ/', table: 2, soundTag: '/e/', ruleHint: 'Đuôi [o]: [e] đọc /e/' },
  { word: 'bolero', ipa: '/bəˈlɪə.rəʊ/', table: 2, soundTag: '/ɪə/', ruleHint: 'Nhấn trước [o]: [er]+NA → /ɪə/ (hoặc /eə/)' },
  { word: 'merino', ipa: '/məˈriː.nəʊ/', table: 2, soundTag: '/iː/', ruleHint: '[i] + 1 PA (n) + [o] → /iː/' },
  { word: 'Chicago', ipa: '/ʃɪˈkɑː.ɡəʊ/', table: 2, soundTag: '/ɑː/', ruleHint: 'Gốc Pháp/Mỹ: [ch] → /ʃ/; nhấn trước [o]' },
  { word: 'falsetto', ipa: '/fɔːlˈse.təʊ/', table: 2, soundTag: '/e/', ruleHint: '[al]+PA → /ɔːl/; nhấn trước [o]: [e] → /e/' },
  { word: 'casino', ipa: '/kəˈsiː.nəʊ/', table: 2, soundTag: '/iː/', ruleHint: '[i] + 1 PA (n) + [o] → /iː/' },
  { word: 'embargo', ipa: '/emˈbɑː.ɡəʊ/', table: 2, soundTag: '/ɑː/', ruleHint: 'Nhấn trước [o]: [ar]+PA → /ɑː/' },
  { word: 'commando', ipa: '/kəˈmæn.dəʊ/', table: 2, soundTag: '/æ/', ruleHint: 'Nhấn trước [o]: [a] → /æ/' },
  { word: 'fiasco', ipa: '/fiˈæ.skəʊ/', table: 2, soundTag: '/æ/', ruleHint: 'Nhấn trước [o]: [a] → /æ/' },
  { word: 'electro', ipa: '/ɪˈlek.trəʊ/', table: 2, soundTag: '/e/', ruleHint: 'Nhấn trước [o]: [e] → /e/' },
  { word: 'libido', ipa: '/lɪˈbiː.dəʊ/', table: 2, soundTag: '/iː/', ruleHint: '[i] + 1 PA (d) + [o] → /iː/' },
  { word: 'inferno', ipa: '/ɪnˈfɜː.nəʊ/', table: 2, soundTag: '/ɜː/', ruleHint: 'Nhấn trước [o]: [er]+PA → /ɜː/' },
  { word: 'crescendo', ipa: '/krɪˈʃen.dəʊ/', table: 2, soundTag: '/e/', ruleHint: 'Gốc Ý: [sc]+e → /ʃ/; [e] → /e/' },
  { word: 'espresso', ipa: '/eˈspre.səʊ/', table: 2, soundTag: '/e/', ruleHint: 'Nhấn trước [o]: [e] → /e/' },
  { word: 'memento', ipa: '/mɪˈmen.təʊ/', table: 2, soundTag: '/e/', ruleHint: 'Nhấn trước [o]: [e] → /e/' },
  { word: 'libretto', ipa: '/lɪˈbre.təʊ/', table: 2, soundTag: '/e/', ruleHint: 'Nhấn trước [o]: [e] → /e/' },
  { word: 'farrago', ipa: '/fəˈræ.ɡəʊ/', table: 2, soundTag: '/æ/', ruleHint: 'Nhấn trước [o]: [a] → /æ/ (hoặc /ɑː/)' },

  // Bảng ③ — Trang 492 (6 từ dài 3–4 âm tiết)
  { word: 'manifesto', ipa: '/ˌmæ.nɪˈfes.təʊ/', table: 3, soundTag: '/e/', ruleHint: '4 âm tiết: nhấn chính trước [o] [fes], phụ (,) âm 1' },
  { word: 'contralto', ipa: '/kənˈtræl.təʊ/', table: 3, soundTag: '/æ/', ruleHint: 'Nhấn trước [o]: [a] → /æ/' },
  { word: 'innuendo', ipa: '/ˌɪn.juˈen.dəʊ/', table: 3, soundTag: '/e/', ruleHint: '4 âm tiết: nhấn chính [en], phụ (,) âm 1' },
  { word: 'fandango', ipa: '/fænˈdæŋ.ɡəʊ/', table: 3, soundTag: '/æ/', ruleHint: 'Nhấn trước [o]: [a] → /æ/; [n] trước /ɡ/ → /ŋ/' },
  { word: 'flamingo', ipa: '/fləˈmɪŋ.ɡəʊ/', table: 3, soundTag: '/ɪ/', ruleHint: 'Nhấn trước [o]: [i]+2 PA → /ɪ/; [n] → /ŋ/' },
  { word: 'cappuccino', ipa: '/ˌkæ.pʊˈtʃiː.nəʊ/', table: 3, soundTag: '/iː/', ruleHint: 'Gốc Ý: [cc]+i → /tʃ/; [i]+1 PA+[o] → /iː/' },
];

export const B147_EXCEPTIONS: ExceptionWord474[] = [
  { word: 'buffalo', ipa: '/ˈbʌ.fə.ləʊ/', note: 'Nhấn âm 1 (cách [o] 1 âm tiết), [u] → /ʌ/.' },
  { word: 'Mexico', ipa: '/ˈmek.sɪ.kəʊ/', note: 'Tên quốc gia: nhấn âm 1 [Mex], không nhấn [si].' },
  { word: 'domino', ipa: '/ˈdɒ.mɪ.nəʊ/', note: 'Nhấn âm 1 [do] /ˈdɒ/, [i] nhẹ thành /ɪ/.' },
  { word: 'dynamo', ipa: '/ˈdaɪ.nə.məʊ/', note: 'Nhấn âm 1 [dy] /ˈdaɪ/, [a] nhẹ thành /ə/.' },
];

// ============================================================================
// CHẶNG 7: TRANG 493–494 — BÀI 148: profile – module & QUIZ TỔNG HỢP
// ============================================================================

export const B148_MINDMAP: MindmapNode474[] = [
  { step: '1', label: 'Trọng âm', detail: 'Từ 2 âm tiết đuôi [ile] → nhấn âm tiết đầu tiên [pro]', tone: 'blue' },
  { step: '2', label: 'Âm [o]', detail: 'Trước [ile] chỉ có 1 phụ âm [f] → [o] đọc /əʊ/ → /ˈprəʊ/', tone: 'amber' },
  { step: '3', label: 'Âm [ile]', detail: '[ile] đọc /aɪl/ (thêm dấu huyền vào /aɪ/ vì không nhấn)', tone: 'emerald' },
  { step: '4', label: 'Âm [p, r, f, l]', detail: 'Cả 4 phụ âm bất biến giữ nguyên → /ˈprəʊ.faɪl/', tone: 'slate' },
];

export const B148_EXCEPTIONS: ExceptionWord474[] = [
  { word: 'revile', ipa: '/rɪˈvaɪl/', note: 'Động từ tiền tố re-: nhấn âm 2 [vile] /ˈvaɪl/.' },
  { word: 'compile', ipa: '/kəmˈpaɪl/', note: 'Động từ tiền tố com-: nhấn âm 2 [pile] /ˈpaɪl/.' },
  { word: 'defile', ipa: '/dɪˈfaɪl/', note: 'Động từ tiền tố de-: nhấn âm 2 [file] /ˈfaɪl/.' },
];

export const P474_494_RAPID_QUIZ: RapidQuizItem474[] = [
  {
    id: 'q1',
    prompt: 'Vì sao [o] trong "codex" đọc /əʊ/ còn trong "complex" đọc /ɒ/?',
    word: 'codex vs complex',
    ipa: '/ˈkəʊ.deks/ vs /ˈkɒm.pleks/',
    options: [
      'codex có 1 phụ âm (d) ở giữa, complex có ≥ 2 phụ âm (mpl)',
      'codex là danh từ còn complex là tính từ',
      'complex có tiền tố com- nên luôn đọc /ɒ/',
      'Cả hai đều là từ ngoại lệ cần học thuộc',
    ],
    correct: 'codex có 1 phụ âm (d) ở giữa, complex có ≥ 2 phụ âm (mpl)',
    explain: 'Quy luật bổ sung đuôi [x] (Tr. 474): 1 PA ở giữa → [o] đọc /əʊ/; ≥ 2 PA ở giữa → [o] đọc /ɒ/.',
  },
  {
    id: 'q2',
    prompt: 'Từ nào dưới đây là NGOẠI LỆ của quy luật đuôi [x] (nhấn âm 2 thay vì âm 1)?',
    word: 'appendix',
    ipa: '/əˈpen.dɪks/',
    options: ['paradox', 'appendix', 'cortex', 'duplex'],
    correct: 'appendix',
    explain: '4 ngoại lệ Tr. 475 nhấn âm sau gồm: admix, appendix, perplex, relax.',
  },
  {
    id: 'q3',
    prompt: 'Khi "conflict" đóng vai trò ĐỘNG TỪ (v), trọng âm và phiên âm đọc thế nào?',
    word: 'conflict [v]',
    ipa: '/kənˈflɪkt/',
    options: [
      '/ˈkɒn.flɪkt/ (nhấn âm 1)',
      '/kənˈflɪkt/ (nhấn âm 2)',
      '/ˈkən.flɪkt/ (nhấn âm 1, âm /ə/)',
      '/kɒnˈflaɪkt/ (nhấn âm 2, âm /aɪ/)',
    ],
    correct: '/kənˈflɪkt/ (nhấn âm 2)',
    explain: '4 cặp từ 2 cách đọc (convict, conflict, contact, conduct): Danh từ nhấn âm 1 /ˈkɒn.../, Động từ nhấn âm 2 /kənˈ.../.',
  },
  {
    id: 'q4',
    prompt: 'Trong từ "incurious", cụm [ur] và [iou] lần lượt đọc là gì?',
    word: 'incurious',
    ipa: '/ɪnˈkjʊə.ri.əs/',
    options: [
      '[ur] → /ɜː/ và [iou] → /ə/',
      '[ur] → /jʊə/ và [iou] → /i.ə/',
      '[ur] → /ʌ/ và [iou] → /i.ə/',
      '[ur] → /jʊə/ và [iou] → /ə/',
    ],
    correct: '[ur] → /jʊə/ và [iou] → /i.ə/',
    explain: 'Sau [ur] là nguyên âm [i] → /jʊə/; trước [iou] là [r] không thuộc "Sài Gòn City" [s, g, c, t] → đọc 2 âm /i.ə/.',
  },
  {
    id: 'q5',
    prompt: 'Nhóm 4 mẫu chữ nào giúp nhận diện ngay phụ âm [ch] đọc là /k/?',
    word: 'scholastic / psycho',
    ipa: '/skəˈlæs.tɪk/ · /ˈsaɪ.kəʊ/',
    options: [
      '[y]+[ch], [arch], [chr], [sch]',
      '[a]+[ch], [erch], [chl], [tch]',
      '[ch] ở đầu từ luôn đọc /k/',
      '[ch] trước [e, i, y] đọc /k/',
    ],
    correct: '[y]+[ch], [arch], [chr], [sch]',
    explain: 'Bài 145 (Tr. 484): 4 dấu hiệu vàng của [ch] → /k/ là [y]+[ch], [arch], [chr] và [sch].',
  },
  {
    id: 'q6',
    prompt: 'Phát âm đúng của từ "consorting" (Bài 146) là gì?',
    word: 'consorting',
    ipa: '/kənˈsɔː.tɪŋ/',
    options: [
      '/ˈkɒn.sɔː.tɪŋ/',
      '/kənˈsɜː.tɪŋ/',
      '/kənˈsɔː.tɪŋ/',
      '/kənˈzɔː.tɪŋ/',
    ],
    correct: '/kənˈsɔː.tɪŋ/',
    explain: '[con]+NA+[ing] nhấn âm 2 [sor]; [or] không sau [w] đọc /ɔː/; [s] sau PA [n] và trước [o] đọc /s/.',
  },
  {
    id: 'q7',
    prompt: 'Trong từ "concerto" (gốc Ý), phụ âm [c] thứ hai và chữ [o] cuối đọc thế nào?',
    word: 'concerto',
    ipa: '/kənˈtʃɜː.təʊ/',
    options: [
      '[c] → /s/ và [o] → /ɒ/',
      '[c] → /k/ và [o] → /əʊ/',
      '[c] → /tʃ/ và [o] → /əʊ/',
      '[c] → /ʃ/ và [o] → /ə/',
    ],
    correct: '[c] → /tʃ/ và [o] → /əʊ/',
    explain: 'Bài 147 (Tr. 490): từ gốc Ý có [c]+e/i đọc /tʃ/ (concerto, cello, cappuccino), và [o] cuối từ luôn đọc /əʊ/.',
  },
  {
    id: 'q8',
    prompt: 'So sánh cách đọc nguyên âm [o] trong "profile" (đuôi [ile]) và "module" (đuôi [ule]):',
    word: 'profile vs module',
    ipa: '/ˈprəʊ.faɪl/ vs /ˈmɒ.djuːl/',
    options: [
      'Cả hai đều đọc /əʊ/ vì cùng có 1 phụ âm ở giữa',
      'profile đọc /əʊ/ (1 PA trước [ile]), module đọc /ɒ/ (trước [ule] luôn /ɒ/)',
      'profile đọc /ɒ/, module đọc /əʊ/',
      'Cả hai đều đọc /ɒ/ vì nhấn âm đầu',
    ],
    correct: 'profile đọc /əʊ/ (1 PA trước [ile]), module đọc /ɒ/ (trước [ule] luôn /ɒ/)',
    explain: 'Bài 148 (Tr. 493): trước [ile] đếm phụ âm (1 PA → /əʊ/, 2 PA → /ɒ/), còn trước [ule] luôn đọc /ɒ/ bất kể 1 hay 2 phụ âm.',
  },
];
