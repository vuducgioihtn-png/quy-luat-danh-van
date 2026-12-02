// Complete structured dataset for Book Pages 84 to 104
// Faithfully verified page-by-page against "Quy luật Đánh vần Tiếng Anh" (Nguyễn Ngọc Nam)
// Covers Phần II · Bài 17 ([ar, er, ir, or, ur]) and Phần III · Bài 18–23 (Nguyên âm [a]: /eɪ/ vs /æ/)

export interface P84VrExample {
  word: string;
  ipa: string;
  target: string;
  result: string;
  vietGuide: string;
  meaning: string;
  note: string;
}

export interface P84VrQuizItem {
  word: string;
  ipa: string;
  target: string;
  options: string[];
  correct: string;
  meaning: string;
  explain: string;
}

export interface MindmapBranch4 {
  step: string;
  label: string;
  rule: string;
  tone: 'red' | 'amber' | 'emerald' | 'blue';
}

export interface WordPairPracticeItem {
  word: string;
  ipa: string;
  sound: '/eɪ/' | '/æ/';
  meaning?: string;
  cue: string;
  isException?: boolean;
}

export interface ConsonantGroupItem {
  num: string;
  title: string;
  letters: string[];
  note: string;
  tone: 'red' | 'amber' | 'emerald' | 'slate';
}

export interface LessonPart3A {
  id: 'p87_90' | 'p91_93' | 'p94_97' | 'p98_99' | 'p100_102' | 'p103_104';
  lessonNum: number;
  pages: string;
  pairTitle: string;
  patternBadge: string;
  stressRule: string;
  eiRule: string;
  aeRule: string;
  endingRuleTitle: string;
  endingRuleText: string;
  contrastLeft: {
    word: string;
    ipa: string;
    sound: '/eɪ/' | '/æ/';
    highlight: string;
    vietGuide: string;
    reason: string;
  };
  contrastRight: {
    word: string;
    ipa: string;
    sound: '/eɪ/' | '/æ/';
    highlight: string;
    vietGuide: string;
    reason: string;
  };
  mindmapCenter: string;
  mindmapBranches: MindmapBranch4[];
  exceptions?: { word: string; ipa: string; note: string }[];
  featuredWords: WordPairPracticeItem[];
  practiceWords: WordPairPracticeItem[];
}

// ---------------------------------------------------------------------------
// CHẶNG 1 · TRANG 84 – 86: BÀI 17 · [ar, er, ir, or, ur] KHÔNG NHẤN TRỌNG ÂM
// ---------------------------------------------------------------------------

export const P85_VR_RULE1_SCHWA: P84VrExample[] = [
  {
    word: 'standard',
    ipa: "/'stæn.dəd/",
    target: '[ar] trong [dard]',
    result: '/ə/',
    vietGuide: 'stén – đờ.d',
    meaning: 'tiêu chuẩn',
    note: '[ar] không nhấn trọng âm → viết là /ə/, [dard] đọc nhẹ /dəd/.',
  },
  {
    word: 'baker',
    ipa: "/'beɪ.kə/",
    target: '[er] trong [ker]',
    result: '/ə/',
    vietGuide: 'bấy – cờ',
    meaning: 'thợ làm bánh',
    note: '[er] cuối từ không nhấn → viết là /ə/, [ker] đọc /kə/.',
  },
  {
    word: 'monitor',
    ipa: "/'mɒ.nɪ.tə/",
    target: '[or] trong [tor]',
    result: '/ə/',
    vietGuide: 'mó – nì – tờ',
    meaning: 'màn hình / theo dõi',
    note: '[ni] → /nɪ/, còn [tor] chứa [or] không nhấn → /tə/.',
  },
  {
    word: 'departure',
    ipa: "/dɪ'pɑː.tʃə/",
    target: '[ur] trong [ture]',
    result: '/ə/',
    vietGuide: 'dì – pá – chờ',
    meaning: 'sự khởi hành',
    note: '[de] đầu từ → /dɪ/; [ure] cuối không nhấn → /ə/ (/tʃə/).',
  },
];

export const P86_VR_RULE2_SPECIAL: P84VrExample[] = [
  {
    word: 'avatar',
    ipa: "/'æ.və.tɑː/",
    target: '[ar] → /ɑː/',
    result: '/ɑː/',
    vietGuide: 'é – vờ – tà',
    meaning: 'ảnh đại diện',
    note: '[ar] không nhấn nhưng đọc /ɑː/ → nhớ thêm dấu huyền đọc hạ giọng!',
  },
  {
    word: 'expert',
    ipa: "/'ek.spɜːt/",
    target: '[er] → /ɜː/',
    result: '/ɜː/',
    vietGuide: 'ék – spờt',
    meaning: 'chuyên gia',
    note: '[er] không nhấn nhưng phiên âm là /ɜː/ → thêm dấu huyền khi đọc.',
  },
  {
    word: 'formality',
    ipa: "/fɔː'mæ.lɪ.ti/",
    target: '[or] → /ɔː/',
    result: '/ɔː/',
    vietGuide: 'phò – mé – lì – tì',
    meaning: 'tính trang trọng',
    note: '[or] đầu từ không nhấn nhưng phiên âm /ɔː/ → thêm dấu huyền [ò].',
  },
  {
    word: 'curator',
    ipa: "/kjʊ'reɪ.tə/",
    target: '[ur] → /jʊ/',
    result: '/jʊ/',
    vietGuide: 'kìu – rấy – tờ',
    meaning: 'người phụ trách bảo tàng',
    note: '[ur] không nhấn phiên âm /jʊ/ → hạ giọng dấu huyền; [tor] cuối vẫn là /tə/.',
  },
];

export const P86_VR_QUIZ: P84VrQuizItem[] = [
  {
    word: 'standard',
    ipa: "/'stæn.dəd/",
    target: '[dard]',
    options: ['/ə/', '/ɑː/', '/ɔː/'],
    correct: '/ə/',
    meaning: 'tiêu chuẩn',
    explain: 'Quy tắc chung QL #1: [ar] không nhấn → /ə/ (/dəd/).',
  },
  {
    word: 'baker',
    ipa: "/'beɪ.kə/",
    target: '[ker]',
    options: ['/ə/', '/ɜː/', '/ɑː/'],
    correct: '/ə/',
    meaning: 'thợ làm bánh',
    explain: 'Đuôi [er] không nhấn luôn viết phiên âm là /ə/.',
  },
  {
    word: 'monitor',
    ipa: "/'mɒ.nɪ.tə/",
    target: '[tor]',
    options: ['/ə/', '/ɔː/', '/jʊ/'],
    correct: '/ə/',
    meaning: 'màn hình',
    explain: 'Đuôi [or] không nhấn đọc nhẹ thành /ə/ (/tə/).',
  },
  {
    word: 'departure',
    ipa: "/dɪ'pɑː.tʃə/",
    target: '[ure]',
    options: ['/ə/', '/jʊ/', '/ɜː/'],
    correct: '/ə/',
    meaning: 'sự khởi hành',
    explain: 'Âm [ure] ở cuối từ không nhấn → viết là /ə/ (/tʃə/).',
  },
  {
    word: 'avatar',
    ipa: "/'æ.və.tɑː/",
    target: '[tar]',
    options: ['/ə/', '/ɑː/', '/ɔː/'],
    correct: '/ɑː/',
    meaning: 'ảnh đại diện',
    explain: 'Ngoại lệ QL #2: [ar] trong avatar giữ âm /ɑː/ (thêm dấu huyền).',
  },
  {
    word: 'expert',
    ipa: "/'ek.spɜːt/",
    target: '[pert]',
    options: ['/ə/', '/ɜː/', '/ɑː/'],
    correct: '/ɜː/',
    meaning: 'chuyên gia',
    explain: 'Ngoại lệ QL #2: [er] trong expert giữ âm /ɜː/ (thêm dấu huyền).',
  },
  {
    word: 'formality',
    ipa: "/fɔː'mæ.lɪ.ti/",
    target: '[for]',
    options: ['/ə/', '/ɔː/', '/ɑː/'],
    correct: '/ɔː/',
    meaning: 'tính trang trọng',
    explain: 'Ngoại lệ QL #2: [or] đầu từ trong formality viết là /ɔː/ (hạ giọng).',
  },
  {
    word: 'curator',
    ipa: "/kjʊ'reɪ.tə/",
    target: '[cur]',
    options: ['/ə/', '/jʊ/', '/ɜː/'],
    correct: '/jʊ/',
    meaning: 'người phụ trách bảo tàng',
    explain: 'Ngoại lệ QL #2: [ur] đầu từ viết là /jʊ/ (đọc hạ giọng "kìu").',
  },
];

// ---------------------------------------------------------------------------
// TRANG 95: SƠ ĐỒ 4 NHÓM PHỤ ÂM (QUAN TRỌNG CHO TOÀN BỘ PHẦN III TRỞ ĐI)
// ---------------------------------------------------------------------------

export const P95_CONSONANT_4_GROUPS: ConsonantGroupItem[] = [
  {
    num: '1',
    title: 'Luôn thay đổi',
    letters: ['c', 'j', 'q', 'x', 'y', 'ch', 'sh', 'th', 'wh', 'ng'],
    note: 'Mặt chữ khác ký hiệu phiên âm IPA (vd: sh → /ʃ/, ng → /ŋ/, j → /dʒ/).',
    tone: 'red',
  },
  {
    num: '2',
    title: 'Thay đổi hoặc giữ nguyên',
    letters: ['d', 'g', 'n', 's', 't'],
    note: 'Tùy vị trí mà giữ nguyên hoặc đổi âm (vd: g → /g/ hoặc /dʒ/, s → /s/ hoặc /z/).',
    tone: 'amber',
  },
  {
    num: '3',
    title: '12 Phụ âm GIỮ NGUYÊN (Mặt chữ = Phiên âm)',
    letters: ['b', 'f', 'h', 'k', 'l', 'm', 'p', 'r', 'v', 'z', 'w', 'tr'],
    note: 'Cực dễ: Nhìn mặt chữ viết sao, phiên âm IPA viết y hệt! (vd: map → /mæp/).',
    tone: 'emerald',
  },
  {
    num: '4',
    title: 'Âm câm',
    letters: ['k (kn-)', 'b (-mb)', 'w (wr-)', 'gh'],
    note: 'Có viết trên mặt chữ nhưng không phát âm (vd: knave /neɪv/ câm chữ k).',
    tone: 'slate',
  },
];

// ---------------------------------------------------------------------------
// PHẦN III · BÀI 18 – 23: 6 BÀI ĐỐI CHIẾU NGUYÊN ÂM [a] (/eɪ/ vs /æ/)
// ---------------------------------------------------------------------------

export const PART3_A_LESSONS: LessonPart3A[] = [
  // BÀI 18 · Trang 87–90: apple – table
  {
    id: 'p87_90',
    lessonNum: 18,
    pages: 'Trang 87 – 90',
    pairTitle: 'apple – table',
    patternBadge: 'Đuôi [le] · 2 âm tiết',
    stressRule: "Từ 2 âm tiết có phụ âm + [le] ở cuối từ → Trọng âm (') luôn ở ÂM ĐẦU TIÊN.",
    eiRule: '[a] + 1 phụ âm (trừ r) + [le] → đọc là /eɪ/',
    aeRule: '[a] + 2 phụ âm trở lên + [le] → đọc là /æ/',
    endingRuleTitle: 'Đuôi [le] đọc là gì?',
    endingRuleText: 'Phụ âm + [le] ở cuối từ đọc là /əl/ (một số từ điển viết /l/) và hạ giọng dấu huyền.',
    contrastLeft: {
      word: 'table',
      ipa: "/'teɪ.bəl/",
      sound: '/eɪ/',
      highlight: 'a + b + le (1 PA)',
      vietGuide: 'thấy – bồl',
      reason: 'Giữa [a] và [le] chỉ có ĐÚNG 1 phụ âm [b] → [a] đọc /eɪ/.',
    },
    contrastRight: {
      word: 'apple',
      ipa: "/'æ.pəl/",
      sound: '/æ/',
      highlight: 'a + pp + le (2 PA)',
      vietGuide: 'é – pồl',
      reason: 'Giữa [a] và [le] có 2 phụ âm [pp] → [a] đọc /æ/.',
    },
    mindmapCenter: 'TABLE',
    mindmapBranches: [
      { step: '1. Trọng âm', label: '[le]', rule: 'Trọng âm rơi ở âm (1)', tone: 'red' },
      { step: '2. Âm [a]', label: '/eɪ/', rule: '[a] + 1 phụ âm (trừ R) + [le]', tone: 'amber' },
      { step: '3. Âm [le]', label: '/əl/', rule: '[le] cuối từ đọc là /əl/', tone: 'emerald' },
      { step: '4. Phụ âm [t, b, l]', label: 'Giữ nguyên', rule: 'Viết phiên âm giống mặt chữ', tone: 'blue' },
    ],
    featuredWords: [
      { word: 'able', ipa: "/'eɪ.bəl/", sound: '/eɪ/', meaning: 'có khả năng', cue: 'a + b + le' },
      { word: 'cable', ipa: "/'keɪ.bəl/", sound: '/eɪ/', meaning: 'dây cáp', cue: 'a + b + le' },
      { word: 'fable', ipa: "/'feɪ.bəl/", sound: '/eɪ/', meaning: 'truyện ngụ ngôn', cue: 'a + b + le' },
      { word: 'stable', ipa: "/'steɪ.bəl/", sound: '/eɪ/', meaning: 'ổn định', cue: 'a + b + le' },
      { word: 'battle', ipa: "/'bæ.təl/", sound: '/æ/', meaning: 'trận chiến', cue: 'a + tt + le' },
      { word: 'candle', ipa: "/'kæn.dəl/", sound: '/æ/', meaning: 'cây nến', cue: 'a + nd + le' },
      { word: 'sample', ipa: "/'sæm.pəl/", sound: '/æ/', meaning: 'mẫu vật', cue: 'a + mp + le' },
      { word: 'mangle', ipa: "/'mæŋ.gəl/", sound: '/æ/', meaning: 'làm hỏng / máy cán', cue: 'a + ng + le' },
    ],
    practiceWords: [
      { word: 'sable', ipa: "/'seɪ.bəl/", sound: '/eɪ/', cue: 'a + b + le (1 PA)' },
      { word: 'maple', ipa: "/'meɪ.pəl/", sound: '/eɪ/', cue: 'a + p + le (1 PA)' },
      { word: 'staple', ipa: "/'steɪ.pəl/", sound: '/eɪ/', cue: 'a + p + le (1 PA)' },
      { word: 'gable', ipa: "/'geɪ.bəl/", sound: '/eɪ/', cue: 'a + b + le (1 PA)' },
      { word: 'ladle', ipa: "/'leɪ.dəl/", sound: '/eɪ/', cue: 'a + d + le (1 PA)' },
      { word: 'cradle', ipa: "/'kreɪ.dəl/", sound: '/eɪ/', cue: 'a + d + le (1 PA)' },
      { word: 'bangle', ipa: "/'bæŋ.gəl/", sound: '/æ/', cue: 'a + ng + le (2 PA)' },
      { word: 'straggle', ipa: "/'stræ.gəl/", sound: '/æ/', cue: 'a + gg + le (2 PA)' },
      { word: 'baffle', ipa: "/'bæ.fəl/", sound: '/æ/', cue: 'a + ff + le (2 PA)' },
      { word: 'cattle', ipa: "/'kæ.təl/", sound: '/æ/', cue: 'a + tt + le (2 PA)' },
      { word: 'gamble', ipa: "/'gæm.bəl/", sound: '/æ/', cue: 'a + mb + le (2 PA)' },
      { word: 'dazzle', ipa: "/'dæ.zəl/", sound: '/æ/', cue: 'a + zz + le (2 PA)' },
      { word: 'handle', ipa: "/'hæn.dəl/", sound: '/æ/', cue: 'a + nd + le (2 PA)' },
      { word: 'hassle', ipa: "/'hæ.səl/", sound: '/æ/', cue: 'a + ss + le (2 PA)' },
      { word: 'saddle', ipa: "/'sæ.dəl/", sound: '/æ/', cue: 'a + dd + le (2 PA)' },
      { word: 'tackle', ipa: "/'tæ.kəl/", sound: '/æ/', cue: 'a + ck + le (2 PA)' },
      { word: 'trample', ipa: "/'træm.pəl/", sound: '/æ/', cue: 'a + mp + le (2 PA)' },
      { word: 'scramble', ipa: "/'skræm.bəl/", sound: '/æ/', cue: 'a + mb + le (2 PA)' },
    ],
  },

  // BÀI 19 · Trang 91–93: baking – backing
  {
    id: 'p91_93',
    lessonNum: 19,
    pages: 'Trang 91 – 93',
    pairTitle: 'baking – backing',
    patternBadge: 'Đuôi [ing] · 2 âm tiết',
    stressRule: "Từ 2 âm tiết có hậu tố [ing] ở cuối từ → Trọng âm (') ở ÂM ĐẦU TIÊN.",
    eiRule: '[a] + 1 phụ âm (trừ r, sh) + [ing] → đọc là /eɪ/',
    aeRule: '[a] + 2 phụ âm trở lên (hoặc sh) + [ing] → đọc là /æ/',
    endingRuleTitle: 'Hậu tố [ing] đọc là gì?',
    endingRuleText: '[ing] luôn phiên âm là /ɪŋ/ — thêm dấu huyền đọc nhẹ là "ình" (baking = bake + ing).',
    contrastLeft: {
      word: 'baking',
      ipa: "/'beɪ.kɪŋ/",
      sound: '/eɪ/',
      highlight: 'a + k + ing (1 PA)',
      vietGuide: 'bấy – kình',
      reason: 'Từ gốc bake + ing: chỉ có 1 phụ âm [k] giữa [a] và [ing] → /eɪ/.',
    },
    contrastRight: {
      word: 'backing',
      ipa: "/'bæ.kɪŋ/",
      sound: '/æ/',
      highlight: 'a + ck + ing (2 PA)',
      vietGuide: 'bé – kình',
      reason: 'Từ gốc back + ing: có 2 phụ âm [ck] giữa [a] và [ing] → /æ/.',
    },
    mindmapCenter: 'BAKING',
    mindmapBranches: [
      { step: '1. Trọng âm', label: '[ing]', rule: 'Trọng âm rơi ở âm (1)', tone: 'red' },
      { step: '2. Âm [a]', label: '/eɪ/', rule: '[a] + 1 phụ âm (trừ R, sh) + [ing]', tone: 'amber' },
      { step: '3. Âm [ng]', label: '/ŋ/', rule: '[ing] luôn đọc là /ɪŋ/ (ình)', tone: 'emerald' },
      { step: '4. Phụ âm [b, k]', label: 'Giữ nguyên', rule: 'Phụ âm [b, k] giữ nguyên', tone: 'blue' },
    ],
    featuredWords: [
      { word: 'rating', ipa: "/'reɪ.tɪŋ/", sound: '/eɪ/', meaning: 'xếp hạng', cue: 'a + t + ing' },
      { word: 'taking', ipa: "/'teɪ.kɪŋ/", sound: '/eɪ/', meaning: 'đang lấy', cue: 'a + k + ing' },
      { word: 'saving', ipa: "/'seɪ.vɪŋ/", sound: '/eɪ/', meaning: 'tiết kiệm', cue: 'a + v + ing' },
      { word: 'raving', ipa: "/'reɪ.vɪŋ/", sound: '/eɪ/', meaning: 'nói cuồng nhiệt', cue: 'a + v + ing' },
      { word: 'backing', ipa: "/'bæ.kɪŋ/", sound: '/æ/', meaning: 'hậu thuẫn', cue: 'a + ck + ing' },
      { word: 'banking', ipa: "/'bæŋ.kɪŋ/", sound: '/æ/', meaning: 'ngân hàng', cue: 'a + nk + ing' },
      { word: 'batting', ipa: "/'bæ.tɪŋ/", sound: '/æ/', meaning: 'đánh bóng', cue: 'a + tt + ing' },
      { word: 'camping', ipa: "/'kæm.pɪŋ/", sound: '/æ/', meaning: 'cắm trại', cue: 'a + mp + ing' },
    ],
    practiceWords: [
      { word: 'paling', ipa: "/'peɪ.lɪŋ/", sound: '/eɪ/', cue: 'a + l + ing (1 PA)' },
      { word: 'facing', ipa: "/'feɪ.sɪŋ/", sound: '/eɪ/', cue: 'a + c + ing (1 PA)' },
      { word: 'casing', ipa: "/'keɪ.sɪŋ/", sound: '/eɪ/', cue: 'a + s + ing (1 PA)' },
      { word: 'craving', ipa: "/'kreɪ.vɪŋ/", sound: '/eɪ/', cue: 'a + v + ing (1 PA)' },
      { word: 'grating', ipa: "/'greɪ.tɪŋ/", sound: '/eɪ/', cue: 'a + t + ing (1 PA)' },
      { word: 'shaving', ipa: "/'ʃeɪ.vɪŋ/", sound: '/eɪ/', cue: 'a + v + ing (1 PA)' },
      { word: 'staging', ipa: "/'steɪ.dʒɪŋ/", sound: '/eɪ/', cue: 'a + g + ing (1 PA)' },
      { word: 'tracing', ipa: "/'treɪ.sɪŋ/", sound: '/eɪ/', cue: 'a + c + ing (1 PA)' },
      { word: 'scathing', ipa: "/'skeɪ.ðɪŋ/", sound: '/eɪ/', cue: 'từ gốc scathe + ing' },
      { word: 'casting', ipa: "/'kæ.stɪŋ/", sound: '/æ/', cue: 'a + st + ing (2 PA)' },
      { word: 'landing', ipa: "/'læn.dɪŋ/", sound: '/æ/', cue: 'a + nd + ing (2 PA)' },
      { word: 'madding', ipa: "/'mæ.dɪŋ/", sound: '/æ/', cue: 'a + dd + ing (2 PA)' },
      { word: 'spanking', ipa: "/'spæŋ.kɪŋ/", sound: '/æ/', cue: 'a + nk + ing (2 PA)' },
      { word: 'sapling', ipa: "/'sæp.lɪŋ/", sound: '/æ/', cue: 'a + pl + ing (2 PA)' },
      { word: 'blacking', ipa: "/'blæ.kɪŋ/", sound: '/æ/', cue: 'a + ck + ing (2 PA)' },
      { word: 'strapping', ipa: "/'stræ.pɪŋ/", sound: '/æ/', cue: 'a + pp + ing (2 PA)' },
      { word: 'standing', ipa: "/'stæn.dɪŋ/", sound: '/æ/', cue: 'a + nd + ing (2 PA)' },
      { word: 'stranding', ipa: "/'stræn.dɪŋ/", sound: '/æ/', cue: 'a + nd + ing (2 PA)' },
    ],
  },

  // BÀI 20 · Trang 94–97: hate – hat
  {
    id: 'p94_97',
    lessonNum: 20,
    pages: 'Trang 94 – 97',
    pairTitle: 'hate – hat',
    patternBadge: 'Từ 1 âm tiết · [a + PA + e]',
    stressRule: "Từ 1 âm tiết KHÔNG cần đặt dấu trọng âm (') — dấu (') chỉ dùng cho từ từ 2 âm tiết trở lên.",
    eiRule: '[a] + 1 phụ âm (trừ R) + [e] (e câm ở cuối) → đọc là /eɪ/',
    aeRule: 'Không có [e] câm ở cuối (hoặc có ≥2 phụ âm) → đọc là /æ/',
    endingRuleTitle: 'Lưu ý chữ [e] cuối & 12 phụ âm giữ nguyên (Trang 95)',
    endingRuleText: 'Chữ [e] cuối từ là âm câm giúp kéo [a] thành /eɪ/. 12 phụ âm [b, f, h, k, l, m, p, r, v, z, w, tr] giữ nguyên khi viết phiên âm.',
    contrastLeft: {
      word: 'hate',
      ipa: '/heɪt/',
      sound: '/eɪ/',
      highlight: 'a + t + e',
      vietGuide: 'hây.t',
      reason: 'Có [a] + 1 phụ âm [t] + [e] câm cuối từ → [a] đọc /eɪ/.',
    },
    contrastRight: {
      word: 'hat',
      ipa: '/hæt/',
      sound: '/æ/',
      highlight: 'a + t (không có e)',
      vietGuide: 'hét (bẹt)',
      reason: 'Không có chữ [e] câm ở cuối → [a] đọc /æ/.',
    },
    mindmapCenter: 'HATE',
    mindmapBranches: [
      { step: '1. Trọng âm', label: '1 âm tiết', rule: 'Không cần xác định dấu (\')', tone: 'red' },
      { step: '2. Âm [a]', label: '/eɪ/', rule: '[a] + 1 phụ âm (trừ R) + [e]', tone: 'amber' },
      { step: '3. Âm [h]', label: '/h/', rule: '[h] nằm trong 12 phụ âm giữ nguyên', tone: 'emerald' },
      { step: '4. Âm [e] cuối', label: 'Âm câm', rule: 'Không đọc âm [e], chỉ đổi [a] → /eɪ/', tone: 'blue' },
    ],
    exceptions: [
      { word: 'café', ipa: "/'kæ.feɪ/", note: 'Từ mượn tiếng Pháp (2 âm tiết), [a] đọc /æ/.' },
      { word: 'have', ipa: '/hæv/', note: 'Ngoại lệ cực hay gặp: dù có [a+v+e] nhưng vẫn đọc /hæv/!' },
    ],
    featuredWords: [
      { word: 'bake', ipa: '/beɪk/', sound: '/eɪ/', meaning: 'nướng bánh', cue: 'a + k + e' },
      { word: 'face', ipa: '/feɪs/', sound: '/eɪ/', meaning: 'khuôn mặt', cue: 'a + c + e' },
      { word: 'game', ipa: '/geɪm/', sound: '/eɪ/', meaning: 'trò chơi', cue: 'a + m + e' },
      { word: 'lake', ipa: '/leɪk/', sound: '/eɪ/', meaning: 'hồ nước', cue: 'a + k + e' },
      { word: 'map', ipa: '/mæp/', sound: '/æ/', meaning: 'bản đồ', cue: 'không có e' },
      { word: 'hat', ipa: '/hæt/', sound: '/æ/', meaning: 'cái mũ', cue: 'không có e' },
      { word: 'cat', ipa: '/kæt/', sound: '/æ/', meaning: 'con mèo', cue: 'không có e' },
      { word: 'have', ipa: '/hæv/', sound: '/æ/', meaning: 'có (NGOẠI LỆ)', cue: 'Ngoại lệ Trang 97!', isException: true },
    ],
    practiceWords: [
      { word: 'babe', ipa: '/beɪb/', sound: '/eɪ/', cue: 'a + b + e' },
      { word: 'cage', ipa: '/keɪdʒ/', sound: '/eɪ/', cue: 'a + g + e' },
      { word: 'cake', ipa: '/keɪk/', sound: '/eɪ/', cue: 'a + k + e' },
      { word: 'case', ipa: '/keɪs/', sound: '/eɪ/', cue: 'a + s + e' },
      { word: 'date', ipa: '/deɪt/', sound: '/eɪ/', cue: 'a + t + e' },
      { word: 'fade', ipa: '/feɪd/', sound: '/eɪ/', cue: 'a + d + e' },
      { word: 'fame', ipa: '/feɪm/', sound: '/eɪ/', cue: 'a + m + e' },
      { word: 'gate', ipa: '/geɪt/', sound: '/eɪ/', cue: 'a + t + e' },
      { word: 'late', ipa: '/leɪt/', sound: '/eɪ/', cue: 'a + t + e' },
      { word: 'frame', ipa: '/freɪm/', sound: '/eɪ/', cue: 'a + m + e' },
      { word: 'grade', ipa: '/greɪd/', sound: '/eɪ/', cue: 'a + d + e' },
      { word: 'grape', ipa: '/greɪp/', sound: '/eɪ/', cue: 'a + p + e' },
      { word: 'knave', ipa: '/neɪv/', sound: '/eɪ/', cue: 'k câm + a + v + e' },
      { word: 'phase', ipa: '/feɪz/', sound: '/eɪ/', cue: 'ph=/f/, a+s+e' },
      { word: 'place', ipa: '/pleɪs/', sound: '/eɪ/', cue: 'a + c + e' },
      { word: 'plane', ipa: '/pleɪn/', sound: '/eɪ/', cue: 'a + n + e' },
      { word: 'shake', ipa: '/ʃeɪk/', sound: '/eɪ/', cue: 'a + k + e' },
      { word: 'snake', ipa: '/sneɪk/', sound: '/eɪ/', cue: 'a + k + e' },
    ],
  },

  // BÀI 21 · Trang 98–99: amaze – amass
  {
    id: 'p98_99',
    lessonNum: 21,
    pages: 'Trang 98 – 99',
    pairTitle: 'amaze – amass',
    patternBadge: 'Tiền tố [a] đầu từ · 2 âm tiết',
    stressRule: "Từ 2 âm tiết có chữ [a] đứng ở ĐẦU TỪ → Trọng âm (') rơi vào ÂM THỨ HAI!",
    eiRule: 'Âm 2 có [a] + 1 phụ âm (trừ R) + [e] → đọc là /eɪ/',
    aeRule: 'Âm 2 không theo mẫu trên (đóng cuối) → đọc là /æ/',
    endingRuleTitle: 'Âm [a] đứng đầu không nhấn đọc thành gì?',
    endingRuleText: 'Ôn lại Bài 11: [a] đầu từ không nhấn trọng âm luôn đọc nhẹ thành /ə/ (như chữ [ờ] tiếng Việt).',
    contrastLeft: {
      word: 'amaze',
      ipa: "/ə'meɪz/",
      sound: '/eɪ/',
      highlight: 'a + maze (a+z+e)',
      vietGuide: 'ờ – mây.z',
      reason: 'Trọng âm ở âm 2 [maze] có [a + z + e] → /eɪ/ (kéo dài vì cuối từ!).',
    },
    contrastRight: {
      word: 'amass',
      ipa: "/ə'mæs/",
      sound: '/æ/',
      highlight: 'a + mass (không có e)',
      vietGuide: 'ờ – mé.s',
      reason: 'Trọng âm ở âm 2 [mass] không có [e] câm cuối → [a] đọc /æ/.',
    },
    mindmapCenter: 'AMAZE',
    mindmapBranches: [
      { step: '1. Trọng âm', label: '[a] đầu từ', rule: 'Trọng âm rơi ở âm (2)', tone: 'red' },
      { step: '2. Âm [ma]', label: '/meɪ/', rule: '[a] + 1 phụ âm (trừ R) + [e]', tone: 'amber' },
      { step: '3. Âm [a] đầu', label: '/ə/', rule: '[a] không nhấn đọc là /ə/ (ờ)', tone: 'emerald' },
      { step: '4. Phụ âm [m, z]', label: 'Giữ nguyên', rule: '[m, z] nằm trong 12 phụ âm giữ nguyên', tone: 'blue' },
    ],
    featuredWords: [
      { word: 'abase', ipa: "/ə'beɪs/", sound: '/eɪ/', meaning: 'hạ thấp', cue: 'a + s + e' },
      { word: 'abate', ipa: "/ə'beɪt/", sound: '/eɪ/', meaning: 'dịu đi / giảm bớt', cue: 'a + t + e' },
      { word: 'awake', ipa: "/ə'weɪk/", sound: '/eɪ/', meaning: 'tỉnh giấc', cue: 'a + k + e' },
      { word: 'ablaze', ipa: "/ə'bleɪz/", sound: '/eɪ/', meaning: 'rực cháy', cue: 'a + z + e' },
      { word: 'aback', ipa: "/ə'bæk/", sound: '/æ/', meaning: 'ngỡ ngàng', cue: 'a + ck (đóng)' },
      { word: 'adapt', ipa: "/ə'dæpt/", sound: '/æ/', meaning: 'thích nghi', cue: 'a + pt (2 PA)' },
      { word: 'attract', ipa: "/ə'trækt/", sound: '/æ/', meaning: 'thu hút', cue: 'a + ct (2 PA)' },
      { word: 'attach', ipa: "/ə'tætʃ/", sound: '/æ/', meaning: 'đính kèm', cue: 'a + tch (đóng)' },
    ],
    practiceWords: [
      { word: 'aback', ipa: "/ə'bæk/", sound: '/æ/', cue: 'không có e' },
      { word: 'abaft', ipa: "/ə'bæft/", sound: '/æ/', cue: 'a + ft' },
      { word: 'abase', ipa: "/ə'beɪs/", sound: '/eɪ/', cue: 'a + s + e' },
      { word: 'abash', ipa: "/ə'bæʃ/", sound: '/æ/', cue: 'a + sh' },
      { word: 'abate', ipa: "/ə'beɪt/", sound: '/eɪ/', cue: 'a + t + e' },
      { word: 'adapt', ipa: "/ə'dæpt/", sound: '/æ/', cue: 'a + pt' },
      { word: 'awake', ipa: "/ə'weɪk/", sound: '/eɪ/', cue: 'a + k + e' },
      { word: 'apace', ipa: "/ə'peɪs/", sound: '/eɪ/', cue: 'a + c + e' },
      { word: 'agaze', ipa: "/ə'geɪz/", sound: '/eɪ/', cue: 'a + z + e' },
      { word: 'aflame', ipa: "/ə'fleɪm/", sound: '/eɪ/', cue: 'a + m + e' },
      { word: 'ablaze', ipa: "/ə'bleɪz/", sound: '/eɪ/', cue: 'a + z + e' },
      { word: 'abrade', ipa: "/ə'breɪd/", sound: '/eɪ/', cue: 'a + d + e' },
      { word: 'attract', ipa: "/ə'trækt/", sound: '/æ/', cue: 'a + ct' },
      { word: 'attach', ipa: "/ə'tætʃ/", sound: '/æ/', cue: 'a + tch' },
      { word: 'avast', ipa: "/ə'væst/", sound: '/æ/', cue: 'a + st' },
    ],
  },

  // BÀI 22 · Trang 100–102: lady – daddy
  {
    id: 'p100_102',
    lessonNum: 22,
    pages: 'Trang 100 – 102',
    pairTitle: 'lady – daddy',
    patternBadge: 'Đuôi [y, ey] · 2 âm tiết',
    stressRule: "Từ 2 âm tiết có [y, ey] ở cuối từ → Trọng âm (') thường ở ÂM THỨ NHẤT (trừ khi mở đầu bằng [a], [re]...).",
    eiRule: '[a] + 1 phụ âm (trừ R) + [y, ey] → đọc là /eɪ/',
    aeRule: '[a] + 2 phụ âm trở lên + [y, ey] → đọc là /æ/',
    endingRuleTitle: 'Đuôi [y, ey] không nhấn đọc thành gì?',
    endingRuleText: 'Ôn lại Bài 16: [y, ey] ở cuối từ không nhấn thường đọc là /i/ (thêm dấu huyền "ì").',
    contrastLeft: {
      word: 'lady',
      ipa: "/'leɪ.di/",
      sound: '/eɪ/',
      highlight: 'a + d + y (1 PA)',
      vietGuide: 'lấy – đì',
      reason: 'Giữa [a] và [y] chỉ có 1 phụ âm [d] → [a] đọc /eɪ/.',
    },
    contrastRight: {
      word: 'daddy',
      ipa: "/'dæ.di/",
      sound: '/æ/',
      highlight: 'a + dd + y (2 PA)',
      vietGuide: 'dé – đì',
      reason: 'Giữa [a] và [y] có 2 phụ âm [dd] → [a] đọc /æ/.',
    },
    mindmapCenter: 'LADY',
    mindmapBranches: [
      { step: '1. Trọng âm', label: '[y, ey]', rule: 'Trọng âm rơi ở âm (1)', tone: 'red' },
      { step: '2. Âm [a]', label: '/eɪ/', rule: '[a] + 1 phụ âm (trừ R) + [y]', tone: 'amber' },
      { step: '3. Âm [y]', label: '/i/', rule: '[y] ở cuối không nhấn đọc /i/ (ì)', tone: 'emerald' },
      { step: '4. Phụ âm [l]', label: 'Giữ nguyên', rule: 'Phụ âm [l] giữ nguyên', tone: 'blue' },
    ],
    exceptions: [
      { word: 'many', ipa: "/'me.ni/", note: 'Ngoại lệ Trang 100: [a] đọc thành /e/!' },
      { word: 'tasty', ipa: "/'teɪ.sti/", note: 'Ngoại lệ Trang 100: có [st] nhưng bắt nguồn từ taste nên vẫn đọc /eɪ/!' },
    ],
    featuredWords: [
      { word: 'baby', ipa: "/'beɪ.bi/", sound: '/eɪ/', meaning: 'em bé', cue: 'a + b + y' },
      { word: 'cagy', ipa: "/'keɪ.dʒi/", sound: '/eɪ/', meaning: 'thận trọng', cue: 'a + g + y' },
      { word: 'cavy', ipa: "/'keɪ.vi/", sound: '/eɪ/', meaning: 'chuột lang', cue: 'a + v + y' },
      { word: 'davy', ipa: "/'deɪ.vi/", sound: '/eɪ/', meaning: 'tên riêng Davy', cue: 'a + v + y' },
      { word: 'caddy', ipa: "/'kæ.di/", sound: '/æ/', meaning: 'hộp trà / phụ golf', cue: 'a + dd + y' },
      { word: 'candy', ipa: "/'kæn.di/", sound: '/æ/', meaning: 'viên kẹo', cue: 'a + nd + y' },
      { word: 'canny', ipa: "/'kæ.ni/", sound: '/æ/', meaning: 'khôn ngoan', cue: 'a + nn + y' },
      { word: 'catty', ipa: "/'kæ.ti/", sound: '/æ/', meaning: 'hiểm độc / chua ngoa', cue: 'a + tt + y' },
    ],
    practiceWords: [
      { word: 'hazy', ipa: "/'heɪ.zi/", sound: '/eɪ/', cue: 'a + z + y (1 PA)' },
      { word: 'lazy', ipa: "/'leɪ.zi/", sound: '/eɪ/', cue: 'a + z + y (1 PA)' },
      { word: 'crazy', ipa: "/'kreɪ.zi/", sound: '/eɪ/', cue: 'a + z + y (1 PA)' },
      { word: 'wavy', ipa: "/'weɪ.vi/", sound: '/eɪ/', cue: 'a + v + y (1 PA)' },
      { word: 'gravy', ipa: "/'greɪ.vi/", sound: '/eɪ/', cue: 'a + v + y (1 PA)' },
      { word: 'shady', ipa: "/'ʃeɪ.di/", sound: '/eɪ/', cue: 'a + d + y (1 PA)' },
      { word: 'navy', ipa: "/'neɪ.vi/", sound: '/eɪ/', cue: 'a + v + y (1 PA)' },
      { word: 'shaky', ipa: "/'ʃeɪ.ki/", sound: '/eɪ/', cue: 'a + k + y (1 PA)' },
      { word: 'spacey', ipa: "/'speɪ.si/", sound: '/eɪ/', cue: 'a + c + ey (1 PA)' },
      { word: 'cagey', ipa: "/'keɪ.dʒi/", sound: '/eɪ/', cue: 'a + g + ey (1 PA)' },
      { word: 'baggy', ipa: "/'bæ.gi/", sound: '/æ/', cue: 'a + gg + y (2 PA)' },
      { word: 'bandy', ipa: "/'bæn.di/", sound: '/æ/', cue: 'a + nd + y (2 PA)' },
      { word: 'dandy', ipa: "/'dæn.di/", sound: '/æ/', cue: 'a + nd + y (2 PA)' },
      { word: 'waxy', ipa: "/'wæk.si/", sound: '/æ/', cue: 'x = /ks/ (2 âm PA!)' },
      { word: 'fancy', ipa: "/'fæn.si/", sound: '/æ/', cue: 'a + nc + y (2 PA)' },
      { word: 'handy', ipa: "/'hæn.di/", sound: '/æ/', cue: 'a + nd + y (2 PA)' },
      { word: 'valley', ipa: "/'væ.li/", sound: '/æ/', cue: 'a + ll + ey (2 PA)' },
      { word: 'savvy', ipa: "/'sæ.vi/", sound: '/æ/', cue: 'a + vv + y (2 PA)' },
    ],
  },

  // BÀI 23 · Trang 103–104: awaking – attacking
  {
    id: 'p103_104',
    lessonNum: 23,
    pages: 'Trang 103 – 104',
    pairTitle: 'awaking – attacking',
    patternBadge: '3 âm tiết · [a] + [a] + [ing]',
    stressRule: "Từ 3 âm tiết có [a] + nguyên âm + [ing] → Trọng âm (') rơi vào ÂM TIẾT THỨ 2! Cả [a] đầu và [ing] cuối đều không nhấn.",
    eiRule: 'Âm 2 có [a] + 1 phụ âm (trừ R) + [ing] → đọc là /eɪ/',
    aeRule: 'Âm 2 có [a] + ≥2 phụ âm + [ing] → đọc là /æ/',
    endingRuleTitle: 'Ghép 2 âm không nhấn đầu & cuối',
    endingRuleText: '[a] đứng đầu đọc /ə/ ("ờ"), hậu tố [ing] cuối đọc /ɪŋ/ ("ình"). Ghép thành nhịp: ờ – SẮC – ình!',
    contrastLeft: {
      word: 'awaking',
      ipa: "/ə'weɪ.kɪŋ/",
      sound: '/eɪ/',
      highlight: 'a + wa + k + ing',
      vietGuide: 'ờ – wấy – kình',
      reason: 'Âm 2 [wa] + 1 phụ âm [k] + [ing] → đọc /weɪ/ (thêm dấu sắc "wấy").',
    },
    contrastRight: {
      word: 'attacking',
      ipa: "/ə'tæ.kɪŋ/",
      sound: '/æ/',
      highlight: 'a + tta + ck + ing',
      vietGuide: 'ờ – té – kình',
      reason: 'Âm 2 [ta] + 2 phụ âm [ck] + [ing] → đọc /tæ/ (thêm dấu sắc "té").',
    },
    mindmapCenter: 'AWAKING',
    mindmapBranches: [
      { step: '1. Trọng âm', label: '[a ... ing]', rule: 'Trọng âm rơi ở âm (2)', tone: 'red' },
      { step: '2. Âm [wa]', label: "/'weɪ/", rule: '[a] + 1 phụ âm (trừ R) + [ing]', tone: 'amber' },
      { step: '3. Âm [a] & [ing]', label: '/ə/ · /ɪŋ/', rule: '[a] đầu → /ə/, [ing] → /ɪŋ/ (huyền)', tone: 'emerald' },
      { step: '4. Phụ âm [w, k]', label: 'Giữ nguyên', rule: 'Phụ âm [w, k] giữ nguyên', tone: 'blue' },
    ],
    featuredWords: [
      { word: 'amazing', ipa: "/ə'meɪ.zɪŋ/", sound: '/eɪ/', meaning: 'tuyệt vời', cue: 'a + z + ing' },
      { word: 'abasing', ipa: "/ə'beɪ.sɪŋ/", sound: '/eɪ/', meaning: 'hạ thấp', cue: 'a + s + ing' },
      { word: 'abating', ipa: "/ə'beɪ.tɪŋ/", sound: '/eɪ/', meaning: 'đang dịu bớt', cue: 'a + t + ing' },
      { word: 'awaking', ipa: "/ə'weɪ.kɪŋ/", sound: '/eɪ/', meaning: 'tỉnh thức', cue: 'a + k + ing' },
      { word: 'adapting', ipa: "/ə'dæp.tɪŋ/", sound: '/æ/', meaning: 'đang thích nghi', cue: 'a + pt + ing' },
      { word: 'amassing', ipa: "/ə'mæ.sɪŋ/", sound: '/æ/', meaning: 'tích lũy', cue: 'a + ss + ing' },
      { word: 'attaching', ipa: "/ə'tæ.tʃɪŋ/", sound: '/æ/', meaning: 'đính kèm', cue: 'a + tch + ing' },
      { word: 'attacking', ipa: "/ə'tæ.kɪŋ/", sound: '/æ/', meaning: 'tấn công', cue: 'a + ck + ing' },
    ],
    practiceWords: [
      { word: 'amazing', ipa: "/ə'meɪ.zɪŋ/", sound: '/eɪ/', cue: 'a + z + ing (1 PA)' },
      { word: 'abasing', ipa: "/ə'beɪ.sɪŋ/", sound: '/eɪ/', cue: 'a + s + ing (1 PA)' },
      { word: 'abating', ipa: "/ə'beɪ.tɪŋ/", sound: '/eɪ/', cue: 'a + t + ing (1 PA)' },
      { word: 'ablating', ipa: "/ə'bleɪ.tɪŋ/", sound: '/eɪ/', cue: 'a + t + ing (1 PA)' },
      { word: 'abrading', ipa: "/ə'breɪ.dɪŋ/", sound: '/eɪ/', cue: 'a + d + ing (1 PA)' },
      { word: 'abstracting', ipa: "/əb'stræk.tɪŋ/", sound: '/æ/', cue: 'a + ct + ing (2 PA)' },
      { word: 'adapting', ipa: "/ə'dæp.tɪŋ/", sound: '/æ/', cue: 'a + pt + ing (2 PA)' },
      { word: 'amassing', ipa: "/ə'mæ.sɪŋ/", sound: '/æ/', cue: 'a + ss + ing (2 PA)' },
      { word: 'attaching', ipa: "/ə'tæ.tʃɪŋ/", sound: '/æ/', cue: 'a + tch + ing (2 PA)' },
      { word: 'attacking', ipa: "/ə'tæ.kɪŋ/", sound: '/æ/', cue: 'a + ck + ing (2 PA)' },
      { word: 'attracting', ipa: "/ə'træ.tɪŋ/", sound: '/æ/', cue: 'a + ct + ing (2 PA)' },
      { word: 'awaking', ipa: "/ə'weɪ.kɪŋ/", sound: '/eɪ/', cue: 'a + k + ing (1 PA)' },
    ],
  },
];
