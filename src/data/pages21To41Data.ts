import { SyllablePiece } from './curriculumData';

// ========= TRANG 21 – 22: THỰC HÀNH BÀI 2 =========
export const BOOK_THREE_GOALS_P21 = [
  {
    num: '01',
    title: 'Nhìn mặt chữ tự viết phiên âm',
    desc: 'Không còn phụ thuộc vào việc mở từ điển cho từng từ như cách học cũ.',
  },
  {
    num: '02',
    title: 'Một quy luật đọc hàng vạn từ',
    desc: 'Thay vì học từ nào biết từ đó, nắm hệ thống quy luật để tự đánh vần mọi từ mới.',
  },
  {
    num: '03',
    title: 'Đủ hiểu sâu để dạy lại người khác',
    desc: 'Khi nắm rõ bản chất từng âm, bạn có thể hướng dẫn lại cho bạn bè hoặc con nhỏ đọc chuẩn.',
  },
];

export const PRACTICE_P22_CARDS = [
  {
    word: 'plan',
    ipa: '/plæn/',
    meaning: 'kế hoạch',
    points: ['Chữ [a] viết phiên âm là /æ/'],
  },
  {
    word: 'make',
    ipa: '/meɪk/',
    meaning: 'làm, tạo ra',
    points: ['Chữ [a] viết phiên âm là /eɪ/', 'Chữ [e] cuối là âm câm'],
  },
  {
    word: 'future',
    ipa: '/ˈfjuː.tʃə/',
    meaning: 'tương lai',
    points: [
      'Chữ [u] đầu tiên viết phiên âm là /juː/',
      'Chữ [t] viết phiên âm là /tʃ/',
      'Cụm [ure] viết phiên âm là /ə/',
    ],
  },
  {
    word: 'success',
    ipa: '/səkˈses/',
    meaning: 'sự thành công',
    points: [
      'Chữ [u] không nhấn viết phiên âm là /ə/',
      'Chữ [c] đầu tiên viết phiên âm là /k/',
      'Chữ [c] thứ hai (+ e) viết phiên âm là /s/',
    ],
  },
];

export const DICT_LOOKUP_P22 = [
  {
    word: 'plan',
    ipa: '/plæn/',
    viet: 'plen',
    note: '1 âm tiết · [a] đọc /æ/',
  },
  {
    word: 'success',
    ipa: '/səkˈses/',
    viet: 'sờk - ses—',
    note: '2 âm tiết · nhấn âm 2 · [cc] → /k/ + /s/',
  },
  {
    word: 'life',
    ipa: '/laɪf/',
    viet: 'laiph',
    note: '1 âm tiết · [i + 1 phụ âm + e] → /aɪ/',
  },
];

// ========= TRANG 23 – 25: BÀI 3 SỐ LƯỢNG ÂM TIẾT =========
export interface SyllableCaseRow {
  word: string;
  letterVowelCount: number;
  letterVowels: string;
  ipa: string;
  ipaVowels: string[];
  syllableCount: number;
  note: string;
}

export const SYLLABLE_CASES_P24: {
  id: 'equal' | 'different' | 'special_y';
  title: string;
  subtitle: string;
  tone: 'emerald' | 'red' | 'blue';
  rows: SyllableCaseRow[];
}[] = [
  {
    id: 'equal',
    title: 'Trường hợp 1 · Mặt chữ = Phiên âm',
    subtitle: 'Số lượng nguyên âm ở mặt chữ và phiên âm bằng nhau',
    tone: 'emerald',
    rows: [
      {
        word: 'pen',
        letterVowelCount: 1,
        letterVowels: 'e',
        ipa: '/pen/',
        ipaVowels: ['/e/'],
        syllableCount: 1,
        note: '1 chữ nguyên âm = 1 nguyên âm IPA → 1 âm tiết',
      },
      {
        word: 'pencil',
        letterVowelCount: 2,
        letterVowels: 'e, i',
        ipa: '/ˈpen.səl/',
        ipaVowels: ['/e/', '/ə/'],
        syllableCount: 2,
        note: '2 chữ nguyên âm = 2 nguyên âm IPA → 2 âm tiết',
      },
      {
        word: 'calendar',
        letterVowelCount: 3,
        letterVowels: 'a, e, a',
        ipa: '/ˈkæ.lən.də/',
        ipaVowels: ['/æ/', '/ə/', '/ə/'],
        syllableCount: 3,
        note: '3 chữ nguyên âm = 3 nguyên âm IPA → 3 âm tiết',
      },
    ],
  },
  {
    id: 'different',
    title: 'Trường hợp 2 · Mặt chữ ≠ Phiên âm',
    subtitle: 'Đếm theo mặt chữ sẽ BỊ SAI — bắt buộc phải đếm nguyên âm trong PHIÊN ÂM!',
    tone: 'red',
    rows: [
      {
        word: 'make',
        letterVowelCount: 2,
        letterVowels: 'a, e',
        ipa: '/meɪk/',
        ipaVowels: ['/eɪ/'],
        syllableCount: 1,
        note: 'Mặt chữ có 2 nguyên âm (a, e) nhưng [e] câm → chỉ có 1 âm /eɪ/ = 1 âm tiết!',
      },
      {
        word: 'believe',
        letterVowelCount: 4,
        letterVowels: 'e, i, e, e',
        ipa: '/bɪˈliːv/',
        ipaVowels: ['/ɪ/', '/iː/'],
        syllableCount: 2,
        note: 'Mặt chữ tới 4 nguyên âm nhưng phiên âm chỉ có 2 (/ɪ/ - /iː/) = 2 âm tiết!',
      },
      {
        word: 'national',
        letterVowelCount: 4,
        letterVowels: 'a, i, o, a',
        ipa: '/ˈnæ.ʃə.nəl/',
        ipaVowels: ['/æ/', '/ə/', '/ə/'],
        syllableCount: 3,
        note: 'Cụm [io] sau [t] gộp thành 1 âm /ə/ → 4 chữ nhưng chỉ có 3 âm tiết!',
      },
    ],
  },
  {
    id: 'special_y',
    title: 'Trường hợp 3 · [y] là Nguyên âm',
    subtitle: 'Nhớ Bài 1: [y] đứng ở giữa hoặc cuối từ cũng tạo thành nguyên âm & âm tiết',
    tone: 'blue',
    rows: [
      {
        word: 'gym',
        letterVowelCount: 1,
        letterVowels: 'y',
        ipa: '/dʒɪm/',
        ipaVowels: ['/ɪ/'],
        syllableCount: 1,
        note: 'Không có a, e, i, o, u nhưng [y] ở giữa từ là nguyên âm /ɪ/ → 1 âm tiết',
      },
      {
        word: 'lyric',
        letterVowelCount: 2,
        letterVowels: 'y, i',
        ipa: '/ˈlɪ.rɪk/',
        ipaVowels: ['/ɪ/', '/ɪ/'],
        syllableCount: 2,
        note: 'Cả [y] và [i] đều đọc /ɪ/ → 2 âm tiết',
      },
      {
        word: 'dynamite',
        letterVowelCount: 4,
        letterVowels: 'y, a, i, e',
        ipa: '/ˈdaɪ.nə.maɪt/',
        ipaVowels: ['/aɪ/', '/ə/', '/aɪ/'],
        syllableCount: 3,
        note: 'Mặt chữ 4 nguyên âm (gồm y), chữ [e] cuối câm → 3 âm tiết!',
      },
    ],
  },
];

export const PRACTICE_SYLLABLE_P25 = [
  {
    word: 'plan',
    ipa: '/plæn/',
    letterVowels: 1,
    ipaVowels: 1,
    ipaList: ['/æ/'],
    answer: 1,
    explain: 'Chữ viết có 1 nguyên âm [a], phiên âm có 1 nguyên âm /æ/ → 1 âm tiết.',
  },
  {
    word: 'make',
    ipa: '/meɪk/',
    letterVowels: 2,
    ipaVowels: 1,
    ipaList: ['/eɪ/'],
    answer: 1,
    explain: 'Chữ viết có 2 nguyên âm [a, e], nhưng phiên âm chỉ có 1 nguyên âm đôi /eɪ/ → 1 âm tiết!',
  },
  {
    word: 'future',
    ipa: '/ˈfjuː.tʃə/',
    letterVowels: 3,
    ipaVowels: 2,
    ipaList: ['/uː/', '/ə/'],
    answer: 2,
    explain: 'Chữ viết có 3 nguyên âm [u, u, e], phiên âm có 2 nguyên âm (/uː/ và /ə/) → 2 âm tiết.',
  },
  {
    word: 'successful',
    ipa: '/səkˈses.fʊl/',
    letterVowels: 3,
    ipaVowels: 3,
    ipaList: ['/ə/', '/e/', '/ʊ/'],
    answer: 3,
    explain: 'Chữ viết có 3 nguyên âm [u, e, u], phiên âm có 3 nguyên âm (/ə/, /e/, /ʊ/) → 3 âm tiết.',
  },
];

// ========= TRANG 26 – 28: BÀI 4 DẤU HIỆU TRỌNG ÂM =========
export const STRESS_SHOWCASE_P26_27 = [
  {
    word: 'moment',
    pos: 'noun',
    ukIpa: '/ˈməʊ.mənt/',
    usIpa: '/ˈməʊ.mənt/',
    stressedLetter: '[o]',
    stressedIpa: '/əʊ/',
    position: 'Âm 1',
    explain: 'Dấu (\') đứng trước âm /məʊ/ nên [o] là âm nhấn trọng âm và đọc là /əʊ/.',
    syllables: [
      { text: 'mo', ipa: 'ˈməʊ', vietTone: 'mấu', stress: 'primary' as const },
      { text: 'ment', ipa: 'mənt', vietTone: 'mờnt', stress: 'unstressed' as const },
    ],
  },
  {
    word: 'connect',
    pos: 'verb',
    ukIpa: '/kəˈnekt/',
    usIpa: '/kəˈnekt/',
    stressedLetter: '[e]',
    stressedIpa: '/e/',
    position: 'Âm 2 (cuối)',
    explain: 'Dấu (\') đứng trước âm /nekt/ nên [e] là âm nhấn trọng âm và đọc là /e/.',
    syllables: [
      { text: 'con', ipa: 'kə', vietTone: 'kờ', stress: 'unstressed' as const },
      { text: 'nect', ipa: 'ˈnekt', vietTone: 'nek—t', stress: 'primary' as const, endStressNoSac: true },
    ],
  },
  {
    word: 'important',
    pos: 'adjective',
    ukIpa: '/ɪmˈpɔː.tənt/',
    usIpa: '/ɪmˈpɔːrtnt/',
    stressedLetter: '[or]',
    stressedIpa: '/ɔː/',
    position: 'Âm 2 (giữa)',
    explain: 'Dấu (\') đứng trước âm /pɔː/ nên [or] là âm nhấn trọng âm và đọc là /ɔː/.',
    syllables: [
      { text: 'im', ipa: 'ɪm', vietTone: 'ìm', stress: 'unstressed' as const },
      { text: 'por', ipa: 'ˈpɔː', vietTone: 'pó', stress: 'primary' as const },
      { text: 'tant', ipa: 'tənt', vietTone: 'tờnt', stress: 'unstressed' as const },
    ],
  },
];

export const ONE_VS_MULTI_P27 = [
  { word: 'whole', ipa: '/həʊl/', note: 'Từ 1 âm tiết → KHÔNG có dấu (\'), không cần xác định trọng âm' },
  { word: 'building', ipa: '/ˈbɪl.dɪŋ/', note: 'Từ 2 âm tiết → Trọng âm (\') ở âm đầu tiên' },
  { word: 'educate', ipa: '/ˈe.dʒʊ.keɪt/', note: 'Từ 3 âm tiết → Trọng âm (\') ở âm đầu tiên' },
];

export interface StressDrillWord {
  word: string;
  ipa: string;
  syllableLabels: string[];
  stressedIndex: number; // 0-based
  unstressedIndices: number[]; // 0-based (used in Bài 5 Trang 32!)
}

export const DRILL_12_WORDS_P28_P32: StressDrillWord[] = [
  { word: 'thinking', ipa: '/ˈθɪŋ.kɪŋ/', syllableLabels: ['think', 'ing'], stressedIndex: 0, unstressedIndices: [1] },
  { word: 'about', ipa: '/əˈbaʊt/', syllableLabels: ['a', 'bout'], stressedIndex: 1, unstressedIndices: [0] },
  { word: 'future', ipa: '/ˈfjuː.tʃə/', syllableLabels: ['fu', 'ture'], stressedIndex: 0, unstressedIndices: [1] },
  { word: 'yourself', ipa: '/jɔːˈself/', syllableLabels: ['your', 'self'], stressedIndex: 1, unstressedIndices: [0] },
  { word: 'without', ipa: '/wɪˈðaʊt/', syllableLabels: ['with', 'out'], stressedIndex: 1, unstressedIndices: [0] },
  { word: 'disturb', ipa: '/dɪsˈtɜːb/', syllableLabels: ['dis', 'turb'], stressedIndex: 1, unstressedIndices: [0] },
  { word: 'planning', ipa: '/ˈplæ.nɪŋ/', syllableLabels: ['plan', 'ning'], stressedIndex: 0, unstressedIndices: [1] },
  { word: 'successful', ipa: '/səkˈses.fʊl/', syllableLabels: ['suc', 'cess', 'ful'], stressedIndex: 1, unstressedIndices: [0, 2] },
  { word: 'mindset', ipa: '/ˈmaɪnd.set/', syllableLabels: ['mind', 'set'], stressedIndex: 0, unstressedIndices: [1] },
  { word: 'necessity', ipa: '/nɪˈse.sɪ.ti/', syllableLabels: ['ne', 'ces', 'si', 'ty'], stressedIndex: 1, unstressedIndices: [0, 2, 3] },
  { word: 'distraction', ipa: '/dɪsˈtræk.ʃən/', syllableLabels: ['dis', 'trac', 'tion'], stressedIndex: 1, unstressedIndices: [0, 2] },
  { word: 'being', ipa: '/ˈbiː.ɪŋ/', syllableLabels: ['be', 'ing'], stressedIndex: 0, unstressedIndices: [1] },
];

// ========= TRANG 29 – 31: BÀI 5 ÂM KHÔNG NHẤN =========
export const UNSTRESSED_BREAKDOWN_P30_31 = [
  {
    word: 'moment',
    ipa: '/ˈməʊ.mənt/',
    parts: [
      { label: 'Âm 1', text: '[o] /ˈməʊ/', isStressed: true, role: 'Âm nhấn trọng âm' },
      { label: 'Âm 2', text: '[e] /mənt/', isStressed: false, role: 'Âm KHÔNG nhấn' },
    ],
  },
  {
    word: 'connect',
    ipa: '/kəˈnekt/',
    parts: [
      { label: 'Âm 1', text: '[o] /kə/', isStressed: false, role: 'Âm KHÔNG nhấn' },
      { label: 'Âm 2', text: '[e] /ˈnekt/', isStressed: true, role: 'Âm nhấn trọng âm' },
    ],
  },
  {
    word: 'important',
    ipa: '/ɪmˈpɔː.tənt/',
    parts: [
      { label: 'Âm 1', text: '[im] /ɪm/', isStressed: false, role: 'Âm KHÔNG nhấn' },
      { label: 'Âm 2', text: '[por] /ˈpɔː/', isStressed: true, role: 'Âm nhấn trọng âm' },
      { label: 'Âm 3', text: '[tant] /tənt/', isStressed: false, role: 'Âm KHÔNG nhấn' },
    ],
  },
];

// ========= TRANG 33 – 38: BÀI 6 QUY TẮC ĐỌC TRỌNG ÂM =========
export interface StressReadingExample {
  word: string;
  ipa: string;
  stressPart: string;
  ruleText: string;
  vietIllustration: string;
  type: 'start_mid' | 'end';
  syllables: SyllablePiece[];
}

export const STRESS_READING_EXAMPLES_P34_37: StressReadingExample[] = [
  {
    word: 'mini',
    ipa: '/ˈmɪ.ni/',
    stressPart: '/ˈmɪ/',
    ruleText: 'Trọng âm đầu từ → thêm dấu sắc vào /ˈmɪ/',
    vietIllustration: '[ mí ]',
    type: 'start_mid',
    syllables: [
      { text: 'mi', ipa: 'ˈmɪ', vietTone: 'mí', stress: 'primary' },
      { text: 'ni', ipa: 'ni', vietTone: 'nì', stress: 'unstressed' },
    ],
  },
  {
    word: 'famous',
    ipa: '/ˈfeɪ.məs/',
    stressPart: '/ˈfeɪ/',
    ruleText: 'Trọng âm đầu từ → thêm dấu sắc vào /ˈfeɪ/',
    vietIllustration: '[ phấy ]',
    type: 'start_mid',
    syllables: [
      { text: 'fa', ipa: 'ˈfeɪ', vietTone: 'phấy', stress: 'primary' },
      { text: 'mous', ipa: 'məs', vietTone: 'mờ.s', stress: 'unstressed' },
    ],
  },
  {
    word: 'elephant',
    ipa: '/ˈe.lɪ.fənt/',
    stressPart: '/ˈe/',
    ruleText: 'Trọng âm đầu từ → thêm dấu sắc vào /ˈe/',
    vietIllustration: '[ é ]',
    type: 'start_mid',
    syllables: [
      { text: 'e', ipa: 'ˈe', vietTone: 'é', stress: 'primary' },
      { text: 'le', ipa: 'lɪ', vietTone: 'lì', stress: 'unstressed' },
      { text: 'phant', ipa: 'fənt', vietTone: 'phờn.th', stress: 'unstressed' },
    ],
  },
  {
    word: 'important',
    ipa: '/ɪmˈpɔː.tənt/',
    stressPart: '/ˈpɔː/',
    ruleText: 'Trọng âm giữa từ → thêm dấu sắc vào /ˈpɔː/',
    vietIllustration: '[ pó ]',
    type: 'start_mid',
    syllables: [
      { text: 'im', ipa: 'ɪm', vietTone: 'ìm', stress: 'unstressed' },
      { text: 'por', ipa: 'ˈpɔː', vietTone: 'pó', stress: 'primary' },
      { text: 'tant', ipa: 'tənt', vietTone: 'tờnt', stress: 'unstressed' },
    ],
  },
  {
    word: 'before',
    ipa: '/bɪˈfɔː/',
    stressPart: '/ˈfɔː/',
    ruleText: 'Trọng âm cuối từ → đọc /ˈfɔː/ kéo dài, KHÔNG dấu sắc',
    vietIllustration: '[ pho— ]',
    type: 'end',
    syllables: [
      { text: 'be', ipa: 'bɪ', vietTone: 'bì', stress: 'unstressed' },
      { text: 'fore', ipa: 'ˈfɔː', vietTone: 'pho—', stress: 'primary', endStressNoSac: true },
    ],
  },
  {
    word: 'afraid',
    ipa: '/əˈfreɪd/',
    stressPart: '/ˈfreɪd/',
    ruleText: 'Trọng âm cuối từ → đọc /eɪ/ kéo dài, KHÔNG dấu sắc',
    vietIllustration: '[ ph.rây— ]',
    type: 'end',
    syllables: [
      { text: 'a', ipa: 'ə', vietTone: 'ờ', stress: 'unstressed' },
      { text: 'fraid', ipa: 'ˈfreɪd', vietTone: 'ph.rây—', stress: 'primary', endStressNoSac: true },
    ],
  },
  {
    word: 'repeat',
    ipa: '/rɪˈpiːt/',
    stressPart: '/ˈpiːt/',
    ruleText: 'Trọng âm cuối từ → đọc /iː/ kéo dài, KHÔNG dấu sắc',
    vietIllustration: '[ pi.th— ]',
    type: 'end',
    syllables: [
      { text: 're', ipa: 'rɪ', vietTone: 'rì', stress: 'unstressed' },
      { text: 'peat', ipa: 'ˈpiːt', vietTone: 'pi.th—', stress: 'primary', endStressNoSac: true },
    ],
  },
];

export const PRACTICE_P38_WORDS = [
  { word: 'being', ipa: '/ˈbiː.ɪŋ/', stressedIpa: '/biː/', viet: 'bí - ìng' },
  { word: 'quiet', ipa: '/ˈkwaɪ.ət/', stressedIpa: '/kwaɪ/', viet: 'quái - ợt' },
  { word: 'also', ipa: '/ˈɔːl.səʊ/', stressedIpa: '/ɔːl/', viet: 'óol - sầu' },
  { word: 'zero', ipa: '/ˈzɪ.rəʊ/', stressedIpa: '/zɪ/', viet: 'zí - rầu' },
  { word: 'influence', ipa: '/ˈɪn.flʊ.əns/', stressedIpa: '/ɪn/', viet: 'ín - phlù - ờns' },
  { word: 'staying', ipa: '/ˈsteɪ.ɪŋ/', stressedIpa: '/steɪ/', viet: 'stấy - ìng' },
  { word: 'benefit', ipa: '/ˈbe.nɪ.fɪt/', stressedIpa: '/be/', viet: 'bé - nì - phịt' },
  { word: 'later', ipa: '/ˈleɪ.tə/', stressedIpa: '/leɪ/', viet: 'lấy - tờ' },
];

// ========= TRANG 39 – 41: BÀI 7 CÁCH ĐỌC ÂM KHÔNG NHẤN =========
export const FULL_TONE_BLEND_P40_41 = [
  {
    word: 'mini',
    ipa: '/ˈmɪ.ni/',
    stressed: { ipa: '/ˈmɪ/', viet: 'mí', rule: 'Trọng âm đầu từ → thêm dấu sắc' },
    unstressed: { ipa: '/nɪ/', viet: 'nì', rule: 'Không có dấu (\') → thêm dấu huyền' },
    combined: 'mí – nì',
    syllables: [
      { text: 'mi', ipa: 'ˈmɪ', vietTone: 'mí', stress: 'primary' as const },
      { text: 'ni', ipa: 'nɪ', vietTone: 'nì', stress: 'unstressed' as const },
    ],
  },
  {
    word: 'famous',
    ipa: '/ˈfeɪ.məs/',
    stressed: { ipa: '/ˈfeɪ/', viet: 'phấy', rule: 'Trọng âm đầu từ → thêm dấu sắc' },
    unstressed: {
      ipa: '/məs/',
      viet: 'mờ.s',
      rule: 'Âm /ə/ đọc giống [ờ] tiếng Việt (ơ – huyền – ờ), không đọc là "ơ"!',
    },
    combined: 'phấy – mờ.s',
    syllables: [
      { text: 'fa', ipa: 'ˈfeɪ', vietTone: 'phấy', stress: 'primary' as const },
      { text: 'mous', ipa: 'məs', vietTone: 'mờ.s', stress: 'unstressed' as const },
    ],
  },
  {
    word: 'elephant',
    ipa: '/ˈe.lɪ.fənt/',
    stressed: { ipa: '/ˈe/', viet: 'é', rule: 'Trọng âm đầu từ → thêm dấu sắc' },
    unstressed: {
      ipa: '/lɪ/ & /fənt/',
      viet: 'lì – phờn.th',
      rule: 'Cả 2 âm sau không có dấu (\') → /ɪ/ đọc [ì], /ə/ đọc [ờ]',
    },
    combined: 'é – lì – phờn.th',
    syllables: [
      { text: 'e', ipa: 'ˈe', vietTone: 'é', stress: 'primary' as const },
      { text: 'le', ipa: 'lɪ', vietTone: 'lì', stress: 'unstressed' as const },
      { text: 'phant', ipa: 'fənt', vietTone: 'phờn.th', stress: 'unstressed' as const },
    ],
  },
];
