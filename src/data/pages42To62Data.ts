// Complete structured dataset for Book Pages 42 to 62
// Faithfully verified page-by-page against "Quy luật Đánh vần Tiếng Anh" (Nguyễn Ngọc Nam)

export interface P43UnstressedDrillItem {
  word: string;
  ipa: string;
  meaning: string;
  syllables: {
    text: string;
    stressed: boolean;
    vietRead: string;
  }[];
  /** Unstressed syllable indices */
  unstressedIndices: number[];
  fullVietGuide: string;
  note: string;
}

export interface P45CompareCard {
  id: string;
  badge: string;
  title: string;
  takeaway: string;
  left: {
    word: string;
    ipa: string;
    highlightLetter: string;
    sound: string;
    meaning: string;
  };
  right: {
    word: string;
    ipa: string;
    highlightLetter: string;
    sound: string;
    meaning: string;
  };
}

export interface P47IpaClassifyWord {
  word: string;
  ipa: string;
  meaning: string;
  tokens: {
    symbol: string;
    role: 'vowel' | 'consonant';
  }[];
  vowelSummary: string;
  consonantSummary: string;
}

export interface P49RightWrongItem {
  word: string;
  question: string;
  rightIpa: string;
  wrongIpa: string;
  reason: string;
}

export interface ConsonantClusterRow {
  groupLabel: string;
  clusters: string[];
  tip: string;
}

export interface P50StressRuleExample {
  word: string;
  ipa: string;
  clusterOrPair: string;
  explain: string;
  meaning: string;
}

export interface P50StressPlacementDrill {
  word: string;
  meaning: string;
  /** Phoneme chunks between which the user can place the stress mark ' */
  chunks: string[];
  /** Index of the chunk BEFORE which ' must be placed */
  correctSlot: number;
  finalIpa: string;
  ruleLabel: string;
  explanation: string;
}

export interface P55SplitRuleExample {
  word: string;
  ipa: string;
  focus: string;
  explain: string;
  meaning: string;
}

export interface P58SplitDrillItem {
  word: string;
  rawIpa: string;
  targetIpa: string;
  meaning: string;
  /** Atomic IPA chunks (keeping stress mark ' attached to its chunk so user places dots .) */
  chunks: string[];
  /** Gap indices (between chunk[i] and chunk[i+1]) where a dot '.' belongs */
  correctGaps: number[];
  explanation: string;
}

export interface P60UnstressedAExample {
  word: string;
  ipa: string;
  stressedPart: string;
  unstressedAPart: string;
  ipaOfA: '/ə/' | '/æ/' | '/eɪ/';
  vietGuide: string;
  meaning: string;
  note: string;
}

export interface P62PracticeAItem {
  word: string;
  ipa: string;
  stressedLabel: string;
  stressedIpa: string;
  aPartLabel: string;
  correctIpa: '/ə/' | '/æ/' | '/eɪ/';
  meaning: string;
  explain: string;
  isBonus?: boolean;
}

// ---------------------------------------------------------------------------
// CHẶNG 1 · TRANG 42 – 43: Tổng kết Bài 7 & Thực hành 12 từ (Âm không nhấn)
// ---------------------------------------------------------------------------

export const P42_ELEPHANT_DATA = {
  word: 'elephant',
  ipa: "/'e.lɪ.fənt/",
  meaning: 'Con voi',
  stressedPart: "/'e/",
  unstressedParts: '/lɪ/ và /fənt/',
  vietReadFull: 'é – lì – phờn.th',
  steps: [
    "Dấu trọng âm (') đặt ở âm /e/ nên [e] đầu tiên là âm nhấn trọng âm → đọc thêm dấu sắc [é].",
    "Âm /lɪ/ và /fənt/ không có dấu (') ở trước nên cả 2 đều là âm KHÔNG nhấn trọng âm.",
    'Khi đọc cần thêm dấu huyền vào /lɪ/ → đọc là [lì].',
    'Âm /ə/ đọc giống chữ [ờ] của tiếng Việt → /fənt/ đọc nhẹ thành [phờn.th].',
  ],
  summary: [
    'Âm nhấn trọng âm: Đọc thêm dấu sắc (nếu ở đầu/giữa từ) hoặc kéo dài (nếu ở cuối từ).',
    'Các âm không nhấn trọng âm: Đọc thêm dấu huyền, hạ thấp giọng và đọc nhẹ lướt.',
  ],
};

export const P43_PASSAGE = {
  en: 'Being in a quiet place will also help you think on your own as no other people will have little to zero influence on decisions you feel comfortable with. It is your life that you’re thinking about, so staying focused in this moment of thinking, will be of benefit later when you need to stay focused on the actual acts to be successful.',
  vi: 'Khi ở nơi yên tĩnh, bạn sẽ suy nghĩ thấu đáo hơn về những dự định cho bản thân vì không ai có thể tác động đến những quyết định khiến bạn cảm thấy thoải mái. Bạn đang nghĩ cho cuộc sống của mình nên việc tập trung suy nghĩ vào lúc này sẽ giúp ích cho bạn về sau, khi phải tập trung vào những hành động thiết thực để thành công.',
};

export const P43_UNSTRESSED_DRILL: P43UnstressedDrillItem[] = [
  {
    word: 'being',
    ipa: "/'biː.ɪŋ/",
    meaning: 'đang ở / sự tồn tại',
    syllables: [
      { text: 'biː', stressed: true, vietRead: 'bí' },
      { text: 'ɪŋ', stressed: false, vietRead: 'ình' },
    ],
    unstressedIndices: [1],
    fullVietGuide: 'bí – ình',
    note: 'Âm /ɪŋ/ không có dấu (\') → đọc lướt xuống giọng thành "ình".',
  },
  {
    word: 'quiet',
    ipa: "/'kwaɪ.ət/",
    meaning: 'yên tĩnh',
    syllables: [
      { text: 'kwaɪ', stressed: true, vietRead: 'quái' },
      { text: 'ət', stressed: false, vietRead: 'ợt' },
    ],
    unstressedIndices: [1],
    fullVietGuide: 'quái – ợt',
    note: 'Âm /ət/ có /ə/ không nhấn → hạ giọng đọc nhẹ "ợt".',
  },
  {
    word: 'also',
    ipa: "/'ɔːl.səʊ/",
    meaning: 'cũng vậy',
    syllables: [
      { text: 'ɔːl', stressed: true, vietRead: 'ó-ồ' },
      { text: 'səʊ', stressed: false, vietRead: 'sầu' },
    ],
    unstressedIndices: [1],
    fullVietGuide: 'ól – sầu',
    note: 'Âm /səʊ/ không nhấn → thêm dấu huyền đọc thành "sầu".',
  },
  {
    word: 'zero',
    ipa: "/'zɪ.rəʊ/",
    meaning: 'số không',
    syllables: [
      { text: 'zɪ', stressed: true, vietRead: 'dí' },
      { text: 'rəʊ', stressed: false, vietRead: 'rầu' },
    ],
    unstressedIndices: [1],
    fullVietGuide: 'dí – rầu',
    note: 'Âm /rəʊ/ không nhấn → đọc hạ giọng như "rầu".',
  },
  {
    word: 'influence',
    ipa: "/'ɪn.flu.əns/",
    meaning: 'sự ảnh hưởng',
    syllables: [
      { text: 'ɪn', stressed: true, vietRead: 'ín' },
      { text: 'flu', stressed: false, vietRead: 'phlù' },
      { text: 'əns', stressed: false, vietRead: 'ờn.s' },
    ],
    unstressedIndices: [1, 2],
    fullVietGuide: 'ín – phlù – ờn.s',
    note: 'Từ 3 âm tiết: nhấn âm 1, cả 2 âm sau /flu/ và /əns/ đều thêm dấu huyền.',
  },
  {
    word: 'staying',
    ipa: "/'steɪ.ɪŋ/",
    meaning: 'đang giữ / ở lại',
    syllables: [
      { text: 'steɪ', stressed: true, vietRead: 'stấy' },
      { text: 'ɪŋ', stressed: false, vietRead: 'ình' },
    ],
    unstressedIndices: [1],
    fullVietGuide: 'stấy – ình',
    note: 'Âm /ɪŋ/ ở sau không nhấn → đọc nhẹ xuống giọng "ình".',
  },
  {
    word: 'comfort',
    ipa: "/'kʌm.fət/",
    meaning: 'sự thoải mái',
    syllables: [
      { text: 'kʌm', stressed: true, vietRead: 'cắm' },
      { text: 'fət', stressed: false, vietRead: 'phợt' },
    ],
    unstressedIndices: [1],
    fullVietGuide: 'cắm – phợt',
    note: 'Âm /fət/ có /ə/ không nhấn → đọc nhẹ "phợt", không đọc "phoót".',
  },
  {
    word: 'thinking',
    ipa: "/'θɪŋ.kɪŋ/",
    meaning: 'suy nghĩ',
    syllables: [
      { text: 'θɪŋ', stressed: true, vietRead: 'thính' },
      { text: 'kɪŋ', stressed: false, vietRead: 'kình' },
    ],
    unstressedIndices: [1],
    fullVietGuide: 'thính – kình',
    note: 'Âm /kɪŋ/ không nhấn → đọc dấu huyền "kình".',
  },
  {
    word: 'focus',
    ipa: "/'fəʊ.kəs/",
    meaning: 'tập trung',
    syllables: [
      { text: 'fəʊ', stressed: true, vietRead: 'phấu' },
      { text: 'kəs', stressed: false, vietRead: 'cờ.s' },
    ],
    unstressedIndices: [1],
    fullVietGuide: 'phấu – cờ.s',
    note: 'Âm /kəs/ có /ə/ không nhấn → đọc lướt "cờ.s".',
  },
  {
    word: 'benefit',
    ipa: "/'be.nɪ.fɪt/",
    meaning: 'lợi ích',
    syllables: [
      { text: 'be', stressed: true, vietRead: 'bé' },
      { text: 'nɪ', stressed: false, vietRead: 'nì' },
      { text: 'fɪt', stressed: false, vietRead: 'phịt' },
    ],
    unstressedIndices: [1, 2],
    fullVietGuide: 'bé – nì – phịt',
    note: 'Nhấn âm đầu /be/, 2 âm sau /nɪ/ và /fɪt/ đều hạ thấp thêm dấu huyền.',
  },
  {
    word: 'later',
    ipa: "/'leɪ.tə/",
    meaning: 'về sau',
    syllables: [
      { text: 'leɪ', stressed: true, vietRead: 'lấy' },
      { text: 'tə', stressed: false, vietRead: 'tờ' },
    ],
    unstressedIndices: [1],
    fullVietGuide: 'lấy – tờ',
    note: 'Âm /tə/ chứa /ə/ không nhấn → đọc gọn như "tờ".',
  },
  {
    word: 'successful',
    ipa: "/sək'ses.fʊl/",
    meaning: 'thành công',
    syllables: [
      { text: 'sək', stressed: false, vietRead: 'sợc' },
      { text: 'ses', stressed: true, vietRead: 'sét' },
      { text: 'fʊl', stressed: false, vietRead: 'phùl' },
    ],
    unstressedIndices: [0, 2],
    fullVietGuide: 'sợc – sét – phùl',
    note: 'Trọng âm rơi ở giữa /ses/ → cả âm đầu /sək/ và âm cuối /fʊl/ đều không nhấn!',
  },
];

// ---------------------------------------------------------------------------
// CHẶNG 2 · TRANG 44 – 47: Bài 8 · Bảng phiên âm tiếng Anh
// ---------------------------------------------------------------------------

export const P44_INTRO_WORDS = [
  { word: 'mini', ipa: "/'mɪ.ni/", meaning: 'nhỏ bé' },
  { word: 'famous', ipa: "/'feɪ.məs/", meaning: 'nổi tiếng' },
  { word: 'elephant', ipa: "/'e.lɪ.fənt/", meaning: 'con voi' },
];

export const P45_COMPARE_CARDS: P45CompareCard[] = [
  {
    id: 'one_letter_two_sounds',
    badge: 'Trang 45 · 1 chữ cái → 2 âm khác nhau',
    title: 'Cùng chữ [a] nhưng cách đọc hoàn toàn khác!',
    takeaway: 'Không thể nhìn mặt chữ [a] rồi đoán bừa — phải dựa vào phiên âm IPA.',
    left: {
      word: 'apple',
      ipa: "/'æ.pəl/",
      highlightLetter: 'a',
      sound: '[a] đọc là /æ/',
      meaning: 'QUẢ TÁO',
    },
    right: {
      word: 'maple',
      ipa: "/'meɪ.pəl/",
      highlightLetter: 'a',
      sound: '[a] đọc là /eɪ/',
      meaning: 'CÂY PHONG',
    },
  },
  {
    id: 'two_letters_one_sound',
    badge: 'Trang 46 · 2 chữ khác nhau → cùng 1 âm',
    title: 'Chữ [o] và chữ [u] nhưng đều đọc là /ʌ/!',
    takeaway: 'Hai nguyên âm viết khác nhau vẫn có thể phát ra cùng một âm thanh IPA.',
    left: {
      word: 'money',
      ipa: "/'mʌ.ni/",
      highlightLetter: 'o',
      sound: '[o] đọc là /ʌ/',
      meaning: 'TIỀN',
    },
    right: {
      word: 'hungry',
      ipa: "/'hʌŋ.gri/",
      highlightLetter: 'u',
      sound: '[u] đọc là /ʌ/',
      meaning: 'ĐÓI',
    },
  },
];

export const P46_IPA_GROUPS = {
  monophthongs: ['iː', 'ɪ', 'ʊ', 'uː', 'e', 'ə', 'ɜː', 'ɔː', 'æ', 'ʌ', 'ɑː', 'ɒ'],
  diphthongs: ['ɪə', 'eə', 'əʊ', 'aʊ', 'eɪ', 'aɪ', 'ɔɪ'],
  consonants: [
    'p', 'f', 't', 'θ', 'tʃ', 's', 'ʃ', 'k',
    'b', 'v', 'd', 'ð', 'dʒ', 'z', 'ʒ', 'g',
    'h', 'm', 'n', 'ŋ', 'r', 'l', 'w', 'j',
  ],
};

export const P47_IPA_CLASSIFY_WORDS: P47IpaClassifyWord[] = [
  {
    word: 'being',
    ipa: "/'biː.ɪŋ/",
    meaning: 'đang ở / tồn tại',
    tokens: [
      { symbol: 'b', role: 'consonant' },
      { symbol: 'iː', role: 'vowel' },
      { symbol: 'ɪ', role: 'vowel' },
      { symbol: 'ŋ', role: 'consonant' },
    ],
    vowelSummary: 'iː – ɪ',
    consonantSummary: 'b – ŋ',
  },
  {
    word: 'zero',
    ipa: "/'zɪ.rəʊ/",
    meaning: 'số không',
    tokens: [
      { symbol: 'z', role: 'consonant' },
      { symbol: 'ɪ', role: 'vowel' },
      { symbol: 'r', role: 'consonant' },
      { symbol: 'əʊ', role: 'vowel' },
    ],
    vowelSummary: 'ɪ – əʊ',
    consonantSummary: 'z – r',
  },
  {
    word: 'focus',
    ipa: "/'fəʊ.kəs/",
    meaning: 'tập trung',
    tokens: [
      { symbol: 'f', role: 'consonant' },
      { symbol: 'əʊ', role: 'vowel' },
      { symbol: 'k', role: 'consonant' },
      { symbol: 'ə', role: 'vowel' },
      { symbol: 's', role: 'consonant' },
    ],
    vowelSummary: 'əʊ – ə',
    consonantSummary: 'f – k – s',
  },
  {
    word: 'later',
    ipa: "/'leɪ.tə/",
    meaning: 'về sau',
    tokens: [
      { symbol: 'l', role: 'consonant' },
      { symbol: 'eɪ', role: 'vowel' },
      { symbol: 't', role: 'consonant' },
      { symbol: 'ə', role: 'vowel' },
    ],
    vowelSummary: 'eɪ – ə',
    consonantSummary: 'l – t',
  },
  {
    word: 'staying',
    ipa: "/'steɪ.ɪŋ/",
    meaning: 'đang giữ / ở lại',
    tokens: [
      { symbol: 's', role: 'consonant' },
      { symbol: 't', role: 'consonant' },
      { symbol: 'eɪ', role: 'vowel' },
      { symbol: 'ɪ', role: 'vowel' },
      { symbol: 'ŋ', role: 'consonant' },
    ],
    vowelSummary: 'eɪ – ɪ',
    consonantSummary: 's – t – ŋ',
  },
  {
    word: 'benefit',
    ipa: "/'be.nɪ.fɪt/",
    meaning: 'lợi ích',
    tokens: [
      { symbol: 'b', role: 'consonant' },
      { symbol: 'e', role: 'vowel' },
      { symbol: 'n', role: 'consonant' },
      { symbol: 'ɪ', role: 'vowel' },
      { symbol: 'f', role: 'consonant' },
      { symbol: 'ɪ', role: 'vowel' },
      { symbol: 't', role: 'consonant' },
    ],
    vowelSummary: 'e – ɪ – ɪ',
    consonantSummary: 'b – n – f – t',
  },
];

// ---------------------------------------------------------------------------
// CHẶNG 3 · TRANG 48 – 53: Bài 9 · Quy luật đặt dấu Trọng âm (')
// ---------------------------------------------------------------------------

export const P48_WHY_WRITE_IPA = [
  {
    num: '01',
    title: 'Bước trung gian bắt buộc',
    desc: 'Phiên âm là cầu nối giữa chữ viết và âm thanh. Với người học không sống ở môi trường bản ngữ, viết phiên âm quan trọng như tập viết chữ tiếng Việt.',
  },
  {
    num: '02',
    title: 'Thoát cảnh học vẹt',
    desc: 'Giúp bạn hiểu rõ TẠI SAO từ đó lại đọc như vậy, tự kiểm chứng đúng–sai thay vì chỉ bắt chước theo cảm tính.',
  },
  {
    num: '03',
    title: 'Nhớ từ vựng sâu gấp 3 lần',
    desc: 'Khi tự viết được phiên âm, não ghi nhớ đồng thời 3 kênh: Mặt chữ + Hình ảnh phiên âm + Âm thanh phát âm.',
  },
];

export const P49_RIGHT_WRONG_CASES: P49RightWrongItem[] = [
  {
    word: 'zero',
    question: "Vì sao dấu (') đặt trước phụ âm /z/ mà không đặt trước nguyên âm /ɪ/?",
    rightIpa: "/'zɪ.rəʊ/",
    wrongIpa: "/z'ɪ.rəʊ/",
    reason: "Quy luật #3: Âm nhấn trọng âm có 1 phụ âm /z/ đứng trước nguyên âm /ɪ/ → đặt (') trước /z/.",
  },
  {
    word: 'eleven',
    question: "Vì sao dấu (') đặt trước phụ âm /l/ mà không đặt trước /e/?",
    rightIpa: "/ɪ'le.vən/",
    wrongIpa: "/ɪ.l'e.vən/",
    reason: "Quy luật #3: Có 1 phụ âm /l/ đứng trước nguyên âm nhấn /e/ → đặt (') trước /l/.",
  },
  {
    word: 'inviting',
    question: "Vì sao dấu (') đặt trước phụ âm /v/ mà không đặt trước /aɪ/?",
    rightIpa: "/ɪn'vaɪ.tɪŋ/",
    wrongIpa: "/ɪn.v'aɪ.tɪŋ/",
    reason: "Quy luật #4 (TH2): /nv/ không phải nhóm phụ âm nên tách đôi, đặt (') trước phụ âm thứ hai /v/.",
  },
  {
    word: 'complain',
    question: "Vì sao dấu (') đặt trước phụ âm /p/ mà không đặt trước /l/?",
    rightIpa: "/kəm'pleɪn/",
    wrongIpa: "/kəmp'leɪn/",
    reason: "Quy luật #4 (TH1): [pl] là nhóm phụ âm dính liền → đặt (') trước phụ âm đầu tiên /p/ của nhóm!",
  },
];

export const P51_CONSONANT_CLUSTERS: ConsonantClusterRow[] = [
  {
    groupLabel: 'Nhóm đi với [l]',
    clusters: ['bl', 'cl', 'fl', 'gl', 'pl'],
    tip: 'Phụ âm đứng trước + [l] luôn dính liền thành 1 khối',
  },
  {
    groupLabel: 'Nhóm đi với [r]',
    clusters: ['br', 'cr', 'fr', 'gr', 'pr', 'tr', 'thr'],
    tip: 'Phụ âm đứng trước + [r] không bị tách rời',
  },
  {
    groupLabel: 'Nhóm 2 âm với [s]',
    clusters: ['sl', 'sm', 'sn', 'sr', 'sp', 'sk', 'st', 'sc', 'sw', 'sph', 'squ'],
    tip: '[s] mở đầu kết hợp với 1 phụ âm theo sau',
  },
  {
    groupLabel: 'Nhóm 3 âm với [s]',
    clusters: ['scr', 'shr', 'spl', 'spr', 'str'],
    tip: 'Mẹo nhớ: Nhóm 3 phụ âm thường LUÔN bắt đầu bằng [s]!',
  },
];

export const P50_RULE2_EXAMPLES: P50StressRuleExample[] = [
  {
    word: 'effort',
    ipa: "/'e.fət/",
    clusterOrPair: 'Trước /e/',
    explain: "Không có phụ âm đứng trước /e/ → đặt dấu (') ngay trước nguyên âm /e/.",
    meaning: 'nỗ lực',
  },
  {
    word: 'accident',
    ipa: "/'æk.sɪ.dənt/",
    clusterOrPair: 'Trước /æ/',
    explain: "Không có phụ âm đứng trước /æ/ → đặt dấu (') ngay trước nguyên âm /æ/.",
    meaning: 'tai nạn / tình cờ',
  },
];

export const P50_RULE3_EXAMPLES: P50StressRuleExample[] = [
  {
    word: 'zero',
    ipa: "/'zɪ.rəʊ/",
    clusterOrPair: 'Trước /z/',
    explain: "Có 1 phụ âm /z/ trước nguyên âm /ɪ/ → đặt dấu (') trước phụ âm /z/.",
    meaning: 'số không',
  },
  {
    word: 'eleven',
    ipa: "/ɪ'le.vən/",
    clusterOrPair: 'Trước /l/',
    explain: "Có 1 phụ âm /l/ trước nguyên âm /e/ → đặt dấu (') trước phụ âm /l/.",
    meaning: 'số 11',
  },
];

export const P51_CLUSTER_2_EXAMPLES: P50StressRuleExample[] = [
  { word: 'blanket', ipa: "/'blæŋ.kɪt/", clusterOrPair: "[bl] → /'bl/", explain: "Đặt (') trước phụ âm /b/", meaning: 'cái chăn' },
  { word: 'reply', ipa: "/rɪ'plaɪ/", clusterOrPair: "[pl] → /'pl/", explain: "Đặt (') trước phụ âm /p/", meaning: 'trả lời' },
  { word: 'flavor', ipa: "/'fleɪ.və/", clusterOrPair: "[fl] → /'fl/", explain: "Đặt (') trước phụ âm /f/", meaning: 'hương vị' },
  { word: 'classic', ipa: "/'klæ.sɪk/", clusterOrPair: "[cl] → /'kl/", explain: "Đặt (') trước phụ âm /k/", meaning: 'cổ điển' },
  { word: 'afraid', ipa: "/ə'freɪd/", clusterOrPair: "[fr] → /'fr/", explain: "Đặt (') trước phụ âm /f/", meaning: 'sợ hãi' },
  { word: 'broken', ipa: "/'brəʊ.kən/", clusterOrPair: "[br] → /'br/", explain: "Đặt (') trước phụ âm /b/", meaning: 'bị vỡ' },
  { word: 'depress', ipa: "/dɪ'pres/", clusterOrPair: "[pr] → /'pr/", explain: "Đặt (') trước phụ âm /p/", meaning: 'làm chán nản' },
  { word: 'agree', ipa: "/ə'griː/", clusterOrPair: "[gr] → /'gr/", explain: "Đặt (') trước phụ âm /g/", meaning: 'đồng ý' },
  { word: 'asleep', ipa: "/ə'sliːp/", clusterOrPair: "[sl] → /'sl/", explain: "Đặt (') trước phụ âm /s/", meaning: 'đang ngủ' },
  { word: 'starter', ipa: "/'stɑː.tə/", clusterOrPair: "[st] → /'st/", explain: "Đặt (') trước phụ âm /s/", meaning: 'món khai vị' },
  { word: 'discard', ipa: "/dɪ'skɑːd/", clusterOrPair: "[sk] → /'sk/", explain: "Đặt (') trước phụ âm /s/", meaning: 'vứt bỏ' },
  { word: 'disturb', ipa: "/dɪ'stɜːb/", clusterOrPair: "[st] → /'st/", explain: "Đặt (') trước phụ âm /s/", meaning: 'làm phiền' },
];

export const P52_CLUSTER_3_EXAMPLES: P50StressRuleExample[] = [
  { word: 'describe', ipa: "/dɪ'skraɪb/", clusterOrPair: "[scr] → /'skr/", explain: "Nhóm 3 phụ âm → đặt (') trước /s/", meaning: 'miêu tả' },
  { word: 'splendid', ipa: "/'splen.dɪd/", clusterOrPair: "[spl] → /'spl/", explain: "Nhóm 3 phụ âm → đặt (') trước /s/", meaning: 'lộng lẫy' },
  { word: 'bestride', ipa: "/bɪ'straɪd/", clusterOrPair: "[str] → /'str/", explain: "Nhóm 3 phụ âm → đặt (') trước /s/", meaning: 'đứng dạng chân' },
];

export const P52_NON_CLUSTER_EXAMPLES: P50StressRuleExample[] = [
  { word: 'inviting', ipa: "/ɪn'vaɪ.tɪŋ/", clusterOrPair: "[nv] → /n'v/", explain: "Không thuộc nhóm phụ âm → đặt (') trước phụ âm thứ hai /v/", meaning: 'lôi cuốn' },
  { word: 'important', ipa: "/ɪm'pɔː.tənt/", clusterOrPair: "[mp] → /m'p/", explain: "Không thuộc nhóm phụ âm → đặt (') trước phụ âm thứ hai /p/", meaning: 'quan trọng' },
  { word: 'example', ipa: "/ɪg'zæm.pl/", clusterOrPair: "[x] → /g'z/", explain: "Chữ [x] tách thành /gz/ không thuộc nhóm → đặt (') trước /z/", meaning: 'ví dụ' },
  { word: 'consider', ipa: "/kən'sɪ.dər/", clusterOrPair: "[ns] → /n's/", explain: "Không thuộc nhóm phụ âm → đặt (') trước phụ âm thứ hai /s/", meaning: 'cân nhắc' },
  { word: 'excitement', ipa: "/ɪk'saɪt.mənt/", clusterOrPair: "[x] → /k's/", explain: "Chữ [x] tách thành /ks/ không thuộc nhóm → đặt (') trước /s/", meaning: 'sự hào hứng' },
  { word: 'already', ipa: "/ɔːl're.di/", clusterOrPair: "[lr] → /l'r/", explain: "Không thuộc nhóm phụ âm → đặt (') trước phụ âm thứ hai /r/", meaning: 'đã xong rồi' },
];

export const P50_STRESS_PLACEMENT_DRILL: P50StressPlacementDrill[] = [
  {
    word: 'effort',
    meaning: 'nỗ lực (nhấn âm 1)',
    chunks: ['e', '.', 'f', 'ə', 't'],
    correctSlot: 0,
    finalIpa: "/'e.fət/",
    ruleLabel: 'Quy luật #2 (Không có phụ âm trước nguyên âm)',
    explanation: "Âm nhấn /e/ đứng ngay đầu từ, không có phụ âm trước → đặt dấu (') ngay trước /e/.",
  },
  {
    word: 'eleven',
    meaning: 'số 11 (nhấn âm 2)',
    chunks: ['ɪ', 'l', 'e', '.', 'v', 'ə', 'n'],
    correctSlot: 1,
    finalIpa: "/ɪ'le.vən/",
    ruleLabel: 'Quy luật #3 (Có 1 phụ âm trước nguyên âm)',
    explanation: "Trước nguyên âm nhấn /e/ có 1 phụ âm /l/ → đặt dấu (') ngay trước /l/.",
  },
  {
    word: 'afraid',
    meaning: 'sợ hãi (nhấn âm 2)',
    chunks: ['ə', 'f', 'r', 'eɪ', 'd'],
    correctSlot: 1,
    finalIpa: "/ə'freɪd/",
    ruleLabel: 'Quy luật #4 · TH1 (Nhóm 2 phụ âm fr)',
    explanation: "[fr] là nhóm phụ âm dính liền → đặt dấu (') trước phụ âm thứ nhất /f/.",
  },
  {
    word: 'describe',
    meaning: 'miêu tả (nhấn âm 2)',
    chunks: ['d', 'ɪ', 's', 'k', 'r', 'aɪ', 'b'],
    correctSlot: 2,
    finalIpa: "/dɪ'skraɪb/",
    ruleLabel: 'Quy luật #4 · TH1 (Nhóm 3 phụ âm scr)',
    explanation: "[scr] → /skr/ là nhóm 3 phụ âm mở đầu bằng [s] → đặt dấu (') trước /s/.",
  },
  {
    word: 'important',
    meaning: 'quan trọng (nhấn âm 2)',
    chunks: ['ɪ', 'm', 'p', 'ɔː', '.', 't', 'ə', 'n', 't'],
    correctSlot: 2,
    finalIpa: "/ɪm'pɔː.tənt/",
    ruleLabel: 'Quy luật #4 · TH2 (Không phải nhóm phụ âm)',
    explanation: "Hai phụ âm /mp/ KHÔNG thuộc nhóm phụ âm → tách đôi, đặt (') trước phụ âm thứ hai /p/.",
  },
  {
    word: 'example',
    meaning: 'ví dụ (nhấn âm 2)',
    chunks: ['ɪ', 'g', 'z', 'æ', 'm', '.', 'p', 'ə', 'l'],
    correctSlot: 2,
    finalIpa: "/ɪg'zæm.pəl/",
    ruleLabel: 'Quy luật #4 · TH2 ([x] → /g\'z/)',
    explanation: "Hai phụ âm /gz/ không thuộc nhóm phụ âm → đặt (') trước phụ âm thứ hai /z/.",
  },
];

// ---------------------------------------------------------------------------
// CHẶNG 4 · TRANG 54 – 58: Bài 10 · Quy luật Tách âm (.) & Thực hành Trang 58
// ---------------------------------------------------------------------------

export const P55_SPLIT_RULE1_EXAMPLES: P55SplitRuleExample[] = [
  {
    word: 'better',
    ipa: "/'be.tə/",
    focus: '1 phụ âm /t/ giữa 2 nguyên âm',
    explain: 'Đặt dấu chấm (.) ngay trước phụ âm /t/ → /t/ thuộc về âm tiết sau.',
    meaning: 'tốt hơn',
  },
  {
    word: 'planning',
    ipa: "/'plæ.nɪŋ/",
    focus: '1 phụ âm /n/ giữa 2 nguyên âm',
    explain: 'Đặt dấu chấm (.) ngay trước phụ âm /n/.',
    meaning: 'lên kế hoạch',
  },
  {
    word: 'estimate',
    ipa: "/'e.stɪ.meɪt/",
    focus: 'Cụm /st/ (nhóm) & 1 phụ âm /m/',
    explain: 'Đặt dấu (.) trước nhóm /st/ và trước phụ âm /m/.',
    meaning: 'ước lượng',
  },
  {
    word: 'elephant',
    ipa: "/'e.lɪ.fənt/",
    focus: 'Phụ âm /l/ và /f/ đứng giữa 2 nguyên âm',
    explain: 'Tách âm bằng cách đặt dấu (.) trước /l/ và trước /f/.',
    meaning: 'con voi',
  },
];

export const P56_SPLIT_CLUSTER_EXAMPLES: P55SplitRuleExample[] = [
  {
    word: 'program',
    ipa: "/'prəʊ.græm/",
    focus: '/gr/ là nhóm phụ âm',
    explain: 'Đặt dấu (.) trước phụ âm đầu tiên là /g/.',
    meaning: 'chương trình',
  },
  {
    word: 'complete',
    ipa: "/kəm'pliːt/",
    focus: '/pl/ là nhóm phụ âm',
    explain: "Âm sau nhấn trọng âm → đặt dấu (') trước phụ âm đầu tiên là /p/.",
    meaning: 'hoàn thành',
  },
  {
    word: 'hybrid',
    ipa: "/'haɪ.brɪd/",
    focus: '/br/ là nhóm phụ âm',
    explain: 'Đặt dấu (.) trước phụ âm đầu tiên là /b/.',
    meaning: 'lai ghép',
  },
  {
    word: 'concrete',
    ipa: "/'kɒŋ.kriːt/",
    focus: '/kr/ là nhóm phụ âm',
    explain: 'Đặt dấu (.) trước phụ âm đầu tiên là /k/ (tách với /ŋ/).',
    meaning: 'bê tông / cụ thể',
  },
];

export const P57_SPLIT_NON_CLUSTER_EXAMPLES: P55SplitRuleExample[] = [
  {
    word: 'subject',
    ipa: "/'sʌb.dʒɪkt/",
    focus: '/bdʒ/ → /b.dʒ/',
    explain: 'Hai phụ âm /b/ và /dʒ/ không thuộc nhóm phụ âm → đặt dấu (.) trước /dʒ/.',
    meaning: 'môn học / chủ đề',
  },
  {
    word: 'absent',
    ipa: "/'æb.sənt/",
    focus: '/bs/ → /b.s/',
    explain: 'Hai phụ âm /b/ và /s/ không thuộc nhóm phụ âm → đặt dấu (.) trước /s/.',
    meaning: 'vắng mặt',
  },
  {
    word: 'success',
    ipa: "/sək'ses/",
    focus: '/ks/ → /k\'s/',
    explain: "Hai phụ âm /k/ và /s/ không thuộc nhóm → đặt dấu (') trước phụ âm thứ hai /s/.",
    meaning: 'thành công',
  },
  {
    word: 'example',
    ipa: "/ɪg'zæm.pəl/",
    focus: '/mp/ → /m.p/',
    explain: 'Hai phụ âm /m/ và /p/ không thuộc nhóm → đặt dấu (.) trước phụ âm thứ hai /p/.',
    meaning: 'ví dụ',
  },
];

export const P58_PASSAGE = {
  en: "Explore key questions about the future you want. Is the life you see for yourself one where you aren't living for others? Why do you want a change? What could be a manageable change that can be made pretty much immediately? Asking questions like these can help you get to know yourself better and they also get you to rationalize your thoughts, instead of blindly dreaming.",
  vi: 'Trả lời những câu hỏi quan trọng về viễn cảnh tương lai mà bạn muốn. Có phải bạn sẽ sống vì bản thân chứ không vì ai khác? Tại sao bạn muốn thay đổi? Sự thay đổi nào có thể được thực hiện ngay lập tức? Những câu hỏi như vậy có thể giúp bạn hiểu rõ về bản thân hơn và nhìn nhận đúng suy nghĩ của mình, thay vì mơ mộng hão huyền.',
};

export const P58_SPLIT_DRILL: P58SplitDrillItem[] = [
  {
    word: 'pretty',
    rawIpa: "/'prɪti/",
    targetIpa: "/'prɪ.ti/",
    meaning: 'xinh đẹp / khá là',
    chunks: ["'pr", 'ɪ', 't', 'i'],
    correctGaps: [1],
    explanation: 'Có 1 phụ âm /t/ giữa 2 nguyên âm /ɪ/ và /i/ → đặt dấu (.) trước /t/.',
  },
  {
    word: 'future',
    rawIpa: "/'fjuːtʃə/",
    targetIpa: "/'fjuː.tʃə/",
    meaning: 'tương lai',
    chunks: ["'fj", 'uː', 'tʃ', 'ə'],
    correctGaps: [1],
    explanation: 'Âm /tʃ/ là 1 phụ âm đơn đứng giữa /uː/ và /ə/ → đặt dấu (.) trước /tʃ/.',
  },
  {
    word: 'living',
    rawIpa: "/'lɪvɪŋ/",
    targetIpa: "/'lɪ.vɪŋ/",
    meaning: 'đang sống',
    chunks: ["'l", 'ɪ', 'v', 'ɪ', 'ŋ'],
    correctGaps: [1],
    explanation: 'Có 1 phụ âm /v/ đứng giữa 2 nguyên âm /ɪ/ và /ɪ/ → đặt dấu (.) trước /v/.',
  },
  {
    word: 'manageable',
    rawIpa: "/'mænɪdʒəbəl/",
    targetIpa: "/'mæ.nɪ.dʒə.bəl/",
    meaning: 'có thể xoay xở được',
    chunks: ["'m", 'æ', 'n', 'ɪ', 'dʒ', 'ə', 'b', 'əl'],
    correctGaps: [1, 3, 5],
    explanation: 'Ba phụ âm đơn /n/, /dʒ/, /b/ lần lượt đứng giữa các nguyên âm → đặt dấu (.) trước cả 3 phụ âm đó!',
  },
  {
    word: 'exploring',
    rawIpa: "/ɪk'splɔːrɪŋ/",
    targetIpa: "/ɪk'splɔː.rɪŋ/",
    meaning: 'đang khám phá',
    chunks: ['ɪk', "'spl", 'ɔː', 'r', 'ɪŋ'],
    correctGaps: [2],
    explanation: "Âm 1–2 đã tách bằng dấu trọng âm (') trước nhóm /spl/. Giữa /ɔː/ và /ɪ/ có 1 phụ âm /r/ → đặt dấu (.) trước /r/.",
  },
  {
    word: 'dreaming',
    rawIpa: "/'driːmɪŋ/",
    targetIpa: "/'driː.mɪŋ/",
    meaning: 'mơ mộng',
    chunks: ["'dr", 'iː', 'm', 'ɪŋ'],
    correctGaps: [1],
    explanation: 'Có 1 phụ âm /m/ đứng giữa /iː/ và /ɪ/ → đặt dấu (.) trước /m/.',
  },
  {
    word: 'rationalize',
    rawIpa: "/'ræʃənəlaɪz/",
    targetIpa: "/'ræ.ʃə.nə.laɪz/",
    meaning: 'lý giải hợp lý',
    chunks: ["'r", 'æ', 'ʃ', 'ə', 'n', 'ə', 'l', 'aɪz'],
    correctGaps: [1, 3, 5],
    explanation: 'Các phụ âm đơn /ʃ/, /n/, /l/ nằm giữa các nguyên âm → đặt 3 dấu (.) trước /ʃ/, /n/ và /l/.',
  },
];

// ---------------------------------------------------------------------------
// CHẶNG 5 · TRANG 59 – 62: Phần II · Bài 11 · Quy luật đọc [a] không nhấn
// ---------------------------------------------------------------------------

export const P60_RULE1_SCHWA_A: P60UnstressedAExample[] = [
  {
    word: 'final',
    ipa: "/'faɪ.nəl/",
    stressedPart: 'Trọng âm ở [i]',
    unstressedAPart: '[a] trong [nal]',
    ipaOfA: '/ə/',
    vietGuide: 'phái – nờl',
    meaning: 'cuối cùng',
    note: '[a] không nhấn trọng âm → viết phiên âm là /ə/, đọc như [ờ].',
  },
  {
    word: 'accept',
    ipa: "/ək'sept/",
    stressedPart: 'Trọng âm ở [e]',
    unstressedAPart: '[a] ở đầu từ',
    ipaOfA: '/ə/',
    vietGuide: 'ợc – sép.t',
    meaning: 'chấp nhận',
    note: '[a] đứng đầu nhưng không nhấn → đọc lướt thành /ə/ [ờ].',
  },
  {
    word: 'important',
    ipa: "/ɪm'pɔː.tənt/",
    stressedPart: 'Trọng âm ở [or]',
    unstressedAPart: '[a] trong [tant]',
    ipaOfA: '/ə/',
    vietGuide: 'ìm – pó – tờnt',
    meaning: 'quan trọng',
    note: '[a] ở âm cuối không nhấn → viết phiên âm là /ə/.',
  },
  {
    word: 'mineral',
    ipa: "/'mɪ.nə.rəl/",
    stressedPart: 'Trọng âm ở [i]',
    unstressedAPart: '[a] trong [ral]',
    ipaOfA: '/ə/',
    vietGuide: 'mí – nờ – rờl',
    meaning: 'khoáng chất',
    note: '[a] ở âm cuối không nhấn → viết phiên âm là /ə/.',
  },
];

export const P61_RULE2_AE_A: P60UnstressedAExample[] = [
  {
    word: 'contact',
    ipa: "/'kɒn.tækt/",
    stressedPart: 'Trọng âm ở [con]',
    unstressedAPart: 'Chứa cụm [ac] không nhấn',
    ipaOfA: '/æ/',
    vietGuide: 'cón – tặc.t',
    meaning: 'liên lạc',
    note: 'Có chữ [ac] trong âm không nhấn → phiên âm /æk/, khi đọc thêm dấu huyền!',
  },
  {
    word: 'activity',
    ipa: "/æk'tɪ.vɪ.ti/",
    stressedPart: 'Trọng âm ở [ti]',
    unstressedAPart: 'Chứa cụm [ac] ở đầu từ',
    ipaOfA: '/æ/',
    vietGuide: 'ặc – tí – vì – tì',
    meaning: 'hoạt động',
    note: '[ac] không nhấn trọng âm → phiên âm /æk/, hạ giọng thêm dấu huyền.',
  },
];

export const P62_RULE3_EI_A: P60UnstressedAExample[] = [
  {
    word: 'decade',
    ipa: "/'de.keɪd/",
    stressedPart: 'Trọng âm ở [de]',
    unstressedAPart: '[a] trong [cade]',
    ipaOfA: '/eɪ/',
    vietGuide: 'dé – kềi.d',
    meaning: 'thập kỷ (10 năm)',
    note: '[a] không nhấn nhưng phiên âm là /eɪ/ → thêm dấu huyền khi đọc.',
  },
  {
    word: 'elevator',
    ipa: "/'e.lə.veɪ.tə/",
    stressedPart: 'Trọng âm ở [e] đầu',
    unstressedAPart: '[a] trong [va]',
    ipaOfA: '/eɪ/',
    vietGuide: 'é – lờ – vầy – tờ',
    meaning: 'thang máy',
    note: '[a] không nhấn viết phiên âm /eɪ/ → đọc thấp giọng thêm dấu huyền.',
  },
];

export const P62_PRACTICE_ITEMS: P62PracticeAItem[] = [
  {
    word: 'amaze',
    ipa: "/ə'meɪz/",
    stressedLabel: '[ma]',
    stressedIpa: "/'meɪz/",
    aPartLabel: '[a]',
    correctIpa: '/ə/',
    meaning: 'làm kinh ngạc',
    explain: 'Trọng âm rơi vào [ma] → [a] đầu từ không nhấn nên viết phiên âm là /ə/.',
  },
  {
    word: 'natural',
    ipa: "/'næ.tʃə.rəl/",
    stressedLabel: '[na]',
    stressedIpa: "/'næ/",
    aPartLabel: '[ral]',
    correctIpa: '/ə/',
    meaning: 'tự nhiên',
    explain: 'Trọng âm ở [na] → [a] trong [ral] không nhấn, đọc thành /ə/.',
  },
  {
    word: 'vital',
    ipa: "/'vaɪ.təl/",
    stressedLabel: '[vi]',
    stressedIpa: "/'vaɪ/",
    aPartLabel: '[tal]',
    correctIpa: '/ə/',
    meaning: 'thiết yếu / sống còn',
    explain: 'Trọng âm ở [vi] → [a] trong [tal] không nhấn, viết phiên âm là /ə/.',
  },
  {
    word: 'Canada',
    ipa: "/'kæ.nə.də/",
    stressedLabel: '[ca]',
    stressedIpa: "/'kæ/",
    aPartLabel: '[na] · [da]',
    correctIpa: '/ə/',
    meaning: 'nước Canada',
    explain: 'Nhấn âm đầu [ca], cả hai chữ [a] ở [na] và [da] đều không nhấn → đọc /ə/ – /ə/!',
  },
  {
    word: 'Canadian',
    ipa: "/kə'neɪ.di.ən/",
    stressedLabel: '[na]',
    stressedIpa: "/'neɪ/",
    aPartLabel: '[ca]',
    correctIpa: '/ə/',
    meaning: 'người Canada',
    explain: 'Khác Canada! Trọng âm chuyển sang [na] → [ca] thành không nhấn nên đọc /kə/!',
  },
  {
    word: 'extra',
    ipa: "/'eks.trə/",
    stressedLabel: '[ex]',
    stressedIpa: "/'eks/",
    aPartLabel: '[tra]',
    correctIpa: '/ə/',
    meaning: 'thêm / phụ trội',
    explain: 'Trọng âm ở [ex] → [a] trong [tra] không nhấn nên viết phiên âm là /ə/.',
  },
  {
    word: 'activity',
    ipa: "/æk'tɪ.vɪ.ti/",
    stressedLabel: '[ti]',
    stressedIpa: "/'tɪ/",
    aPartLabel: '[ac]',
    correctIpa: '/æ/',
    meaning: 'hoạt động (Ôn QL #2)',
    explain: 'Có cụm [ac] ở âm không nhấn → áp dụng Quy luật #2: viết là /æ/ và đọc thêm dấu huyền.',
    isBonus: true,
  },
  {
    word: 'elevator',
    ipa: "/'e.lə.veɪ.tə/",
    stressedLabel: '[e]',
    stressedIpa: "/'e/",
    aPartLabel: '[va]',
    correctIpa: '/eɪ/',
    meaning: 'thang máy (Ôn QL #3)',
    explain: 'Áp dụng Quy luật #3: chữ [a] trong [va] không nhấn nhưng phiên âm là /eɪ/ (thêm dấu huyền).',
    isBonus: true,
  },
];
