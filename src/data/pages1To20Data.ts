import { SyllablePiece } from './curriculumData';

export const BOOK_HIGHLIGHTS_P1_2 = [
  {
    num: '01',
    title: 'Quy luật logic đọc từ độc nhất',
    desc: 'Hệ thống quy luật kết tinh sau hơn 13 năm nghiên cứu (2009–2022), móc nối chặt chẽ giữa từng bài học.',
  },
  {
    num: '02',
    title: 'Nói chuẩn không cần tra từ điển',
    desc: 'Nhìn mặt chữ tự suy ra phiên âm hàng nghìn, hàng vạn từ mới ngay cả khi chưa từng gặp trước đó.',
  },
  {
    num: '03',
    title: 'Tự sửa lỗi sai không cần bắt chước',
    desc: 'Hiểu rõ bản chất vì sao mình đọc sai để tự sửa ngay lập tức thay vì nghe lặp lại thụ động.',
  },
  {
    num: '04',
    title: 'Sơ đồ tư duy cho mỗi bài học',
    desc: 'Mỗi quy luật đều có Mindmap tổng kết giúp học sinh nhìn một lần là nhớ sâu và dùng trọn đời.',
  },
];

export const TOC_PARTS_P3_9 = [
  { roman: 'Phần I', title: 'Quy luật Tổng quan', lessons: 'Bài 1 – 10', page: 'tr. 15', lessonId: 'l-p1-1' },
  { roman: 'Phần II', title: 'Quy luật đọc Âm Không Nhấn', lessons: 'Bài 11 – 17', page: 'tr. 59', lessonId: 'l-p2-1' },
  { roman: 'Phần III', title: 'Quy luật đọc Âm [A]', lessons: 'Bài 18 – 39', page: 'tr. 87', lessonId: 'l-p3-1' },
  { roman: 'Phần IV', title: 'Quy luật đọc Âm [E]', lessons: 'Bài 40 – 57', page: 'tr. 155', lessonId: 'l-p4-1' },
  { roman: 'Phần V', title: 'Quy luật đọc Âm [I]', lessons: 'Bài 58 – 73', page: 'tr. 211', lessonId: 'l-p5-1' },
  { roman: 'Phần VI', title: 'Quy luật đọc Âm [O]', lessons: 'Bài 74 – 91', page: 'tr. 259', lessonId: 'l-p6-1' },
  { roman: 'Phần VII', title: 'Quy luật đọc Âm [U]', lessons: 'Bài 92 – 107', page: 'tr. 313', lessonId: 'l-p7-1' },
  { roman: 'Phần VIII', title: 'Quy luật đọc Âm [AR]', lessons: 'Bài 108 – 113', page: 'tr. 361', lessonId: 'l-p8-1' },
  { roman: 'Phần IX', title: 'Quy luật đọc Âm [ER]', lessons: 'Bài 114 – 126', page: 'tr. 381', lessonId: 'l-p9-1' },
  { roman: 'Phần X', title: 'Quy luật đọc Âm [IR]', lessons: 'Bài 127 – 131', page: 'tr. 422', lessonId: 'l-p10-1' },
  { roman: 'Phần XI', title: 'Quy luật đọc Âm [OR]', lessons: 'Bài 132 – 139', page: 'tr. 439', lessonId: 'l-p11-1' },
  { roman: 'Phần XII', title: 'Quy luật đọc Âm [UR]', lessons: 'Bài 140 – 149', page: 'tr. 465', lessonId: 'l-p12-1' },
  { roman: 'Tổng hợp', title: 'Quy luật Tổng hợp (ou, ee, th...)', lessons: 'Bài 150 – 163', page: 'tr. 499', lessonId: 'l-p13-1' },
];

export interface DiagnosticPairP11 {
  id: string;
  label: string;
  question: string;
  warningText: string;
  left: {
    word: string;
    ipa: string;
    rule: string;
    syllables: SyllablePiece[];
  };
  right: {
    word: string;
    ipa: string;
    rule: string;
    syllables: SyllablePiece[];
  };
  lessonId: string;
}

export const DIAGNOSTIC_PAIRS_P11_12: DiagnosticPairP11[] = [
  {
    id: 'p11-a',
    label: 'Cặp 1 · Chữ [a]',
    question: 'Bạn đang đọc chữ [a] trong hai từ này giống nhau hay khác nhau?',
    warningText: 'Nếu không biết [a] ở 2 từ này đọc khác nhau, có nghĩa là hàng nghìn từ khác có thể đang bị đọc sai.',
    left: {
      word: 'apple',
      ipa: '/ˈæ.pəl/',
      rule: '[a] đọc là /æ/ (2 phụ âm pp)',
      syllables: [
        { text: 'ap', ipa: 'ˈæ', vietTone: 'ép', stress: 'primary' },
        { text: 'ple', ipa: 'pəl', vietTone: 'pồl', stress: 'unstressed' },
      ],
    },
    right: {
      word: 'maple',
      ipa: '/ˈmeɪ.pəl/',
      rule: '[a] đọc là /eɪ/ (1 phụ âm p + le)',
      syllables: [
        { text: 'ma', ipa: 'ˈmeɪ', vietTone: 'mấy', stress: 'primary' },
        { text: 'ple', ipa: 'pəl', vietTone: 'pồl', stress: 'unstressed' },
      ],
    },
    lessonId: 'l-p3-1',
  },
  {
    id: 'p11-o',
    label: 'Cặp 2 · Chữ [o]',
    question: 'Lúc này bạn đang đọc chữ [o] giống nhau hay khác nhau?',
    warningText: 'Nếu bạn đọc [o] giống chữ [ô] của tiếng Việt thì hàng vạn từ khác bạn đang đọc không đúng.',
    left: {
      word: 'coding',
      ipa: '/ˈkəʊ.dɪŋ/',
      rule: '[o] đọc là /əʊ/ (1 phụ âm d + ing)',
      syllables: [
        { text: 'co', ipa: 'ˈkəʊ', vietTone: 'kấu', stress: 'primary' },
        { text: 'ding', ipa: 'dɪŋ', vietTone: 'đìng', stress: 'unstressed' },
      ],
    },
    right: {
      word: 'nodding',
      ipa: '/ˈnɒ.dɪŋ/',
      rule: '[o] đọc là /ɒ/ (2 phụ âm dd + ing)',
      syllables: [
        { text: 'nod', ipa: 'ˈnɒ', vietTone: 'nó', stress: 'primary' },
        { text: 'ding', ipa: 'dɪŋ', vietTone: 'đìng', stress: 'unstressed' },
      ],
    },
    lessonId: 'l-p6-1',
  },
  {
    id: 'p11-stress',
    label: 'Cặp 3 · Trọng âm',
    question: 'Không đến 5% người học đọc chuẩn cặp từ này — bạn có biết trọng âm rơi vào đâu?',
    warningText: 'Không phân biệt được trọng âm hai từ này nghĩa là với hàng vạn từ dài, bạn sẽ không biết mình đang nói đúng hay sai.',
    left: {
      word: 'additive',
      ipa: '/ˈæ.dɪ.tɪv/',
      rule: 'Trọng âm ở âm [a] (1 phụ âm t trước -ive)',
      syllables: [
        { text: 'ad', ipa: 'ˈæ', vietTone: 'é', stress: 'primary' },
        { text: 'di', ipa: 'dɪ', vietTone: 'đì', stress: 'unstressed' },
        { text: 'tive', ipa: 'tɪv', vietTone: 'tịv', stress: 'unstressed' },
      ],
    },
    right: {
      word: 'addictive',
      ipa: '/əˈdɪk.tɪv/',
      rule: 'Trọng âm ở âm [di] (2 phụ âm ct trước -ive)',
      syllables: [
        { text: 'ad', ipa: 'ə', vietTone: 'ờ', stress: 'unstressed' },
        { text: 'dic', ipa: 'ˈdɪk', vietTone: 'đík', stress: 'primary' },
        { text: 'tive', ipa: 'tɪv', vietTone: 'tịv', stress: 'unstressed' },
      ],
    },
    lessonId: 'l-p3-2',
  },
];

export const SENTENCE_RED_WORDS_P11 = [
  { word: 'family', ipa: '/ˈfæ.mɪ.li/', viet: 'phé - mì - lì', rule: 'Từ 3 âm đuôi [-y] → nhấn âm 1', decodeKey: 'family' },
  { word: 'usually', ipa: '/ˈjuː.ʒu.ə.li/', viet: 'diú - giù - ờ - lì', rule: 'Nguyên âm + [s] + [u] → /ʒ/', decodeKey: 'usually' },
  { word: 'together', ipa: '/təˈge.ðə/', viet: 'tờ - gé - đờ', rule: 'Nhấn âm 2 [ge], [-ther] → /ðə/', decodeKey: 'together' },
  { word: 'always', ipa: '/ˈɔːl.weɪz/', viet: 'óol - wềyz', rule: '[al] + phụ âm → /ɔː/, [ay] → /eɪ/', decodeKey: 'always' },
  { word: 'prepares', ipa: '/prɪˈpeəz/', viet: 'prì - pe-ờz', rule: 'Tiền tố [pre-] → nhấn âm 2, [ar+e] → /eə/', decodeKey: 'prepare' },
  { word: 'delicious', ipa: '/dɪˈlɪ.ʃəs/', viet: 'đì - lí - shờs', rule: 'Nhấn ngay trước [-ious], [c+io] → /ʃə/', decodeKey: 'delicious' },
];

export const THREE_LEARNING_METHODS_P13 = [
  {
    id: 'm1',
    badge: 'CÁCH 1 · TRUYỀN THỐNG',
    title: 'Nghe giáo viên nói và bắt chước từng từ, từng câu',
    verdict: 'Học từ nào biết từ đó, dễ quên, không tự kiểm tra được đúng hay sai.',
    recommended: false,
  },
  {
    id: 'm2',
    badge: 'CÁCH 2 · THỤ ĐỘNG',
    title: 'Tra từ điển từng từ một mỗi khi gặp từ mới',
    verdict: 'Tốn rất nhiều thời gian, không nhớ hết phiên âm hàng nghìn từ vựng.',
    recommended: false,
  },
  {
    id: 'm3',
    badge: 'CÁCH 3 · PHƯƠNG PHÁP SÁCH',
    title: 'Học 1 quy luật để áp dụng tự đọc chuẩn hàng nghìn, hàng vạn từ',
    verdict: 'Chủ động viết được phiên âm từ mặt chữ — học 1 lần dùng cho cả đời!',
    recommended: true,
  },
];

export const FOUR_RESULTS_P14 = [
  { label: 'Kết quả ngay tức thì', text: 'Nhận ra ngay mình đang đọc sai rất nhiều từ quen thuộc tưởng chừng đã biết.' },
  { label: 'Kết quả rõ ràng nhất', text: 'Tự nói chuẩn tiếng Anh nhờ hệ thống quy luật mà không phải tra từ điển hay bắt chước.' },
  { label: 'Kết quả ngoài mong đợi', text: 'Tự viết được phiên âm cho hàng trăm nghìn từ tiếng Anh dựa vào mặt chữ.' },
  { label: 'Kết quả dài lâu', text: 'Học 1 lần nắm chắc bản chất, áp dụng trọn đời thay vì học đi học lại.' },
];

// ========= TRANG 16 – 17: BÀI 1 THÀNH PHẦN CỦA TỪ =========
export const VIETNAMESE_ALPHABET_P16 = [
  'a', 'ă', 'â', 'b', 'c', 'd', 'đ',
  'e', 'ê', 'g', 'h', 'i', 'k', 'l',
  'm', 'n', 'o', 'ô', 'ơ', 'p', 'q',
  'r', 's', 't', 'u', 'ư', 'v', 'x',
  'y',
];

export const ENGLISH_ALPHABET_P16 = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g',
  'h', 'i', 'j', 'k', 'l', 'm', 'n',
  'o', 'p', 'q', 'r', 's', 't', 'u',
  'v', 'x', 'y', 'z', 'w',
];

export const EXTRA_4_ENGLISH_LETTERS = ['f', 'j', 'z', 'w'];
export const VOWELS_5 = ['a', 'e', 'i', 'o', 'u'];
export const VIET_ONLY_ACCENTED = ['ă', 'â', 'đ', 'ê', 'ô', 'ơ', 'ư'];

export const SAMPLE_WORDS_P17 = [
  { word: 'pen', ipa: '/pen/', vowels: 'e', consonants: 'p, n' },
  { word: 'daddy', ipa: '/ˈdæ.di/', vowels: 'a, y', consonants: 'd' },
  { word: 'Friday', ipa: '/ˈfraɪ.deɪ/', vowels: 'i, ay', consonants: 'f, r, d' },
  { word: 'elephant', ipa: '/ˈe.lɪ.fənt/', vowels: 'e, a', consonants: 'l, ph, n, t' },
  { word: 'yes', ipa: '/jes/', vowels: 'e', consonants: 'y (/j/), s' },
  { word: 'yellow', ipa: '/ˈje.ləʊ/', vowels: 'e, ow', consonants: 'y (/j/), l' },
  { word: 'lyric', ipa: '/ˈlɪ.rɪk/', vowels: 'y (/ɪ/), i', consonants: 'l, r, c' },
  { word: 'yesterday', ipa: '/ˈjes.tə.deɪ/', vowels: 'e, er, ay', consonants: 'y (/j/), s, t, d' },
];

export interface YPositionGroup {
  id: 'start' | 'middle' | 'end';
  title: string;
  role: string;
  ipaResult: string;
  tone: 'blue' | 'red' | 'emerald';
  description: string;
  examples: { word: string; ipa: string; yIndex: number; meaning: string }[];
}

export const SPECIAL_Y_GROUPS_P17: YPositionGroup[] = [
  {
    id: 'start',
    title: '[y] đứng ở ĐẦU từ',
    role: 'LÀ PHỤ ÂM',
    ipaResult: '/j/',
    tone: 'blue',
    description: 'Khi [y] mở đầu từ, chữ [y] viết phiên âm là /j/. Âm /j/ là phụ âm.',
    examples: [
      { word: 'yes', ipa: '/jes/', yIndex: 0, meaning: 'vâng, có' },
      { word: 'yellow', ipa: '/ˈje.ləʊ/', yIndex: 0, meaning: 'màu vàng' },
      { word: 'yesterday', ipa: '/ˈjes.tə.deɪ/', yIndex: 0, meaning: 'hôm qua (chữ y đầu)' },
    ],
  },
  {
    id: 'middle',
    title: '[y] đứng ở GIỮA từ',
    role: 'LÀ NGUYÊN ÂM',
    ipaResult: '/ɪ/ hoặc /aɪ/',
    tone: 'red',
    description: 'Khi [y] nằm ở giữa từ, [y] viết phiên âm là /ɪ/ hoặc /aɪ/ — đóng vai trò nguyên âm.',
    examples: [
      { word: 'gym', ipa: '/dʒɪm/', yIndex: 1, meaning: 'phòng tập thể dục' },
      { word: 'lyric', ipa: '/ˈlɪ.rɪk/', yIndex: 1, meaning: 'lời bài hát' },
      { word: 'dynamite', ipa: '/ˈdaɪ.nə.maɪt/', yIndex: 1, meaning: 'thuốc nổ' },
    ],
  },
  {
    id: 'end',
    title: '[y] đứng ở CUỐI từ',
    role: 'LÀ NGUYÊN ÂM',
    ipaResult: '/ɪ/ hoặc /aɪ/',
    tone: 'emerald',
    description: 'Khi [y] đứng ở cuối từ, [y] viết phiên âm là /ɪ/ (hay /i/) hoặc /aɪ/ — đóng vai trò nguyên âm.',
    examples: [
      { word: 'try', ipa: '/traɪ/', yIndex: 2, meaning: 'cố gắng, thử' },
      { word: 'reply', ipa: '/rɪˈplaɪ/', yIndex: 4, meaning: 'trả lời' },
      { word: 'family', ipa: '/ˈfæ.mɪ.li/', yIndex: 5, meaning: 'gia đình' },
    ],
  },
];

// ========= TRANG 18: THỰC HÀNH BÀI 1 =========
export interface PracticeWordP18 {
  word: string;
  ipa: string;
  meaning: string;
  letters: { char: string; role: 'vowel' | 'consonant' | 'ignore' }[];
  expectedVowels: string;
  expectedConsonants: string;
  tip: string;
}

export const WORKED_EXAMPLES_P18 = [
  { word: 'pen', vowels: '[e]', consonants: '[p, n]', ipa: '/pen/' },
  { word: 'daddy', vowels: '[a, y]', consonants: '[d]', ipa: '/ˈdæ.di/' },
  { word: 'Friday', vowels: '[i, ay]', consonants: '[f, r, d]', ipa: '/ˈfraɪ.deɪ/' },
  { word: 'elephant', vowels: '[e, a]', consonants: '[l, ph, n, t]', ipa: '/ˈe.lɪ.fənt/' },
];

export const INTERACTIVE_EXERCISE_P18: PracticeWordP18[] = [
  {
    word: 'plan',
    ipa: '/plæn/',
    meaning: 'lên kế hoạch',
    letters: [
      { char: 'p', role: 'consonant' },
      { char: 'l', role: 'consonant' },
      { char: 'a', role: 'vowel' },
      { char: 'n', role: 'consonant' },
    ],
    expectedVowels: 'a',
    expectedConsonants: 'p, l, n',
    tip: 'Ví dụ mẫu đầu tiên trong sách: chỉ có 1 nguyên âm [a] và 3 phụ âm [p, l, n].',
  },
  {
    word: 'successful',
    ipa: '/səkˈses.fʊl/',
    meaning: 'thành công',
    letters: [
      { char: 's', role: 'consonant' },
      { char: 'u', role: 'vowel' },
      { char: 'c', role: 'consonant' },
      { char: 'c', role: 'consonant' },
      { char: 'e', role: 'vowel' },
      { char: 's', role: 'consonant' },
      { char: 's', role: 'consonant' },
      { char: 'f', role: 'consonant' },
      { char: 'u', role: 'vowel' },
      { char: 'l', role: 'consonant' },
    ],
    expectedVowels: 'u, e, u',
    expectedConsonants: 's, c, f, l',
    tip: 'Có 3 chữ nguyên âm [u, e, u] tương ứng 3 âm tiết!',
  },
  {
    word: 'future',
    ipa: '/ˈfjuː.tʃə/',
    meaning: 'tương lai',
    letters: [
      { char: 'f', role: 'consonant' },
      { char: 'u', role: 'vowel' },
      { char: 't', role: 'consonant' },
      { char: 'u', role: 'vowel' },
      { char: 'r', role: 'consonant' },
      { char: 'e', role: 'vowel' },
    ],
    expectedVowels: 'u, u, e',
    expectedConsonants: 'f, t, r',
    tip: 'Mặt chữ có 3 chữ nguyên âm [u, u, e], còn [f, t, r] là phụ âm.',
  },
  {
    word: 'really',
    ipa: '/ˈrɪə.li/',
    meaning: 'thật sự',
    letters: [
      { char: 'r', role: 'consonant' },
      { char: 'e', role: 'vowel' },
      { char: 'a', role: 'vowel' },
      { char: 'l', role: 'consonant' },
      { char: 'l', role: 'consonant' },
      { char: 'y', role: 'vowel' },
    ],
    expectedVowels: 'e, a, y',
    expectedConsonants: 'r, l',
    tip: 'Cẩn thận chữ [y] ở CUỐI từ! Đứng cuối từ nên [y] là NGUYÊN ÂM.',
  },
  {
    word: 'want',
    ipa: '/wɒnt/',
    meaning: 'muốn',
    letters: [
      { char: 'w', role: 'consonant' },
      { char: 'a', role: 'vowel' },
      { char: 'n', role: 'consonant' },
      { char: 't', role: 'consonant' },
    ],
    expectedVowels: 'a',
    expectedConsonants: 'w, n, t',
    tip: '[w] thuộc 4 chữ cái mới của tiếng Anh [f, j, z, w] và là phụ âm.',
  },
  {
    word: 'make',
    ipa: '/meɪk/',
    meaning: 'làm, đạt được',
    letters: [
      { char: 'm', role: 'consonant' },
      { char: 'a', role: 'vowel' },
      { char: 'k', role: 'consonant' },
      { char: 'e', role: 'vowel' },
    ],
    expectedVowels: 'a, e',
    expectedConsonants: 'm, k',
    tip: 'Về mặt chữ viết, cả [a] và [e] đều là chữ cái nguyên âm.',
  },
  {
    word: 'life',
    ipa: '/laɪf/',
    meaning: 'cuộc sống',
    letters: [
      { char: 'l', role: 'consonant' },
      { char: 'i', role: 'vowel' },
      { char: 'f', role: 'consonant' },
      { char: 'e', role: 'vowel' },
    ],
    expectedVowels: 'i, e',
    expectedConsonants: 'l, f',
    tip: '[f] là một trong 4 chữ cái mới so với bảng chữ cái tiếng Việt.',
  },
  {
    word: "don't",
    ipa: '/dəʊnt/',
    meaning: 'không (viết tắt do not)',
    letters: [
      { char: 'd', role: 'consonant' },
      { char: 'o', role: 'vowel' },
      { char: 'n', role: 'consonant' },
      { char: "'", role: 'ignore' },
      { char: 't', role: 'consonant' },
    ],
    expectedVowels: 'o',
    expectedConsonants: 'd, n, t',
    tip: 'Chỉ có 1 nguyên âm [o] và 3 phụ âm [d, n, t] (bỏ qua dấu nháy đơn).',
  },
];

// ========= TRANG 19 – 20: BÀI 2 TỪ VỰNG VÀ PHIÊN ÂM =========
export const VIET_LETTER_TABLE_P19 = [
  { stt: 1, letter: 'a', name: 'a', sound: 'a' },
  { stt: 2, letter: 'b', name: 'bê', sound: 'bờ' },
  { stt: 3, letter: 'c', name: 'xê', sound: 'cờ' },
  { stt: 4, letter: 'd', name: 'dê', sound: 'dờ' },
  { stt: 5, letter: 'e', name: 'e', sound: 'e' },
  { stt: 6, letter: 'l', name: 'e-lờ', sound: 'lờ' },
  { stt: 7, letter: 'm', name: 'em mờ / e-mờ', sound: 'mờ' },
  { stt: 8, letter: 'n', name: 'en nờ / e-nờ', sound: 'nờ' },
];

export const ELEPHANT_BREAKDOWN_P19 = [
  { chunk: 'e', ipa: '/e/', explain: '[e] phát âm là /e/ (nhấn trọng âm đầu từ → "é")' },
  { chunk: 'le', ipa: '/lɪ/', explain: '[le] phát âm là /lɪ/ (không nhấn → "lì")' },
  { chunk: 'phant', ipa: '/fənt/', explain: '[ph] đọc thành /f/, [a] không nhấn → /ə/, ghép /fənt/ ("phờnt")' },
];

export const ROBOT_MAPPER_P20 = [
  { letter: 'r', phoneme: 'r', changed: false, note: 'Phụ âm [r] giữ nguyên cách viết phiên âm /r/.' },
  { letter: 'o', phoneme: 'əʊ', changed: true, note: 'Chữ [o] ĐẦU TIÊN mang trọng âm → phiên âm thành /əʊ/ (không phải "ô"!).' },
  { letter: 'b', phoneme: 'b', changed: false, note: 'Phụ âm [b] giữ nguyên cách viết phiên âm /b/.' },
  { letter: 'o', phoneme: 'ə', changed: true, note: 'Chữ [o] THỨ HAI không nhấn trọng âm → rút gọn thành /ə/ ("ờ")!' },
  { letter: 't', phoneme: 't', changed: false, note: 'Phụ âm [t] cuối từ giữ nguyên /t/.' },
];

export const FIVE_BENEFITS_IPA_P20 = [
  {
    num: 1,
    title: 'Biết chính xác mặt chữ phiên âm ra âm gì',
    detail: 'Ví dụ từ "robot": hai chữ [o] giống hệt nhau về mặt chữ nhưng chữ [o] đầu là /əʊ/, còn chữ [o] thứ hai là /ə/.',
  },
  {
    num: 2,
    title: 'Sửa triệt để lỗi đọc theo mặt chữ',
    detail: 'Thay vì đọc Việt hóa sai là "rô bốt", bạn đọc chuẩn ngay theo phiên âm /ˈrəʊ.bət/ ("rấu-bợt").',
  },
  {
    num: 3,
    title: 'Tự biết mình nói Tiếng Anh ĐÚNG hay SAI',
    detail: 'Có thước đo khoa học rõ ràng (phiên âm IPA) để tự kiểm chứng phát âm của chính mình.',
  },
  {
    num: 4,
    title: 'Tự đọc chuẩn ngay cả từ mới chưa từng gặp',
    detail: 'Khi có phiên âm (hoặc tự viết phiên âm bằng quy luật sách), bạn đọc chuẩn mọi từ mới mà không cần nghe mẫu trước.',
  },
  {
    num: 5,
    title: 'Nhớ từ vựng tốt hơn, dễ hơn và lâu hơn',
    detail: 'Gắn âm thanh chuẩn với cấu trúc mặt chữ giúp não bộ ghi nhớ từ sâu hơn hẳn cách học vẹt mặt chữ.',
  },
];
