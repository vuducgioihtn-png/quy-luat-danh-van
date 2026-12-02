export interface SyllablePiece {
  text: string;
  ipa: string;
  vietTone: string;
  stress: 'primary' | 'secondary' | 'unstressed';
  endStressNoSac?: boolean; // Bài 7: Trọng âm cuối từ kéo dài, không thêm dấu sắc
}

export interface ContrastWord {
  word: string;
  ipa: string;
  meaning: string;
  highlightSegment: string;
  ruleBadge: string;
  syllables: SyllablePiece[];
}

export interface LessonMindmapBranch {
  id: string;
  stepTitle: string;
  letterFocus: string;
  ruleResult: string;
  explanation: string;
  tone: 'red' | 'blue' | 'emerald' | 'amber';
}

export interface PracticeWordItem {
  word: string;
  ipa: string;
  vietGuide: string;
  meaning: string;
  focusLetter: string;
  note: string;
}

export interface Lesson {
  id: string;
  partId: string;
  lessonRef: string;
  title: string;
  subtitle: string;
  guidingQuestion: string;
  contrastPair: [ContrastWord, ContrastWord];
  mindmapCenterWord: string;
  mindmapCenterIpa: string;
  mindmapBranches: LessonMindmapBranch[];
  quickRules: {
    stress: string;
    vowel: string;
    toneTip: string;
  };
  practiceWords: PracticeWordItem[];
  exceptions?: { word: string; ipa: string; note: string }[];
}

export interface CurriculumPart {
  id: string;
  roman: string;
  title: string;
  lessonRange: string;
  focusTag: string;
}

export const CURRICULUM_PARTS: CurriculumPart[] = [
  { id: 'part-1', roman: 'Phần I', title: 'Quy luật Tổng quan & Ngữ điệu Dấu Tiếng Việt', lessonRange: 'Bài 1 – 10', focusTag: 'Nền tảng' },
  { id: 'part-2', roman: 'Phần II', title: 'Quy luật đọc Âm Không Nhấn Trọng Âm', lessonRange: 'Bài 11 – 17', focusTag: 'Âm lướt /ə, ɪ/' },
  { id: 'part-3', roman: 'Phần III', title: 'Quy luật đọc Nguyên âm [a] & Trọng âm', lessonRange: 'Bài 18 – 39', focusTag: '/eɪ · æ · ɔː · ɒ/' },
  { id: 'part-4', roman: 'Phần IV', title: 'Quy luật đọc Nguyên âm [e]', lessonRange: 'Bài 40 – 55', focusTag: '/iː · e/' },
  { id: 'part-5', roman: 'Phần V', title: 'Quy luật đọc Nguyên âm [i] và [y]', lessonRange: 'Bài 56 – 72', focusTag: '/aɪ · ɪ/' },
  { id: 'part-6', roman: 'Phần VI', title: 'Quy luật đọc Nguyên âm [o]', lessonRange: 'Bài 73 – 90', focusTag: '/əʊ · ɒ · ʌ/' },
  { id: 'part-7', roman: 'Phần VII', title: 'Quy luật đọc Nguyên âm [u]', lessonRange: 'Bài 91 – 106', focusTag: '/ʌ · uː · juː/' },
  { id: 'part-8', roman: 'Phần VIII', title: 'Nguyên âm [a] đi với [r] — [ar / air]', lessonRange: 'Bài 107 – 115', focusTag: '/ɑː · eə · ɔː/' },
  { id: 'part-9', roman: 'Phần IX', title: 'Nguyên âm [e] đi với [r] — [er / ear]', lessonRange: 'Bài 116 – 125', focusTag: '/ɜː · ɪə · e/' },
  { id: 'part-10', roman: 'Phần X', title: 'Nguyên âm [i] đi với [r] — [ir]', lessonRange: 'Bài 126 – 133', focusTag: '/ɜː · aɪə/' },
  { id: 'part-11', roman: 'Phần XI', title: 'Nguyên âm [o] đi với [r] — [or]', lessonRange: 'Bài 134 – 142', focusTag: '/ɔː · ɜː/' },
  { id: 'part-12', roman: 'Phần XII', title: 'Nguyên âm [u] đi với [r] — [ur]', lessonRange: 'Bài 143 – 149', focusTag: '/ɜː · jʊə/' },
  { id: 'part-13', roman: 'Phần XIII', title: 'Quy luật Nguyên âm đôi [ou, ee, ea, oa...]', lessonRange: 'Bài 150 – 163', focusTag: '/aʊ · iː · ɪə/' },
];

export const LESSONS: Lesson[] = [
  // ========= PHẦN I =========
  {
    id: 'l-p1-1',
    partId: 'part-1',
    lessonRef: 'Bài 1 – 3',
    title: 'Hai thành phần của từ & Cách đếm số âm tiết',
    subtitle: 'Phân biệt mặt chữ với phiên âm; chữ [y] đặc biệt và quy tắc "bao nhiêu nguyên âm phiên âm = bấy nhiêu âm tiết"',
    guidingQuestion: 'Vì sao từ "make" có 2 chữ cái nguyên âm (a, e) nhưng chỉ có 1 âm tiết, còn "robot" có 2 chữ [o] nhưng lại đọc khác hẳn nhau?',
    contrastPair: [
      {
        word: 'robot',
        ipa: '/ˈrəʊ.bət/',
        meaning: 'người máy (không đọc là "rô-bốt")',
        highlightSegment: 'o',
        ruleBadge: '2 âm tiết: /əʊ/ + /ə/',
        syllables: [
          { text: 'ro', ipa: 'ˈrəʊ', vietTone: 'rấu', stress: 'primary' },
          { text: 'bot', ipa: 'bət', vietTone: 'bợt', stress: 'unstressed' },
        ],
      },
      {
        word: 'future',
        ipa: '/ˈfjuː.tʃə/',
        meaning: 'tương lai (3 chữ nguyên âm, 2 âm tiết)',
        highlightSegment: 'u',
        ruleBadge: '2 nguyên âm IPA = 2 âm tiết',
        syllables: [
          { text: 'fu', ipa: 'ˈfjuː', vietTone: 'phiú', stress: 'primary' },
          { text: 'ture', ipa: 'tʃə', vietTone: 'chờ', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'calendar',
    mindmapCenterIpa: '/ˈkæ.lən.də/',
    mindmapBranches: [
      {
        id: 'b1',
        stepTitle: '1. Nguyên âm & Phụ âm',
        letterFocus: 'a, e, a',
        ruleResult: '5 nguyên âm chữ viết: a, e, i, o, u',
        explanation: 'Riêng chữ [y]: đầu từ là phụ âm /j/ (yes, yellow); giữa/cuối từ là nguyên âm /ɪ, aɪ/ (gym, family).',
        tone: 'red',
      },
      {
        id: 'b2',
        stepTitle: '2. Đếm số âm tiết',
        letterFocus: '/æ/ · /ə/ · /ə/',
        ruleResult: '3 nguyên âm phiên âm → 3 âm tiết',
        explanation: 'Không đếm theo mặt chữ (như chữ e câm trong make /meɪk/), hãy đếm số nguyên âm trong phiên âm IPA.',
        tone: 'blue',
      },
      {
        id: 'b3',
        stepTitle: '3. Phân biệt [ar] cuối',
        letterFocus: 'ar',
        ruleResult: '[ar] không nhấn → /ə/',
        explanation: 'Trong tiếng Anh Anh, [r] cuối không đọc bật ra mà kết hợp với [a] thành âm lướt /ə/.',
        tone: 'emerald',
      },
      {
        id: 'b4',
        stepTitle: '4. Đọc ghép hoàn chỉnh',
        letterFocus: 'ˈkæ.lən.də',
        ruleResult: 'ké-lờn-đờ',
        explanation: 'Nhấn cao ở âm đầu (dấu sắc), hạ nhẹ hai âm sau (dấu huyền).',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Từ 1 âm tiết không cần đánh dấu trọng âm; từ ≥ 2 âm tiết luôn có trọng âm chính (\').',
      vowel: 'Nhìn vào phiên âm thấy bao nhiêu nguyên âm thì từ có chính xác bấy nhiêu âm tiết.',
      toneTip: 'Tiếng Việt chữ viết = cách đọc. Tiếng Anh đi qua cầu nối: Chữ viết → Quy luật Phiên âm → Cách đọc.',
    },
    practiceWords: [
      { word: 'yellow', ipa: '/ˈje.ləʊ/', vietGuide: 'dế-lầu', meaning: 'màu vàng', focusLetter: 'y', note: 'y đầu từ là phụ âm /j/' },
      { word: 'lyric', ipa: '/ˈlɪ.rɪk/', vietGuide: 'lí-rịk', meaning: 'lời bài hát', focusLetter: 'y', note: 'y giữa từ là nguyên âm /ɪ/' },
      { word: 'family', ipa: '/ˈfæ.mɪ.li/', vietGuide: 'phé-mì-lì', meaning: 'gia đình', focusLetter: 'a, i, y', note: '3 nguyên âm IPA = 3 âm tiết' },
      { word: 'make', ipa: '/meɪk/', vietGuide: 'mâyk', meaning: 'làm, tạo ra', focusLetter: 'a...e', note: 'e câm cuối → 1 âm tiết' },
      { word: 'robot', ipa: '/ˈrəʊ.bət/', vietGuide: 'rấu-bợt', meaning: 'người máy', focusLetter: 'o', note: '2 chữ o đọc khác nhau' },
    ],
  },
  {
    id: 'l-p1-2',
    partId: 'part-1',
    lessonRef: 'Bài 4 – 7',
    title: 'Bí quyết Ngữ điệu bằng Dấu Tiếng Việt (Sắc · Huyền · Ngang)',
    subtitle: 'Phương pháp độc quyền của sách giúp người Việt đọc đúng trọng âm tự nhiên ngay lập tức',
    guidingQuestion: 'Tại sao trọng âm đầu/giữa từ lại thêm "dấu sắc", còn trọng âm cuối từ thì kéo dài KHÔNG thêm dấu sắc?',
    contrastPair: [
      {
        word: 'important',
        ipa: '/ɪmˈpɔː.tənt/',
        meaning: 'quan trọng (trọng âm giữa từ → thêm DẤU SẮC)',
        highlightSegment: 'por',
        ruleBadge: 'Giữa từ: thêm Dấu Sắc ↑',
        syllables: [
          { text: 'im', ipa: 'ɪm', vietTone: 'ìm', stress: 'unstressed' },
          { text: 'por', ipa: 'ˈpɔː', vietTone: 'pó', stress: 'primary' },
          { text: 'tant', ipa: 'tənt', vietTone: 'tờnt', stress: 'unstressed' },
        ],
      },
      {
        word: 'before',
        ipa: '/bɪˈfɔː/',
        meaning: 'trước khi (trọng âm cuối từ → KÉO DÀI, KHÔNG dấu sắc)',
        highlightSegment: 'fore',
        ruleBadge: 'Cuối từ: Kéo dài → (không sắc)',
        syllables: [
          { text: 'be', ipa: 'bɪ', vietTone: 'bì', stress: 'unstressed' },
          { text: 'fore', ipa: 'ˈfɔː', vietTone: 'pho—', stress: 'primary', endStressNoSac: true },
        ],
      },
    ],
    mindmapCenterWord: 'elephant',
    mindmapCenterIpa: '/ˈe.lɪ.fənt/',
    mindmapBranches: [
      {
        id: 't1',
        stepTitle: 'Trọng âm ĐẦU / GIỮA từ',
        letterFocus: 'ˈe',
        ruleResult: 'Đọc cao + thêm DẤU SẮC (é)',
        explanation: 'Âm nhấn đứng đầu hoặc giữa từ có âm theo sau nên đi lên rõ ràng giống dấu sắc tiếng Việt.',
        tone: 'red',
      },
      {
        id: 't2',
        stepTitle: 'Âm KHÔNG nhấn trọng âm',
        letterFocus: 'lɪ · fənt',
        ruleResult: 'Đọc thấp + thêm DẤU HUYỀN (lì - phờnt)',
        explanation: 'Hạ giọng nhẹ, thêm dấu huyền tạo độ tương phản tự nhiên giúp câu nói có nhạc điệu.',
        tone: 'blue',
      },
      {
        id: 't3',
        stepTitle: 'Trọng âm CUỐI từ',
        letterFocus: 'before / repeat',
        ruleResult: 'Đọc ngang + KÉO DÀI (không thêm sắc)',
        explanation: 'Âm cuối từ không thêm dấu sắc để tránh bị gắt giọng (bì-pho, rì-pít kéo nhẹ ngang).',
        tone: 'emerald',
      },
      {
        id: 't4',
        stepTitle: 'Trọng âm PHỤ (,)',
        letterFocus: 'ˌen.dʒɪˈnɪə',
        ruleResult: 'Đọc NGANG (không sắc, không huyền)',
        explanation: 'Trọng âm phụ luôn cách trọng âm chính 1 âm tiết ở từ dài, đọc với cao độ ngang vừa phải.',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Đầu/Giữa từ = Dấu Sắc (↑) · Cuối từ = Kéo dài ngang (→) · Không nhấn = Dấu Huyền (↓) · Trọng âm phụ = Dấu Ngang (—).',
      vowel: 'Đọc đúng sự chênh lệch cao độ giữa âm nhấn và âm lướt quan trọng gấp nhiều lần việc đọc rõ từng chữ rời rạc.',
      toneTip: 'Thử đọc "famous" thành "phấy-mờs" thay vì "phây-mớt", bạn sẽ nghe giống người bản xứ ngay lập tức!',
    },
    practiceWords: [
      { word: 'mini', ipa: '/ˈmɪ.ni/', vietGuide: 'mí-nì', meaning: 'nhỏ bé', focusLetter: 'mi', note: 'Nhấn âm 1 (dấu sắc)' },
      { word: 'famous', ipa: '/ˈfeɪ.məs/', vietGuide: 'phấy-mờs', meaning: 'nổi tiếng', focusLetter: 'fa', note: 'Nhấn âm 1 (dấu sắc)' },
      { word: 'elephant', ipa: '/ˈe.lɪ.fənt/', vietGuide: 'é-lì-phờnt', meaning: 'con voi', focusLetter: 'e', note: 'Sắc - Huyền - Huyền' },
      { word: 'afraid', ipa: '/əˈfreɪd/', vietGuide: 'ờ-phrây—', meaning: 'sợ hãi', focusLetter: 'fraid', note: 'Nhấn cuối: kéo dài ngang' },
      { word: 'repeat', ipa: '/rɪˈpiːt/', vietGuide: 'rì-pi—t', meaning: 'lặp lại', focusLetter: 'peat', note: 'Nhấn cuối: kéo dài ngang' },
      { word: 'engineer', ipa: '/ˌen.dʒɪˈnɪə/', vietGuide: 'en-gì-nia—', meaning: 'kỹ sư', focusLetter: 'en / neer', note: 'Phụ (ngang) - Huyền - Kéo dài' },
    ],
  },
  {
    id: 'l-p1-3',
    partId: 'part-1',
    lessonRef: 'Bài 9 – 10',
    title: 'Quy luật Đặt dấu Trọng âm (\') & Tách âm (.)',
    subtitle: 'Nhận diện Nhóm phụ âm (Consonant Clusters) để tách âm tiết chính xác tuyệt đối',
    guidingQuestion: 'Tại sao "program" tách thành /ˈprəʊ.græm/ (gr đi cùng nhau) còn "subject" lại tách thành /ˈsʌb.dʒɪkt/ (b và j tách đôi)?',
    contrastPair: [
      {
        word: 'program',
        ipa: '/ˈprəʊ.græm/',
        meaning: 'chương trình ([gr] là Nhóm phụ âm → đi liền nhau)',
        highlightSegment: 'gr',
        ruleBadge: 'Nhóm phụ âm → tách TRƯỚC [gr]',
        syllables: [
          { text: 'pro', ipa: 'ˈprəʊ', vietTone: 'prấu', stress: 'primary' },
          { text: 'gram', ipa: 'græm', vietTone: 'grèm', stress: 'unstressed' },
        ],
      },
      {
        word: 'subject',
        ipa: '/ˈsʌb.dʒɪkt/',
        meaning: 'môn học ([bj] KHÔNG phải nhóm phụ âm → tách ở giữa)',
        highlightSegment: 'bj',
        ruleBadge: 'Không phải nhóm → tách GIỮA [b.j]',
        syllables: [
          { text: 'sub', ipa: 'ˈsʌb', vietTone: 'sắp', stress: 'primary' },
          { text: 'ject', ipa: 'dʒɪkt', vietTone: 'gịkt', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'describe',
    mindmapCenterIpa: '/dɪˈskraɪb/',
    mindmapBranches: [
      {
        id: 'cl1',
        stepTitle: '0 phụ âm trước nguyên âm',
        letterFocus: 'effort /ˈe.fət/',
        ruleResult: 'Đặt dấu (\') ngay trước nguyên âm',
        explanation: 'Không có phụ âm mở đầu thì dấu trọng âm đứng sát trước nguyên âm.',
        tone: 'blue',
      },
      {
        id: 'cl2',
        stepTitle: '1 phụ âm trước nguyên âm',
        letterFocus: 'eleven /ɪˈle.vən/',
        ruleResult: 'Đặt dấu (\') hoặc (.) trước phụ âm đó',
        explanation: '1 phụ âm đứng giữa 2 nguyên âm luôn đi theo âm tiết phía sau (better → ˈbe.tə).',
        tone: 'emerald',
      },
      {
        id: 'cl3',
        stepTitle: '≥ 2 phụ âm LÀ Nhóm phụ âm',
        letterFocus: 'scr trong describe',
        ruleResult: 'Đặt dấu (\') TRƯỚC cả nhóm',
        explanation: 'Các cụm đi với L (bl, cl, fl, gl, pl), R (br, cr, fr, gr, pr, tr) và S (sp, st, sk, str, scr...) không tách rời.',
        tone: 'red',
      },
      {
        id: 'cl4',
        stepTitle: '≥ 2 phụ âm KHÔNG là nhóm',
        letterFocus: 'nv trong inviting',
        ruleResult: 'Tách GIỮA hai phụ âm',
        explanation: 'Phụ âm đầu đóng âm trước, phụ âm sau mở âm nhấn (ɪnˈvaɪ.tɪŋ, ɪmˈpɔː.tənt).',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Dấu trọng âm (\') chỉ đặt ở âm tiết được nhấn và đặt ngay trước phụ âm (hoặc nhóm phụ âm) mở đầu âm tiết đó.',
      vowel: 'Nhớ 3 họ Nhóm phụ âm: họ [-l], họ [-r], và họ [s-] (bl, cr, gr, pr, tr, sp, st, str, scr...).',
      toneTip: 'Tách đúng âm tiết giúp bạn không bao giờ bị nuốt phụ âm cuối hay đọc dính chữ.',
    },
    practiceWords: [
      { word: 'blanket', ipa: '/ˈblæŋ.kɪt/', vietGuide: 'bléng-kịt', meaning: 'cái chăn', focusLetter: 'bl', note: 'bl là nhóm phụ âm' },
      { word: 'describe', ipa: '/dɪˈskraɪb/', vietGuide: 'đì-scrai—b', meaning: 'miêu tả', focusLetter: 'scr', note: 'scr giữ nguyên cụm' },
      { word: 'inviting', ipa: '/ɪnˈvaɪ.tɪŋ/', vietGuide: 'ìn-vái-tìng', meaning: 'hấp dẫn, mời gọi', focusLetter: 'nv', note: 'nv không phải nhóm → tách giữa' },
      { word: 'absent', ipa: '/ˈæb.sənt/', vietGuide: 'ép-sờnt', meaning: 'vắng mặt', focusLetter: 'bs', note: 'bs tách giữa' },
      { word: 'example', ipa: '/ɪgˈzɑːm.pəl/', vietGuide: 'ìg-zám-pồl', meaning: 'ví dụ', focusLetter: 'gz', note: 'x tách thành g + z' },
    ],
  },

  // ========= PHẦN II =========
  {
    id: 'l-p2-1',
    partId: 'part-2',
    lessonRef: 'Bài 11 – 17',
    title: 'Đọc chuẩn toàn bộ Âm Không Nhấn Trọng Âm',
    subtitle: 'Vì sao [a, e, i, o, u, ar, er, or] khi không nhấn lại gần như đồng loạt thu về /ə/ và /ɪ/?',
    guidingQuestion: 'Làm sao đọc nhanh các âm không nhấn trong từ dài như "important", "eleven", "camera", "standard" mà không phải tra từng âm?',
    contrastPair: [
      {
        word: 'eleven',
        ipa: '/ɪˈle.vən/',
        meaning: 'số 11 ([e] âm đầu → /ɪ/, [e] âm cuối → /ə/)',
        highlightSegment: 'e',
        ruleBadge: '[e] đầu từ → /ɪ/ · giữa/cuối → /ə/',
        syllables: [
          { text: 'e', ipa: 'ɪ', vietTone: 'ì', stress: 'unstressed' },
          { text: 'le', ipa: 'ˈle', vietTone: 'lé', stress: 'primary' },
          { text: 'ven', ipa: 'vən', vietTone: 'vờn', stress: 'unstressed' },
        ],
      },
      {
        word: 'standard',
        ipa: '/ˈstæn.dəd/',
        meaning: 'tiêu chuẩn ([ar] không nhấn → /ə/, không đọc /ɑː/)',
        highlightSegment: 'ar',
        ruleBadge: '[ar/er/or/ur] không nhấn → /ə/',
        syllables: [
          { text: 'stan', ipa: 'ˈstæn', vietTone: 'stén', stress: 'primary' },
          { text: 'dard', ipa: 'dəd', vietTone: 'đợt', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'important',
    mindmapCenterIpa: '/ɪmˈpɔː.tənt/',
    mindmapBranches: [
      {
        id: 'u1',
        stepTitle: '[a] & [o] không nhấn',
        letterFocus: 'a · o',
        ruleResult: 'Chủ yếu đọc /ə/ ("ờ")',
        explanation: 'final /ˈfaɪ.nəl/, abandon /əˈbæn.dən/. Riêng [o] cuối từ (casino, logo) vẫn giữ /əʊ/.',
        tone: 'red',
      },
      {
        id: 'u2',
        stepTitle: '[e], [i], [y] không nhấn',
        letterFocus: 'e · i · y',
        ruleResult: 'Ở âm đầu → /ɪ/ ("ì"); giữa từ → /ə/ hoặc /ɪ/',
        explanation: 'event /ɪˈvent/, invite /ɪnˈvaɪt/, happy /ˈhæ.pi/. Riêng [-fy] (identify) vẫn đọc /aɪ/.',
        tone: 'blue',
      },
      {
        id: 'u3',
        stepTitle: '[u] không nhấn',
        letterFocus: 'u',
        ruleResult: 'Chung /ə/; +1 phụ âm /jʊ/; [-ful] /fʊl/',
        explanation: 'album /ˈæl.bəm/, regular /ˈre.gjʊ.lə/, colorful /ˈkʌ.lə.fʊl/, unhappy /ʌnˈhæ.pi/.',
        tone: 'emerald',
      },
      {
        id: 'u4',
        stepTitle: '[ar, er, ir, or, ur] không nhấn',
        letterFocus: 'ar · er · or',
        ruleResult: 'Đa số rút gọn về /ə/',
        explanation: 'standard /ˈstæn.dəd/, baker /ˈbeɪ.kə/, monitor /ˈmɒ.nɪ.tə/, departure /dɪˈpɑː.tʃə/.',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Luôn tìm Trọng âm trước — mọi nguyên âm còn lại tự động rơi vào nhóm Âm Không Nhấn!',
      vowel: '80% âm không nhấn đọc thành /ə/ ("ờ") hoặc /ɪ/ ("ì"). Chỉ 1 số cụm đặc biệt giữ nguyên âm gốc (ec/ex → /e/, oc/op → /ɒ/, o cuối → /əʊ/).',
      toneTip: 'Tất cả âm không nhấn đều đọc nhỏ, lướt nhanh và thêm dấu huyền.',
    },
    practiceWords: [
      { word: 'accept', ipa: '/əkˈsept/', vietGuide: 'ờk-sép—t', meaning: 'chấp nhận', focusLetter: 'a', note: '[a] không nhấn → /ə/' },
      { word: 'event', ipa: '/ɪˈvent/', vietGuide: 'ì-ven—t', meaning: 'sự kiện', focusLetter: 'e', note: '[e] đầu từ → /ɪ/' },
      { word: 'casino', ipa: '/kəˈsiː.nəʊ/', vietGuide: 'kờ-sí-nầu', meaning: 'sòng bạc', focusLetter: 'o', note: '[o] cuối từ giữ /əʊ/' },
      { word: 'regular', ipa: '/ˈre.gjʊ.lə/', vietGuide: 'ré-giù-lờ', meaning: 'đều đặn', focusLetter: 'u, ar', note: '[u]+1pa → /jʊ/, [ar] → /ə/' },
      { word: 'identify', ipa: '/aɪˈden.tɪ.faɪ/', vietGuide: 'ai-đén-tì-phài', meaning: 'nhận diện', focusLetter: 'i, y', note: 'i+1pa+e & -fy → /aɪ/' },
      { word: 'monitor', ipa: '/ˈmɒ.nɪ.tə/', vietGuide: 'mó-nì-tờ', meaning: 'màn hình', focusLetter: 'i, or', note: '[or] không nhấn → /ə/' },
    ],
    exceptions: [
      { word: 'contact', ipa: '/ˈkɒn.tækt/', note: '[ac] không nhấn vẫn giữ /æ/' },
      { word: 'October', ipa: '/ɒkˈtəʊ.bə/', note: '[oc] không nhấn giữ /ɒ/ (thêm dấu huyền)' },
      { word: 'expert', ipa: '/ˈek.spɜːt/', note: '[er] giữ /ɜː/ nhưng hạ giọng huyền' },
    ],
  },

  // ========= PHẦN III: NGUYÊN ÂM [a] =========
  {
    id: 'l-p3-1',
    partId: 'part-3',
    lessonRef: 'Bài 18 – 24',
    title: 'Nguyên âm [a] đọc /eɪ/ vs /æ/ — Giải mã Apple vs Maple',
    subtitle: 'So sánh 1 phụ âm vs 2 phụ âm sau [a] với đuôi [-le, -ing, -er, -y, -e]',
    guidingQuestion: 'Tại sao "apple" có 2 chữ [p] lại đọc /ˈæp.əl/, còn "maple" chỉ có 1 chữ [p] lại đọc /ˈmeɪ.pəl/?',
    contrastPair: [
      {
        word: 'apple',
        ipa: '/ˈæp.əl/',
        meaning: 'quả táo ([a] + 2 phụ âm pp → /æ/)',
        highlightSegment: 'app',
        ruleBadge: '2 phụ âm → [a] đọc /æ/',
        syllables: [
          { text: 'ap', ipa: 'ˈæp', vietTone: 'ép', stress: 'primary' },
          { text: 'ple', ipa: 'əl', vietTone: 'pồl', stress: 'unstressed' },
        ],
      },
      {
        word: 'maple',
        ipa: '/ˈmeɪ.pəl/',
        meaning: 'cây phong ([a] + 1 phụ âm p + le → /eɪ/)',
        highlightSegment: 'ap',
        ruleBadge: '1 phụ âm + le → [a] đọc /eɪ/',
        syllables: [
          { text: 'ma', ipa: 'ˈmeɪ', vietTone: 'mấy', stress: 'primary' },
          { text: 'ple', ipa: 'pəl', vietTone: 'pồl', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'baking',
    mindmapCenterIpa: '/ˈbeɪ.kɪŋ/',
    mindmapBranches: [
      {
        id: 'a1',
        stepTitle: '1. Dấu hiệu Trọng âm',
        letterFocus: 'ing',
        ruleResult: 'Từ 2 âm tiết đuôi [-ing] → nhấn âm 1',
        explanation: 'Tương tự với đuôi [-le, -er, -y/ey] ở từ 2 âm tiết: trọng âm rơi ngay vào âm tiết đầu tiên.',
        tone: 'red',
      },
      {
        id: 'a2',
        stepTitle: '2. Đếm phụ âm sau [a]',
        letterFocus: 'a + k + ing',
        ruleResult: 'Chỉ có 1 phụ âm [k] → đọc /eɪ/',
        explanation: 'Công thức vàng: [a] + 1 phụ âm (trừ R) + [e, ing, le, y, er] → đọc thành /eɪ/!',
        tone: 'blue',
      },
      {
        id: 'a3',
        stepTitle: '3. Nếu có 2 phụ âm?',
        letterFocus: 'backing (ck)',
        ruleResult: '≥ 2 phụ âm → đọc /æ/',
        explanation: 'So sánh ngay: baking /ˈbeɪ.kɪŋ/ (1 phụ âm) vs backing /ˈbæ.kɪŋ/ (2 phụ âm ck).',
        tone: 'emerald',
      },
      {
        id: 'a4',
        stepTitle: '4. Đọc ghép dấu Tiếng Việt',
        letterFocus: 'ˈbeɪ.kɪŋ',
        ruleResult: 'bấy-kìng',
        explanation: 'Âm đầu nhấn cao thêm dấu sắc (bấy), âm sau hạ giọng thêm dấu huyền (kìng).',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Từ 2 âm tiết tận cùng bằng [-le, -ing, -er, -y/ey] → Trọng âm ở âm tiết ĐẦU TIÊN.',
      vowel: '[a] + 1 phụ âm (trừ R) + [e, ing, le, y, er] → /eɪ/. Có từ 2 phụ âm trở lên → /æ/.',
      toneTip: 'Ghi nhớ cặp đối chiếu kinh điển: apple/maple, baking/backing, baker/backer, lady/daddy!',
    },
    practiceWords: [
      { word: 'table', ipa: '/ˈteɪ.bəl/', vietGuide: 'tấy-bồl', meaning: 'cái bàn', focusLetter: 'a', note: '1 phụ âm (b) + le → /eɪ/' },
      { word: 'backing', ipa: '/ˈbæ.kɪŋ/', vietGuide: 'bék-kìng', meaning: 'sự ủng hộ', focusLetter: 'a', note: '2 phụ âm (ck) → /æ/' },
      { word: 'baker', ipa: '/ˈbeɪ.kə/', vietGuide: 'bấy-kờ', meaning: 'thợ làm bánh', focusLetter: 'a', note: '1 phụ âm (k) + er → /eɪ/' },
      { word: 'backer', ipa: '/ˈbæ.kə/', vietGuide: 'bék-kờ', meaning: 'nhà tài trợ', focusLetter: 'a', note: '2 phụ âm (ck) + er → /æ/' },
      { word: 'lady', ipa: '/ˈleɪ.di/', vietGuide: 'lấy-đì', meaning: 'quý bà', focusLetter: 'a', note: '1 phụ âm (d) + y → /eɪ/' },
      { word: 'daddy', ipa: '/ˈdæ.di/', vietGuide: 'đé-đì', meaning: 'bố', focusLetter: 'a', note: '2 phụ âm (dd) + y → /æ/' },
    ],
  },
  {
    id: 'l-p3-2',
    partId: 'part-3',
    lessonRef: 'Bài 25 – 39',
    title: 'Nguyên âm [a] với đuôi [-ia/io, -ic, -ive] & [al/aw/au/wa]',
    subtitle: 'Quy luật đếm 1 vs 2 phụ âm trước [-ive] (additive vs addictive) và mẹo "Sài Gòn City"',
    guidingQuestion: 'Tại sao "additive" nhấn âm 1 đọc /ˈæ.dɪ.tɪv/, còn "addictive" chỉ thêm 1 chữ [c] lại nhảy trọng âm sang âm 2 /əˈdɪk.tɪv/?',
    contrastPair: [
      {
        word: 'additive',
        ipa: '/ˈæ.dɪ.tɪv/',
        meaning: 'chất phụ gia (trước -ive có 1 phụ âm [t] → cách 1 âm)',
        highlightSegment: 't',
        ruleBadge: '1 phụ âm trước -ive → nhấn âm 1',
        syllables: [
          { text: 'ad', ipa: 'ˈæ', vietTone: 'é', stress: 'primary' },
          { text: 'di', ipa: 'dɪ', vietTone: 'đì', stress: 'unstressed' },
          { text: 'tive', ipa: 'tɪv', vietTone: 'tịv', stress: 'unstressed' },
        ],
      },
      {
        word: 'addictive',
        ipa: '/əˈdɪk.tɪv/',
        meaning: 'gây nghiện (trước -ive có 2 phụ âm [ct] → ngay trước -ive)',
        highlightSegment: 'ct',
        ruleBadge: '2 phụ âm trước -ive → nhấn âm 2',
        syllables: [
          { text: 'ad', ipa: 'ə', vietTone: 'ờ', stress: 'unstressed' },
          { text: 'dic', ipa: 'ˈdɪk', vietTone: 'đík', stress: 'primary' },
          { text: 'tive', ipa: 'tɪv', vietTone: 'tịv', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'creation',
    mindmapCenterIpa: '/kriˈeɪ.ʃən/',
    mindmapBranches: [
      {
        id: 'a2-1',
        stepTitle: '1. Dấu hiệu [io]',
        letterFocus: 'io',
        ruleResult: 'Trọng âm rơi NGAY TRƯỚC [io] → vào [a]',
        explanation: 'Hễ thấy [ia, ie, ien, io, iu, ious] hoặc [ic], đặt trọng âm vào nguyên âm ngay phía trước nó.',
        tone: 'red',
      },
      {
        id: 'a2-2',
        stepTitle: '2. Đọc nguyên âm [a]',
        letterFocus: 'a + t + io',
        ruleResult: '[a] + 1 phụ âm + [io] → /eɪ/',
        explanation: 'creation /kriˈeɪ.ʃən/, facial /ˈfeɪ.ʃəl/. Còn trước [ic] như gymnastic → /æ/.',
        tone: 'blue',
      },
      {
        id: 'a2-3',
        stepTitle: '3. Mẹo "Sài Gòn City"',
        letterFocus: 't + io',
        ruleResult: '[t] → /ʃ/ và [io] → /ə/',
        explanation: 'Sau S-G-C-T (Sài Gòn City), cụm [ia/ie/io] chỉ đọc gọn thành 1 âm /ə/.',
        tone: 'emerald',
      },
      {
        id: 'a2-4',
        stepTitle: '4. Mở rộng [al/au/aw] & [wa]',
        letterFocus: 'all · auto · quality',
        ruleResult: 'al/au/aw → /ɔː/ · w/qu+a → /ɒ/',
        explanation: 'strawberry /ˈstrɔː.bə.ri/, quality /ˈkwɒ.lɪ.ti/, warranty /ˈwɒ.rən.ti/.',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Trước [-ive, -al, -ant, -ent, -ous]: 1 phụ âm → cách 1 âm; 2 phụ âm → ngay trước hậu tố. Đuôi [ia/io/ic] → ngay trước nó.',
      vowel: '[a] + 1 phụ âm + [ia/io] → /eɪ/; [al/au/aw] → /ɔː/; [w/wh/qu + a] → /ɒ/; còn lại → /æ/.',
      toneTip: 'Nhớ mẹo "Sài Gòn City" (s, g, c, t) để không bao giờ đọc dư âm tiết ở các từ đuôi -tion, -cial!',
    },
    practiceWords: [
      { word: 'facial', ipa: '/ˈfeɪ.ʃəl/', vietGuide: 'phấy-shồl', meaning: 'thuộc khuôn mặt', focusLetter: 'a, c', note: 'c+ia → /ʃə/, a → /eɪ/' },
      { word: 'gymnastic', ipa: '/dʒɪmˈnæs.tɪk/', vietGuide: 'gìm-nés-tịk', meaning: 'thể dục dụng cụ', focusLetter: 'g, a', note: 'nhấn trước -ic, a → /æ/' },
      { word: 'available', ipa: '/əˈveɪ.lə.bəl/', vietGuide: 'ờ-vấy-lờ-bồl', meaning: 'có sẵn', focusLetter: 'ai', note: 'nhấn chính [ai] → /eɪ/' },
      { word: 'arrange', ipa: '/əˈreɪndʒ/', vietGuide: 'ờ-rây—ng', meaning: 'sắp xếp', focusLetter: 'ange', note: 'nhấn chính [ange] → /eɪndʒ/' },
      { word: 'quality', ipa: '/ˈkwɒ.lɪ.ti/', vietGuide: 'quó-lì-tì', meaning: 'chất lượng', focusLetter: 'qu+a', note: 'nhấn cách -ty 1 âm, qu+a → /ɒ/' },
      { word: 'strawberry', ipa: '/ˈstrɔː.bə.ri/', vietGuide: 'stró-bờ-rì', meaning: 'quả dâu tây', focusLetter: 'aw', note: 'nhấn [aw] → /ɔː/' },
    ],
    exceptions: [
      { word: 'balcony', ipa: '/ˈbæl.kə.ni/', note: 'Nhóm [al] ngoại lệ đọc /æ/ thay vì /ɔː/ (album, alpha, balcony)' },
    ],
  },

  // ========= PHẦN IV: NGUYÊN ÂM [e] =========
  {
    id: 'l-p4-1',
    partId: 'part-4',
    lessonRef: 'Bài 40 – 55',
    title: 'Nguyên âm [e] đọc /iː/ vs /e/ & Nhóm [ea]',
    subtitle: 'Phân biệt nhanh [e] dài /iː/ (deletion, medium) với [e] ngắn /e/ (elevate, electric, negative)',
    guidingQuestion: 'Tại sao "deletion" và "medium" đọc [e] thành /iː/, còn "elevate" và "electric" lại đọc /e/?',
    contrastPair: [
      {
        word: 'deletion',
        ipa: '/dɪˈliː.ʃən/',
        meaning: 'sự xóa bỏ ([e] + 1 phụ âm + io → /iː/)',
        highlightSegment: 'e',
        ruleBadge: '[e] + 1 phụ âm + io → /iː/',
        syllables: [
          { text: 'de', ipa: 'dɪ', vietTone: 'đì', stress: 'unstressed' },
          { text: 'le', ipa: 'ˈliː', vietTone: 'lí—', stress: 'primary' },
          { text: 'tion', ipa: 'ʃən', vietTone: 'shờn', stress: 'unstressed' },
        ],
      },
      {
        word: 'elevate',
        ipa: '/ˈe.lɪ.veɪt/',
        meaning: 'nâng cao (nhấn cách -ate 1 âm → [e] đọc /e/)',
        highlightSegment: 'e',
        ruleBadge: 'Trường hợp còn lại → /e/',
        syllables: [
          { text: 'e', ipa: 'ˈe', vietTone: 'é', stress: 'primary' },
          { text: 'le', ipa: 'lɪ', vietTone: 'lì', stress: 'unstressed' },
          { text: 'vate', ipa: 'veɪt', vietTone: 'vềyt', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'medium',
    mindmapCenterIpa: '/ˈmiː.di.əm/',
    mindmapBranches: [
      {
        id: 'e1',
        stepTitle: '1. Dấu hiệu [iu]',
        letterFocus: 'iu',
        ruleResult: 'Nhấn NGAY TRƯỚC [iu] → vào [e]',
        explanation: 'Giống [ia, ie, io], cụm [iu] kéo trọng âm về ngay trước nó. Riêng [iu] luôn tách đọc /i.ə/.',
        tone: 'red',
      },
      {
        id: 'e2',
        stepTitle: '2. Công thức [e] → /iː/',
        letterFocus: 'e + d + iu',
        ruleResult: '[e] + 1 phụ âm + [e, ing, ia, ie, io, iu] → /iː/',
        explanation: 'complete /kəmˈpliːt/, competing /kəmˈpiː.tɪŋ/, deletion /dɪˈliː.ʃən/, medium /ˈmiː.di.əm/.',
        tone: 'blue',
      },
      {
        id: 'e3',
        stepTitle: '3. Công thức [e] → /e/',
        letterFocus: 'electric · negative',
        ruleResult: 'Mọi vị trí nhấn khác → đọc /e/',
        explanation: 'elevate /ˈe.lɪ.veɪt/, electric /ɪˈlek.trɪk/, elephant /ˈe.lɪ.fənt/, negative /ˈne.gə.tɪv/.',
        tone: 'emerald',
      },
      {
        id: 'e4',
        stepTitle: '4. Hai nhóm của [ea]',
        letterFocus: 'clean vs pleasant',
        ruleResult: 'Phần lớn /iː/ · Một nhóm nhỏ /e/',
        explanation: 'Nhấn thẳng vào [ea]: bespeak, impeach, clean (/iː/); pleasant, bread, head, healthy (/e/).',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Đuôi [-ate] nhấn cách 1 âm; [-ic, -ia/ie/io/iu] nhấn ngay trước; tiền tố [com-, de-, ac-] nhấn âm 2.',
      vowel: '[e] nhấn chỉ có 2 âm chính: /iː/ (khi +1 phụ âm + e/ing/ia/ie/io/iu) và /e/ (còn lại).',
      toneTip: 'Cẩn thận chữ [c] và [s] đi kèm trong bài: accepting (/ks/), pleasant ([s] giữa 2 nguyên âm → /z/).',
    },
    practiceWords: [
      { word: 'competing', ipa: '/kəmˈpiː.tɪŋ/', vietGuide: 'kờm-pí-tìng', meaning: 'cạnh tranh', focusLetter: 'e', note: 'e + 1pa + ing → /iː/' },
      { word: 'convenience', ipa: '/kənˈviː.ni.əns/', vietGuide: 'kờn-ví-nì-ờns', meaning: 'sự tiện lợi', focusLetter: 'e', note: 'e + 1pa + ien → /iː/' },
      { word: 'electric', ipa: '/ɪˈlek.trɪk/', vietGuide: 'ì-lék-trịk', meaning: 'thuộc về điện', focusLetter: 'e', note: 'nhấn trước -ic → /e/' },
      { word: 'accepting', ipa: '/əkˈsep.tɪŋ/', vietGuide: 'ờk-sép-tìng', meaning: 'đang chấp nhận', focusLetter: 'cc, e', note: 'cc → /ks/, e → /e/' },
      { word: 'pleasant', ipa: '/ˈple.zənt/', vietGuide: 'plé-zờnt', meaning: 'dễ chịu', focusLetter: 'ea, s', note: 'ea → /e/, s → /z/' },
      { word: 'negative', ipa: '/ˈne.gə.tɪv/', vietGuide: 'né-gờ-tịv', meaning: 'tiêu cực', focusLetter: 'e', note: '1 phụ âm trước -ive → âm 1' },
    ],
  },

  // ========= PHẦN V: NGUYÊN ÂM [i] & [y] =========
  {
    id: 'l-p5-1',
    partId: 'part-5',
    lessonRef: 'Bài 56 – 72',
    title: 'Nguyên âm [i] & [y] đọc /aɪ/ vs /ɪ/ — Driving vs Drinking',
    subtitle: 'Bí quyết phân biệt /aɪ/ và /ɪ/ cực nét, kèm ngoại lệ "vàng" trước [ia, ie, io, iu]',
    guidingQuestion: 'Vì sao "driving" đọc /aɪ/ mà "drinking" đọc /ɪ/, và tại sao "edition" chỉ có 1 phụ âm [t] sau [i] nhưng vẫn đọc /ɪ/?',
    contrastPair: [
      {
        word: 'driving',
        ipa: '/ˈdraɪ.vɪŋ/',
        meaning: 'lái xe ([i] + 1 phụ âm + ing → /aɪ/)',
        highlightSegment: 'iv',
        ruleBadge: '1 phụ âm + ing → /aɪ/',
        syllables: [
          { text: 'dri', ipa: 'ˈdraɪ', vietTone: 'đrái', stress: 'primary' },
          { text: 'ving', ipa: 'vɪŋ', vietTone: 'vìng', stress: 'unstressed' },
        ],
      },
      {
        word: 'drinking',
        ipa: '/ˈdrɪŋ.kɪŋ/',
        meaning: 'đang uống ([i] + 2 phụ âm nk → /ɪ/, [n] → /ŋ/)',
        highlightSegment: 'ink',
        ruleBadge: '2 phụ âm → /ɪ/ (và n → /ŋ/)',
        syllables: [
          { text: 'drin', ipa: 'ˈdrɪŋ', vietTone: 'đríng', stress: 'primary' },
          { text: 'king', ipa: 'kɪŋ', vietTone: 'kìng', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'library',
    mindmapCenterIpa: '/ˈlaɪ.brə.ri/',
    mindmapBranches: [
      {
        id: 'i1',
        stepTitle: '1. Dấu hiệu Trọng âm',
        letterFocus: 'y (từ 3 âm)',
        ruleResult: 'Từ 3 âm tiết đuôi [-y] → nhấn âm 1',
        explanation: 'library, warranty, novelty, bankruptcy đều nhấn vào âm tiết thứ nhất (cách đuôi y 1 âm).',
        tone: 'red',
      },
      {
        id: 'i2',
        stepTitle: '2. Công thức [i/y] → /aɪ/',
        letterFocus: 'i + br',
        ruleResult: '[i, y] + [br, cr, dr, pr] → /aɪ/',
        explanation: 'Thêm nữa: +1pa+[e, ing] (driving), [igh, ign] (resign, enlighten), +nguyên âm (diary, giant), đuôi [-fy].',
        tone: 'blue',
      },
      {
        id: 'i3',
        stepTitle: '3. Khác biệt lớn trước [ia/io]',
        letterFocus: 'edition · official',
        ruleResult: '[i] đứng trước [ia, ie, io, iu] → LUÔN đọc /ɪ/',
        explanation: 'Khác với [a, e, o], nguyên âm [i] trước [ia, ie, io] lại đọc ngắn /ɪ/: edition, official, delicious!',
        tone: 'emerald',
      },
      {
        id: 'i4',
        stepTitle: '4. [g, gh] câm & [s] → /z/',
        letterFocus: 'resign /rɪˈzaɪn/',
        ruleResult: 'g trong [-ign] câm · s giữa 2 nguyên âm → /z/',
        explanation: 'resign (/rɪˈzaɪn/), enlighten (/ɪnˈlaɪ.tən/), survival (/səˈvaɪ.vəl/).',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Tiền tố [re-, en-, in-, ex-] nhấn âm 2; đuôi [-val, -sal, -ic, -io] nhấn ngay trước; [-ty, -fy, -y 3 âm] cách 1 âm.',
      vowel: '[i/y] → /aɪ/ khi +1pa+[e, ing], [igh/ign], +[br/cr/dr/pr], +nguyên âm. Trước [ia/ie/io] và còn lại → /ɪ/.',
      toneTip: 'Cực kỳ chú ý: [i] là nguyên âm duy nhất đọc NGẮN (/ɪ/) trước đuôi [-tion, -cial, -cious] (edition, official, delicious)!',
    },
    practiceWords: [
      { word: 'resign', ipa: '/rɪˈzaɪn/', vietGuide: 'rì-zai—n', meaning: 'từ chức', focusLetter: 's, ign', note: 'g câm, s → /z/, ign → /aɪn/' },
      { word: 'enlighten', ipa: '/ɪnˈlaɪ.tən/', vietGuide: 'ìn-lái-tờn', meaning: 'khai sáng', focusLetter: 'igh', note: 'gh câm, igh → /aɪ/' },
      { word: 'edition', ipa: '/ɪˈdɪ.ʃən/', vietGuide: 'ì-đí-shờn', meaning: 'ấn bản', focusLetter: 'i', note: 'trước -io → [i] đọc /ɪ/' },
      { word: 'delicious', ipa: '/dɪˈlɪ.ʃəs/', vietGuide: 'đì-lí-shờs', meaning: 'ngon miệng', focusLetter: 'i, c', note: 'i → /ɪ/, c+io → /ʃə/' },
      { word: 'facility', ipa: '/fəˈsɪ.lɪ.ti/', vietGuide: 'phờ-sí-lì-tì', meaning: 'cơ sở vật chất', focusLetter: 'c, i', note: 'nhấn cách -ty 1 âm, c+i → /s/' },
      { word: 'survival', ipa: '/səˈvaɪ.vəl/', vietGuide: 'sờ-vái-vồl', meaning: 'sự sống sót', focusLetter: 'i', note: 'nhấn trước -val, i+1pa+a → /aɪ/' },
    ],
  },

  // ========= PHẦN VI: NGUYÊN ÂM [o] =========
  {
    id: 'l-p6-1',
    partId: 'part-6',
    lessonRef: 'Bài 73 – 90',
    title: 'Nguyên âm [o] đọc /əʊ/ vs /ɒ/ vs /ʌ/ — Coding vs Nodding',
    subtitle: 'Phân biệt sắc nét 3 cách đọc của [o] cùng các dấu hiệu [oa, old, o-cuối, sive]',
    guidingQuestion: 'Vì sao "coding" đọc /ˈkəʊ.dɪŋ/, "nodding" đọc /ˈnɒ.dɪŋ/, còn "mother" lại đọc /ˈmʌ.ðə/?',
    contrastPair: [
      {
        word: 'coding',
        ipa: '/ˈkəʊ.dɪŋ/',
        meaning: 'lập trình ([o] + 1 phụ âm d + ing → /əʊ/)',
        highlightSegment: 'od',
        ruleBadge: '1 phụ âm + ing → /əʊ/',
        syllables: [
          { text: 'co', ipa: 'ˈkəʊ', vietTone: 'kấu', stress: 'primary' },
          { text: 'ding', ipa: 'dɪŋ', vietTone: 'đìng', stress: 'unstressed' },
        ],
      },
      {
        word: 'nodding',
        ipa: '/ˈnɒ.dɪŋ/',
        meaning: 'gật đầu ([o] + 2 phụ âm dd + ing → /ɒ/)',
        highlightSegment: 'odd',
        ruleBadge: '2 phụ âm → /ɒ/',
        syllables: [
          { text: 'nod', ipa: 'ˈnɒ', vietTone: 'nó', stress: 'primary' },
          { text: 'ding', ipa: 'dɪŋ', vietTone: 'đìng', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'emotion',
    mindmapCenterIpa: '/ɪˈməʊ.ʃən/',
    mindmapBranches: [
      {
        id: 'o1',
        stepTitle: '1. Dấu hiệu Trọng âm',
        letterFocus: 'io',
        ruleResult: 'Nhấn ngay trước [io] → vào [o]',
        explanation: 'Các dấu hiệu khác hút [o]: [o] cuối từ (logo, Apollo), [-sive] (explosive), [oa] (approach).',
        tone: 'red',
      },
      {
        id: 'o2',
        stepTitle: '2. Công thức [o] → /əʊ/',
        letterFocus: 'o + t + io',
        ruleResult: '[o] + 1pa + [e, ing, a, o, ia, io, sive], [oa], [old]',
        explanation: 'coding, emotion, logo, approach /əˈprəʊtʃ/, enfold /ɪnˈfəʊld/, explosive /ɪkˈspləʊ.sɪv/.',
        tone: 'blue',
      },
      {
        id: 'o3',
        stepTitle: '3. Công thức [o] → /ɒ/',
        letterFocus: 'hospital · positive',
        ruleResult: 'Trường hợp còn lại → đọc /ɒ/',
        explanation: 'nodding, comma, monitor, hospital, positive, economic /ˌiː.kəˈnɒ.mɪk/.',
        tone: 'emerald',
      },
      {
        id: 'o4',
        stepTitle: '4. Nhóm [o] → /ʌ/',
        letterFocus: 'mother · money · love',
        ruleResult: 'Nhiều từ chứa [ove] & danh sách quen thuộc',
        explanation: 'Nhớ cụm câu: mother, brother, son, come, love, glove, above, money, month, wonder, company.',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Đuôi [-o] cuối từ nhấn ngay trước (logo, Apollo); [-sive] nhấn ngay trước; [-ic] nhấn ngay trước (economic).',
      vowel: '[o] → /əʊ/ (1 phụ âm + đuôi mở, oa, old/olt); /ʌ/ (nhóm love, mother, money); còn lại → /ɒ/.',
      toneTip: 'Chú ý đuôi [-sive]: chữ [s] trong [-sive] LUÔN đọc /s/ (explosive /ɪkˈspləʊ.sɪv/), không đọc /z/ như positive!',
    },
    practiceWords: [
      { word: 'logo', ipa: '/ˈləʊ.gəʊ/', vietGuide: 'lấu-gầu', meaning: 'biểu trưng', focusLetter: 'o', note: 'o+1pa+o → /əʊ/, o cuối → /əʊ/' },
      { word: 'approach', ipa: '/əˈprəʊtʃ/', vietGuide: 'ờ-prâu—ch', meaning: 'tiếp cận', focusLetter: 'oa, ch', note: 'nhấn chính [oa] → /əʊ/' },
      { word: 'enfold', ipa: '/ɪnˈfəʊld/', vietGuide: 'ìn-phâu—ld', meaning: 'bao bọc', focusLetter: 'old', note: 'cụm [old] → /əʊld/' },
      { word: 'hospital', ipa: '/ˈhɒs.pɪ.təl/', vietGuide: 'hós-pì-tồl', meaning: 'bệnh viện', focusLetter: 'o', note: '1pa trước -al → âm 1, o → /ɒ/' },
      { word: 'positive', ipa: '/ˈpɒ.zɪ.tɪv/', vietGuide: 'pó-zì-tịv', meaning: 'tích cực', focusLetter: 'o, s', note: 's giữa 2 nguyên âm → /z/' },
      { word: 'explosive', ipa: '/ɪkˈspləʊ.sɪv/', vietGuide: 'ìk-splấu-sịv', meaning: 'dễ nổ', focusLetter: 'o, sive', note: 'nhấn trước -sive, o → /əʊ/' },
    ],
  },

  // ========= PHẦN VII: NGUYÊN ÂM [u] =========
  {
    id: 'l-p7-1',
    partId: 'part-7',
    lessonRef: 'Bài 91 – 106',
    title: 'Nguyên âm [u] đọc /ʌ/ vs /uː/ vs /juː/',
    subtitle: 'Quy luật siêu gọn của [u]: 2 phụ âm → /ʌ/; sau [r, l, tr, ch, j] → /uː/; còn lại → /juː/',
    guidingQuestion: 'Tại sao "community" đọc /kəˈmjuː.nɪ.ti/ (có âm /j/), còn "solution" đọc /səˈluː.ʃən/ (không có /j/) và "budget" đọc /ˈbʌ.dʒɪt/?',
    contrastPair: [
      {
        word: 'solution',
        ipa: '/səˈluː.ʃən/',
        meaning: 'giải pháp ([u] đứng sau [l] → /uː/, bỏ /j/)',
        highlightSegment: 'lu',
        ruleBadge: 'Sau [r, l, tr, ch, j] → /uː/',
        syllables: [
          { text: 'so', ipa: 'sə', vietTone: 'sờ', stress: 'unstressed' },
          { text: 'lu', ipa: 'ˈluː', vietTone: 'lú—', stress: 'primary' },
          { text: 'tion', ipa: 'ʃən', vietTone: 'shờn', stress: 'unstressed' },
        ],
      },
      {
        word: 'community',
        ipa: '/kəˈmjuː.nɪ.ti/',
        meaning: 'cộng đồng ([u] sau [m] + 1 phụ âm → /juː/)',
        highlightSegment: 'mu',
        ruleBadge: '1 phụ âm (không sau r/l/j) → /juː/',
        syllables: [
          { text: 'com', ipa: 'kə', vietTone: 'kờ', stress: 'unstressed' },
          { text: 'mu', ipa: 'ˈmjuː', vietTone: 'miú—', stress: 'primary' },
          { text: 'ni', ipa: 'nɪ', vietTone: 'nì', stress: 'unstressed' },
          { text: 'ty', ipa: 'ti', vietTone: 'tì', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'industrial',
    mindmapCenterIpa: '/ɪnˈdʌs.tri.əl/',
    mindmapBranches: [
      {
        id: 'u7-1',
        stepTitle: '1. Dấu hiệu [ia]',
        letterFocus: 'ia',
        ruleResult: 'Nhấn NGAY TRƯỚC [ia] → vào [u]',
        explanation: 'Do trước [ia] là [r] (không thuộc Sài Gòn City) nên [ia] tách đọc /i.əl/.',
        tone: 'red',
      },
      {
        id: 'u7-2',
        stepTitle: '2. [u] + ≥ 2 phụ âm → /ʌ/',
        letterFocus: 'u + str',
        ruleResult: 'Theo sau [u] có ≥ 2 phụ âm → đọc /ʌ/',
        explanation: 'budget, luggage, cultivate, production, industrial, abrupt đều đi theo công thức này!',
        tone: 'blue',
      },
      {
        id: 'u7-3',
        stepTitle: '3. Sau [r, l, tr, ch, j] → /uː/',
        letterFocus: 'solution · conclude',
        ruleResult: 'Khẩu hình đã cong lưỡi nên bỏ /j/ → /uː/',
        explanation: 'rude, rule, conclude, solution, lubricant, cruet đều đọc /uː/ tròn môi.',
        tone: 'emerald',
      },
      {
        id: 'u7-4',
        stepTitle: '4. Các trường hợp mở còn lại → /juː/',
        letterFocus: 'accusing · compute',
        ruleResult: 'Mặc định giữ âm lướt /j/ → /juː/',
        explanation: 'cute, accusing, accumulate, fugitive, community, execute, attitude.',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Từ 2 âm đuôi [-et, -ge, -ule] nhấn âm 1; đuôi [-ute, -ude, -ty, -ate] nhấn cách 1 âm; [-io/ia] nhấn ngay trước.',
      vowel: 'Chỉ cần hỏi 2 câu: Sau [u] có ≥ 2 phụ âm không? (Có → /ʌ/). Trước [u] có phải r, l, tr, ch, j không? (Có → /uː/, Không → /juː/).',
      toneTip: 'Nguyên âm [u] là quy luật dễ nhớ và ít ngoại lệ nhất trong 5 nguyên âm tiếng Anh!',
    },
    practiceWords: [
      { word: 'budget', ipa: '/ˈbʌ.dʒɪt/', vietGuide: 'bắ-gịt', meaning: 'ngân sách', focusLetter: 'u, g', note: 'u+dg (2pa) → /ʌ/, g+e → /dʒ/' },
      { word: 'cultivate', ipa: '/ˈkʌl.tɪ.veɪt/', vietGuide: 'kắl-tì-vềyt', meaning: 'trồng trọt', focusLetter: 'u', note: 'nhấn cách -ate 1 âm, u+lt → /ʌ/' },
      { word: 'conclude', ipa: '/kənˈkluːd/', vietGuide: 'kờn-klu—đ', meaning: 'kết luận', focusLetter: 'lu', note: 'sau [l] → /uː/' },
      { word: 'accusing', ipa: '/əˈkjuː.zɪŋ/', vietGuide: 'ờ-kiú-zìng', meaning: 'buộc tội', focusLetter: 'cc, u, s', note: 'cc → /k/, u → /juː/, s → /z/' },
      { word: 'fugitive', ipa: '/ˈfjuː.dʒɪ.tɪv/', vietGuide: 'phiú-gì-tịv', meaning: 'kẻ chạy trốn', focusLetter: 'u, g', note: '1pa trước -ive → âm 1, u → /juː/' },
      { word: 'usually', ipa: '/ˈjuː.ʒu.ə.li/', vietGuide: 'diú-giù-ờ-lì', meaning: 'thường xuyên', focusLetter: 'u, s', note: 'nguyên âm+s+u → /ʒ/' },
    ],
  },

  // ========= PHẦN VIII: [ar / air] =========
  {
    id: 'l-p8-1',
    partId: 'part-8',
    lessonRef: 'Bài 107 – 115',
    title: 'Nguyên âm [a] đi với [r] — Parking vs Paring',
    subtitle: 'Phân biệt [ar] + phụ âm (/ɑː/), [ar] + nguyên âm & [air] (/eə/), và [w + ar] (/ɔː/)',
    guidingQuestion: 'Tại sao "parking" (đỗ xe) đọc /ˈpɑː.kɪŋ/ mà "paring" (gọt vỏ) chỉ thiếu chữ [k] lại đọc /ˈpeə.rɪŋ/?',
    contrastPair: [
      {
        word: 'parking',
        ipa: '/ˈpɑː.kɪŋ/',
        meaning: 'đỗ xe ([ar] + phụ âm [k] → /ɑː/)',
        highlightSegment: 'ark',
        ruleBadge: '[ar] + phụ âm → /ɑː/',
        syllables: [
          { text: 'par', ipa: 'ˈpɑː', vietTone: 'pá—', stress: 'primary' },
          { text: 'king', ipa: 'kɪŋ', vietTone: 'kìng', stress: 'unstressed' },
        ],
      },
      {
        word: 'paring',
        ipa: '/ˈpeə.rɪŋ/',
        meaning: 'gọt vỏ ([ar] + nguyên âm [i] → /eə/)',
        highlightSegment: 'ari',
        ruleBadge: '[ar] + nguyên âm → /eə/',
        syllables: [
          { text: 'pa', ipa: 'ˈpeə', vietTone: 'pé-ờ', stress: 'primary' },
          { text: 'ring', ipa: 'rɪŋ', vietTone: 'rìng', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'departure',
    mindmapCenterIpa: '/dɪˈpɑː.tʃə/',
    mindmapBranches: [
      {
        id: 'ar1',
        stepTitle: '1. Dấu hiệu [-ture]',
        letterFocus: 'r + ture',
        ruleResult: 'Trước [-ture] là phụ âm [r] → nhấn ngay trước',
        explanation: 'So sánh: future (trước -ture là nguyên âm) vs departure (trước -ture là phụ âm r).',
        tone: 'red',
      },
      {
        id: 'ar2',
        stepTitle: '2. [ar] + phụ âm → /ɑː/',
        letterFocus: 'ar + t',
        ruleResult: 'Đọc âm "a" sâu kéo dài /ɑː/',
        explanation: 'parking /ˈpɑː.kɪŋ/, departure /dɪˈpɑː.tʃə/, car /kɑː/, large /lɑːdʒ/.',
        tone: 'blue',
      },
      {
        id: 'ar3',
        stepTitle: '3. [ar] + nguyên âm & [air] → /eə/',
        letterFocus: 'various · repairable',
        ruleResult: 'Lướt thành nguyên âm đôi /eə/',
        explanation: 'paring /ˈpeə.rɪŋ/, various /ˈveə.ri.əs/, librarian /laɪˈbreə.ri.ən/, prepare /prɪˈpeə/.',
        tone: 'emerald',
      },
      {
        id: 'ar4',
        stepTitle: '4. [w] + [ar] + phụ âm → /ɔː/',
        letterFocus: 'warm · war',
        ruleResult: 'Âm tròn môi [w] biến [ar] thành /ɔː/',
        explanation: 'warm /wɔːm/, warning /ˈwɔː.nɪŋ/, reward /rɪˈwɔːd/. (Tương tự [t] trong departure → /tʃ/).',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Nhìn vào chữ đứng ngay sau [ar] để biết đọc /ɑː/ hay /eə/.',
      vowel: '[ar] + phụ âm → /ɑː/ · [ar] + nguyên âm hoặc [air] → /eə/ · [w + ar + phụ âm] → /ɔː/.',
      toneTip: 'Đừng quên đuôi [-ture] ở departure: [t] + [u] không nhấn luôn biến thành /tʃə/ ("chờ")!',
    },
    practiceWords: [
      { word: 'various', ipa: '/ˈveə.ri.əs/', vietGuide: 'vé-ờ-rì-ờs', meaning: 'đa dạng', focusLetter: 'ar', note: 'ar + nguyên âm i → /eə/' },
      { word: 'prepare', ipa: '/prɪˈpeə/', vietGuide: 'prì-pe-ờ—', meaning: 'chuẩn bị', focusLetter: 'are', note: 'ar + e → /eə/' },
      { word: 'repairable', ipa: '/rɪˈpeə.rə.bəl/', vietGuide: 'rì-pé-ờ-rờ-bồl', meaning: 'sửa được', focusLetter: 'air', note: 'cụm [air] → /eə/' },
      { word: 'warm', ipa: '/wɔːm/', vietGuide: 'wo—m', meaning: 'ấm áp', focusLetter: 'w+ar', note: 'sau w → /ɔː/' },
      { word: 'librarian', ipa: '/laɪˈbreə.ri.ən/', vietGuide: 'lai-bré-ờ-rì-ờn', meaning: 'thủ thư', focusLetter: 'ar', note: 'nhấn trước -ia, ar+i → /eə/' },
    ],
  },

  // ========= PHẦN IX: [er / ear] =========
  {
    id: 'l-p9-1',
    partId: 'part-9',
    lessonRef: 'Bài 116 – 125',
    title: 'Nguyên âm [e] đi với [r] — Converse vs Experience',
    subtitle: 'Phân biệt [er] + phụ âm (/ɜː/), [er] + [ia/ie/io/e] (/ɪə/) và [err] (/e/)',
    guidingQuestion: 'Tại sao "commercial" đọc [er] là /ɜː/, "experience" lại đọc /ɪə/, còn "deterrent" đọc /e/?',
    contrastPair: [
      {
        word: 'commercial',
        ipa: '/kəˈmɜː.ʃəl/',
        meaning: 'thương mại ([er] + phụ âm [c] → /ɜː/)',
        highlightSegment: 'erc',
        ruleBadge: '[er] + phụ âm → /ɜː/',
        syllables: [
          { text: 'com', ipa: 'kə', vietTone: 'kờ', stress: 'unstressed' },
          { text: 'mer', ipa: 'ˈmɜː', vietTone: 'mớ—', stress: 'primary' },
          { text: 'cial', ipa: 'ʃəl', vietTone: 'shồl', stress: 'unstressed' },
        ],
      },
      {
        word: 'experience',
        ipa: '/ɪkˈspɪə.ri.əns/',
        meaning: 'kinh nghiệm ([er] + [ie] → /ɪə/)',
        highlightSegment: 'erie',
        ruleBadge: '[er] + [ie/ia/io] → /ɪə/',
        syllables: [
          { text: 'ex', ipa: 'ɪk', vietTone: 'ìk', stress: 'unstressed' },
          { text: 'pe', ipa: 'ˈspɪə', vietTone: 'spía', stress: 'primary' },
          { text: 'ri', ipa: 'ri', vietTone: 'rì', stress: 'unstressed' },
          { text: 'ence', ipa: 'əns', vietTone: 'ờns', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'conversion',
    mindmapCenterIpa: '/kənˈvɜː.ʃən/',
    mindmapBranches: [
      {
        id: 'er1',
        stepTitle: '1. Dấu hiệu [io]',
        letterFocus: 'io',
        ruleResult: 'Nhấn ngay trước [io] → vào [er]',
        explanation: 'Tiền tố [con-] không nhấn đọc lướt thành /kən/.',
        tone: 'red',
      },
      {
        id: 'er2',
        stepTitle: '2. [er] + phụ âm → /ɜː/',
        letterFocus: 'er + s',
        ruleResult: 'Đọc âm "ơ" kéo dài /ɜː/',
        explanation: 'converse /kənˈvɜːs/, deserve /dɪˈzɜːv/, detergent /dɪˈtɜː.dʒənt/, commercial /kəˈmɜː.ʃəl/.',
        tone: 'blue',
      },
      {
        id: 'er3',
        stepTitle: '3. [er] + [ia/ie/io/e] → /ɪə/',
        letterFocus: 'material · interior',
        ruleResult: 'Chuyển thành nguyên âm đôi /ɪə/',
        explanation: 'experience /ɪkˈspɪə.ri.əns/, material /məˈtɪə.ri.əl/, interior /ɪnˈtɪə.ri.ə/. Còn [err] → /e/ (deterrent).',
        tone: 'emerald',
      },
      {
        id: 'er4',
        stepTitle: '4. Cụm [ear]',
        letterFocus: 'early vs endearing',
        ruleResult: '+ phụ âm → /ɜː/ · + nguyên âm/cuối → /ɪə/',
        explanation: 'early, learn (/ɜː/); endearing, near (/ɪə/). 3 ngoại lệ nổi tiếng: bear, pear, wear (/eə/).',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Tiền tố [con-, de-, ex-] nhấn âm 2; đuôi [ia, ie, io] nhấn ngay trước.',
      vowel: '[er] + phụ âm → /ɜː/ · [er] + [ia/ie/io/e] → /ɪə/ · [err] hoặc trước a/o/y → /e/ (therapy).',
      toneTip: 'Trong conversion: phụ âm [r] + [s] + [io] nên [s] đọc /ʃ/ (vô thanh), khác với division (/ʒ/)!',
    },
    practiceWords: [
      { word: 'converse', ipa: '/kənˈvɜːs/', vietGuide: 'kờn-vơ—s', meaning: 'trò chuyện', focusLetter: 'er', note: 'nhấn âm 2, er+s → /ɜː/' },
      { word: 'material', ipa: '/məˈtɪə.ri.əl/', vietGuide: 'mờ-tía-rì-ồl', meaning: 'chất liệu', focusLetter: 'er', note: 'er + ia → /ɪə/' },
      { word: 'deterrent', ipa: '/dɪˈte.rənt/', vietGuide: 'đì-té-rờnt', meaning: 'sự ngăn chặn', focusLetter: 'err', note: '2 chữ r → /e/' },
      { word: 'early', ipa: '/ˈɜː.li/', vietGuide: 'ớ-lì', meaning: 'sớm', focusLetter: 'ear', note: 'ear + phụ âm → /ɜː/' },
      { word: 'endearing', ipa: '/ɪnˈdɪə.rɪŋ/', vietGuide: 'ìn-đía-rìng', meaning: 'đáng mến', focusLetter: 'ear', note: 'ear + nguyên âm → /ɪə/' },
    ],
  },

  // ========= PHẦN X: [ir] =========
  {
    id: 'l-p10-1',
    partId: 'part-10',
    lessonRef: 'Bài 126 – 133',
    title: 'Nguyên âm [i] đi với [r] — Circular vs Require',
    subtitle: 'Quy luật cực ngắn gọn: [ir] + phụ âm → /ɜː/ · [ir] + nguyên âm → /aɪə/',
    guidingQuestion: 'Tại sao "confirm" và "circular" đọc [ir] là /ɜː/, còn "require" và "enquiring" lại mở rộng thành /aɪə/?',
    contrastPair: [
      {
        word: 'circular',
        ipa: '/ˈsɜː.kjʊ.lə/',
        meaning: 'hình tròn ([ir] + phụ âm [c] → /ɜː/)',
        highlightSegment: 'irc',
        ruleBadge: '[ir] + phụ âm → /ɜː/',
        syllables: [
          { text: 'cir', ipa: 'ˈsɜː', vietTone: 'sớ—', stress: 'primary' },
          { text: 'cu', ipa: 'kjʊ', vietTone: 'kiù', stress: 'unstressed' },
          { text: 'lar', ipa: 'lə', vietTone: 'lờ', stress: 'unstressed' },
        ],
      },
      {
        word: 'require',
        ipa: '/rɪˈkwaɪə/',
        meaning: 'yêu cầu ([ir] + nguyên âm [e] → /aɪə/)',
        highlightSegment: 'ire',
        ruleBadge: '[ir] + nguyên âm → /aɪə/',
        syllables: [
          { text: 're', ipa: 'rɪ', vietTone: 'rì', stress: 'unstressed' },
          { text: 'quire', ipa: 'ˈkwaɪə', vietTone: 'quai-ơ—', stress: 'primary', endStressNoSac: true },
        ],
      },
    ],
    mindmapCenterWord: 'enquiring',
    mindmapCenterIpa: '/ɪnˈkwaɪə.rɪŋ/',
    mindmapBranches: [
      {
        id: 'ir1',
        stepTitle: '1. Tiền tố [en-, re-, con-]',
        letterFocus: 'en-',
        ruleResult: 'Trọng âm rơi vào âm tiết thứ 2',
        explanation: 'enquiring, retiring, require, confirm đều bỏ qua tiền tố đầu, nhấn vào gốc từ.',
        tone: 'red',
      },
      {
        id: 'ir2',
        stepTitle: '2. [ir] + nguyên âm → /aɪə/',
        letterFocus: 'ir + ing',
        ruleResult: 'Đọc lướt 3 bước mượt /aɪə/',
        explanation: 'require /rɪˈkwaɪə/, retiring /rɪˈtaɪə.rɪŋ/, enquiring /ɪnˈkwaɪə.rɪŋ/.',
        tone: 'blue',
      },
      {
        id: 'ir3',
        stepTitle: '3. [ir] + phụ âm → /ɜː/',
        letterFocus: 'confirm · thirty',
        ruleResult: 'Đọc âm "ơ" dài /ɜː/ giống [er]',
        explanation: 'circular /ˈsɜː.kjʊ.lə/, confirm /kənˈfɜːm/, thirty /ˈθɜː.ti/, bird /bɜːd/.',
        tone: 'emerald',
      },
      {
        id: 'ir4',
        stepTitle: '4. Phụ âm [qu] & [c]',
        letterFocus: 'qu → /kw/',
        ruleResult: '[qu] luôn đọc /kw/; [c+i] → /s/',
        explanation: 'Trong circular: chữ c đầu + i → /s/, chữ c thứ hai + u → /k/!',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Đuôi [-ula] nhấn ngay trước (circular, singular); tiền tố [re-, en-, con-] nhấn âm 2.',
      vowel: '[ir] chỉ có đúng 2 nhánh: sau nó là phụ âm/cuối từ → /ɜː/; sau nó là nguyên âm → /aɪə/.',
      toneTip: 'Âm /aɪə/ đọc liền mạch như "ai-ờ" trong một nhịp hơi, không ngắt cứng thành 2 tiếng rời.',
    },
    practiceWords: [
      { word: 'confirm', ipa: '/kənˈfɜːm/', vietGuide: 'kờn-phơ—m', meaning: 'xác nhận', focusLetter: 'ir', note: 'ir + m → /ɜː/' },
      { word: 'thirty', ipa: '/ˈθɜː.ti/', vietGuide: 'thớ-tì', meaning: 'số 30', focusLetter: 'th, ir', note: 'th → /θ/, ir + t → /ɜː/' },
      { word: 'retiring', ipa: '/rɪˈtaɪə.rɪŋ/', vietGuide: 'rì-tái-ờ-rìng', meaning: 'nghỉ hưu', focusLetter: 'ir', note: 'ir + i → /aɪə/' },
      { word: 'circular', ipa: '/ˈsɜː.kjʊ.lə/', vietGuide: 'sớ-kiù-lờ', meaning: 'hình tròn', focusLetter: 'c, ir, u', note: 'nhấn trước -ula, ir+c → /ɜː/' },
    ],
  },

  // ========= PHẦN XI: [or] =========
  {
    id: 'l-p11-1',
    partId: 'part-11',
    lessonRef: 'Bài 134 – 142',
    title: 'Nguyên âm [o] đi với [r] — Important vs Work',
    subtitle: 'Quy luật cực rõ: [or] nhấn đọc /ɔː/, duy nhất sau [w] chuyển sang /ɜː/',
    guidingQuestion: 'Tại sao "memorial", "enormous", "explore" đều đọc [or] thành /ɔː/, nhưng "work" và "world" lại đọc /ɜː/?',
    contrastPair: [
      {
        word: 'enormous',
        ipa: '/ɪˈnɔː.məs/',
        meaning: 'khổng lồ ([or] nhấn bình thường → /ɔː/)',
        highlightSegment: 'or',
        ruleBadge: '[or] nhấn → /ɔː/',
        syllables: [
          { text: 'e', ipa: 'ɪ', vietTone: 'ì', stress: 'unstressed' },
          { text: 'nor', ipa: 'ˈnɔː', vietTone: 'nó—', stress: 'primary' },
          { text: 'mous', ipa: 'məs', vietTone: 'mờs', stress: 'unstressed' },
        ],
      },
      {
        word: 'world',
        ipa: '/wɜːld/',
        meaning: 'thế giới ([w] + [or] → /ɜː/)',
        highlightSegment: 'wor',
        ruleBadge: '[w] + [or] → /ɜː/',
        syllables: [
          { text: 'world', ipa: 'wɜːld', vietTone: 'wơ—ld', stress: 'primary', endStressNoSac: true },
        ],
      },
    ],
    mindmapCenterWord: 'memorial',
    mindmapCenterIpa: '/məˈmɔː.ri.əl/',
    mindmapBranches: [
      {
        id: 'or1',
        stepTitle: '1. Dấu hiệu Trọng âm',
        letterFocus: 'ia',
        ruleResult: 'Nhấn ngay trước [ia] → vào [or]',
        explanation: 'Tương tự với enormous (2 phụ âm rm trước -ous → nhấn ngay trước) và coordinate (cách -ate 1 âm).',
        tone: 'red',
      },
      {
        id: 'or2',
        stepTitle: '2. [or] sau phụ âm thường → /ɔː/',
        letterFocus: 'or',
        ruleResult: 'Đọc âm "o" tròn kéo dài /ɔː/',
        explanation: 'important, memorial, enormous, explore, importing, coordinate đều đọc /ɔː/!',
        tone: 'blue',
      },
      {
        id: 'or3',
        stepTitle: '3. [w] + [or] → /ɜː/',
        letterFocus: 'work · word · world',
        ruleResult: 'Chữ [w] kéo [or] thành /ɜː/',
        explanation: 'Nhớ cụm 4 từ cốt lõi: work (/wɜːk/), word (/wɜːd/), world (/wɜːld/), worth (/wɜːθ/).',
        tone: 'emerald',
      },
      {
        id: 'or4',
        stepTitle: '4. [or] KHÔNG nhấn → /ə/',
        letterFocus: 'monitor · doctor',
        ruleResult: 'Khi không có trọng âm, [or] rút về /ə/',
        explanation: 'Đừng bao giờ đọc "đốc-to"! Nhấn âm 1 nên [or] cuối thành /ə/: doctor /ˈdɒk.tə/.',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Trước [-ous, -ance, -ant]: 2 phụ âm (rm, rt) → nhấn ngay trước (enormous, importance).',
      vowel: '[or] nhấn → /ɔː/ (trừ sau [w] đọc /ɜː/). [or] không nhấn → /ə/.',
      toneTip: 'Chú ý [x] trong explore /ɪkˈsplɔː/: trước trọng âm nhưng sau x là phụ âm [p] nên đọc /ks/ chứ không phải /gz/!',
    },
    practiceWords: [
      { word: 'importance', ipa: '/ɪmˈpɔː.təns/', vietGuide: 'ìm-pó-tờns', meaning: 'tầm quan trọng', focusLetter: 'or', note: '2pa (rt) trước -ance → nhấn or' },
      { word: 'explore', ipa: '/ɪkˈsplɔː/', vietGuide: 'ìk-splo—', meaning: 'khám phá', focusLetter: 'x, or', note: 'x → /ks/, or → /ɔː/' },
      { word: 'coordinate', ipa: '/kəʊˈɔː.dɪ.neɪt/', vietGuide: 'kầu-ó-đì-nềyt', meaning: 'phối hợp', focusLetter: 'or', note: 'nhấn cách -ate 1 âm' },
      { word: 'importing', ipa: '/ɪmˈpɔː.tɪŋ/', vietGuide: 'ìm-pó-tìng', meaning: 'nhập khẩu', focusLetter: 'or', note: 'tiền tố im- → nhấn âm 2' },
      { word: 'work', ipa: '/wɜːk/', vietGuide: 'wơ—k', meaning: 'làm việc', focusLetter: 'wor', note: 'sau w → /ɜː/' },
    ],
  },

  // ========= PHẦN XII: [ur] =========
  {
    id: 'l-p12-1',
    partId: 'part-12',
    lessonRef: 'Bài 143 – 149',
    title: 'Nguyên âm [u] đi với [r] — Burgle vs Incurious',
    subtitle: 'Giống hệt công thức [ir]: [ur] + phụ âm → /ɜː/ · [ur] + nguyên âm → /jʊə/',
    guidingQuestion: 'Vì sao "returning" và "burgle" đọc [ur] là /ɜː/, còn "curious" và "incurious" lại đọc là /jʊə/?',
    contrastPair: [
      {
        word: 'burgle',
        ipa: '/ˈbɜː.gəl/',
        meaning: 'đột nhập ([ur] + phụ âm [g] → /ɜː/)',
        highlightSegment: 'urg',
        ruleBadge: '[ur] + phụ âm → /ɜː/',
        syllables: [
          { text: 'bur', ipa: 'ˈbɜː', vietTone: 'bớ—', stress: 'primary' },
          { text: 'gle', ipa: 'gəl', vietTone: 'gồl', stress: 'unstressed' },
        ],
      },
      {
        word: 'incurious',
        ipa: '/ɪnˈkjʊə.ri.əs/',
        meaning: 'không tò mò ([ur] + nguyên âm [i] → /jʊə/)',
        highlightSegment: 'uri',
        ruleBadge: '[ur] + nguyên âm → /jʊə/',
        syllables: [
          { text: 'in', ipa: 'ɪn', vietTone: 'ìn', stress: 'unstressed' },
          { text: 'cu', ipa: 'ˈkjʊə', vietTone: 'kiúa', stress: 'primary' },
          { text: 'ri', ipa: 'ri', vietTone: 'rì', stress: 'unstressed' },
          { text: 'ous', ipa: 'əs', vietTone: 'ờs', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'returning',
    mindmapCenterIpa: '/rɪˈtɜː.nɪŋ/',
    mindmapBranches: [
      {
        id: 'ur1',
        stepTitle: '1. Tiền tố [re-]',
        letterFocus: 're-',
        ruleResult: 'Nhấn âm tiết thứ 2 → vào [ur]',
        explanation: 'Tiền tố [re-] đứng đầu từ không nhấn đọc lướt thành /rɪ/ ("rì").',
        tone: 'red',
      },
      {
        id: 'ur2',
        stepTitle: '2. [ur] + phụ âm → /ɜː/',
        letterFocus: 'ur + n',
        ruleResult: 'Đọc âm "ơ" dài /ɜː/',
        explanation: 'returning /rɪˈtɜː.nɪŋ/, burgle /ˈbɜː.gəl/, nurse /nɜːs/, burn /bɜːn/.',
        tone: 'blue',
      },
      {
        id: 'ur3',
        stepTitle: '3. [ur] + nguyên âm → /jʊə/',
        letterFocus: 'curious · pure',
        ruleResult: 'Thêm âm lướt /j/ + /ʊə/ → /jʊə/',
        explanation: 'incurious /ɪnˈkjʊə.ri.əs/, curious /ˈkjʊə.ri.əs/, pure /pjʊə/. (Sau r/l/j thì bỏ /j/ còn /ʊə/).',
        tone: 'emerald',
      },
      {
        id: 'ur4',
        stepTitle: '4. [ur] không nhấn → /ə/',
        letterFocus: 'future · departure',
        ruleResult: 'Đuôi [-ture] không nhấn → /tʃə/',
        explanation: 'Khi [ur] không mang trọng âm (như trong -ture), nó thu gọn nhẹ nhàng về /ə/.',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Từ 2 âm đuôi [-le] nhấn âm 1 (burgle); đuôi [-ious] nhấn ngay trước (incurious); tiền tố [re-] nhấn âm 2.',
      vowel: '[ur] + phụ âm → /ɜː/ · [ur] + nguyên âm → /jʊə/.',
      toneTip: 'Bộ ba [er, ir, ur] + phụ âm đều đọc CHUNG một âm /ɜː/ — học 1 quy luật ăn trọn cả 3 phần!',
    },
    practiceWords: [
      { word: 'returning', ipa: '/rɪˈtɜː.nɪŋ/', vietGuide: 'rì-tớ-nìng', meaning: 'trở về', focusLetter: 'ur', note: 'ur + n → /ɜː/' },
      { word: 'burgle', ipa: '/ˈbɜː.gəl/', vietGuide: 'bớ-gồl', meaning: 'trộm đột nhập', focusLetter: 'ur, g', note: 'g+l → /g/, ur+g → /ɜː/' },
      { word: 'curious', ipa: '/ˈkjʊə.ri.əs/', vietGuide: 'kiúa-rì-ờs', meaning: 'tò mò', focusLetter: 'ur', note: 'ur + i → /jʊə/' },
      { word: 'pure', ipa: '/pjʊə/', vietGuide: 'piua—', meaning: 'tinh khiết', focusLetter: 'ure', note: 'ur + e → /jʊə/' },
    ],
  },

  // ========= PHẦN XIII: NGUYÊN ÂM ĐÔI =========
  {
    id: 'l-p13-1',
    partId: 'part-13',
    lessonRef: 'Bài 150 – 163',
    title: 'Nguyên âm đôi [ou], [ee], [eer] & Tổng kết về đích',
    subtitle: 'Phân biệt [ou] (/aʊ/ vs /ʌ/ vs /uː/) và [ee] (/iː/) vs [eer] (/ɪə/)',
    guidingQuestion: 'Tại sao "surround" đọc [ou] là /aʊ/, "country" đọc là /ʌ/, còn "engineer" có [eer] lại đọc /ɪə/?',
    contrastPair: [
      {
        word: 'surround',
        ipa: '/səˈraʊnd/',
        meaning: 'bao quanh ([ou] quy luật chung → /aʊ/)',
        highlightSegment: 'ou',
        ruleBadge: '[ou] chung → /aʊ/',
        syllables: [
          { text: 'sur', ipa: 'sə', vietTone: 'sờ', stress: 'unstressed' },
          { text: 'round', ipa: 'ˈraʊnd', vietTone: 'rao—nd', stress: 'primary', endStressNoSac: true },
        ],
      },
      {
        word: 'country',
        ipa: '/ˈkʌn.tri/',
        meaning: 'đất nước (danh sách [ou] đọc /ʌ/)',
        highlightSegment: 'ou',
        ruleBadge: 'Nhóm đặc biệt → /ʌ/',
        syllables: [
          { text: 'coun', ipa: 'ˈkʌn', vietTone: 'kắn', stress: 'primary' },
          { text: 'try', ipa: 'tri', vietTone: 'trì', stress: 'unstressed' },
        ],
      },
    ],
    mindmapCenterWord: 'pronouncing',
    mindmapCenterIpa: '/prəˈnaʊn.sɪŋ/',
    mindmapBranches: [
      {
        id: 'd1',
        stepTitle: '1. Tiền tố [pro-, su-]',
        letterFocus: 'pro-',
        ruleResult: 'Nhấn âm tiết thứ 2 → vào [ou]',
        explanation: 'pronouncing /prəˈnaʊn.sɪŋ/, surround /səˈraʊnd/. Tiền tố không nhấn rút về /ə/.',
        tone: 'red',
      },
      {
        id: 'd2',
        stepTitle: '2. Ba nhóm của [ou]',
        letterFocus: 'ou',
        ruleResult: 'Chung /aʊ/ · Danh sách /ʌ/ · Ít từ /uː/',
        explanation: '/aʊ/: cloud, surround. /ʌ/: country, couple, enough, young, double, touch, trouble. /uː/: group, soup.',
        tone: 'blue',
      },
      {
        id: 'd3',
        stepTitle: '3. [ee] & [eer]',
        letterFocus: 'succeed · engineer',
        ruleResult: '[ee] hút trọng âm → /iː/ · [eer] → /ɪə/',
        explanation: 'succeed /səkˈsiːd/, agree /əˈgriː/, engineer /ˌen.dʒɪˈnɪə/, cheer /tʃɪə/.',
        tone: 'emerald',
      },
      {
        id: 'd4',
        stepTitle: '4. [c] + [i] → /s/',
        letterFocus: 'c + ing',
        ruleResult: 'Chữ [c] đứng trước [i] đọc thành /s/',
        explanation: 'Áp dụng sơ đồ tư duy [c]: pronouncing có [c] + [i] nên đọc mềm /s/!',
        tone: 'amber',
      },
    ],
    quickRules: {
      stress: 'Các cụm [ee, eer, ai, ay, oa, au, aw] có lực hút trọng âm rất mạnh — nhấn thẳng vào chính nó!',
      vowel: '[ou] mặc định → /aʊ/ (nhớ 7 từ /ʌ/: country, couple, enough, young, double, touch, trouble). [ee] → /iː/, [eer] → /ɪə/.',
      toneTip: 'Kết hợp đủ 4 bước (Trọng âm → Nguyên âm → Phụ âm → Dấu Tiếng Việt), bạn đã tự đánh vần được hàng nghìn từ tiếng Anh!',
    },
    practiceWords: [
      { word: 'pronouncing', ipa: '/prəˈnaʊn.sɪŋ/', vietGuide: 'prờ-náo-sìng', meaning: 'đang phát âm', focusLetter: 'ou, c', note: 'ou → /aʊ/, c+i → /s/' },
      { word: 'enough', ipa: '/ɪˈnʌf/', vietGuide: 'ì-nă—ph', meaning: 'đủ', focusLetter: 'ou, gh', note: 'ou → /ʌ/, gh → /f/' },
      { word: 'succeed', ipa: '/səkˈsiːd/', vietGuide: 'sờk-si—đ', meaning: 'thành công', focusLetter: 'cc, ee', note: 'cc → /ks/, nhấn [ee] → /iː/' },
      { word: 'engineer', ipa: '/ˌen.dʒɪˈnɪə/', vietGuide: 'en-gì-nia—', meaning: 'kỹ sư', focusLetter: 'g, eer', note: 'g+i → /dʒ/, nhấn [eer] → /ɪə/' },
      { word: 'group', ipa: '/gruːp/', vietGuide: 'gru—p', meaning: 'nhóm', focusLetter: 'ou', note: 'nhóm ngoại lệ đọc /uː/' },
    ],
  },
];
