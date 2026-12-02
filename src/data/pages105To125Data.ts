export interface MindmapBranch105 {
  step: string;
  label: string;
  rule: string;
  tone: 'red' | 'amber' | 'emerald' | 'blue';
}

export interface ExceptionWord105 {
  word: string;
  ipa: string;
  note: string;
  meaning: string;
}

export interface PracticeWord105 {
  word: string;
  ipa: string;
  sound: '/eɪ/' | '/æ/';
  cue: string;
  table: 1 | 2 | 3;
  stressHint?: string;
}

export interface ConsonantBranch {
  ipa: string;
  condition: string;
  examples: { word: string; ipa: string; highlight: string }[];
  tone: 'red' | 'amber' | 'emerald' | 'blue';
}

export interface ConsonantDiagram {
  id: 't' | 'c' | 'g';
  letter: string;
  title: string;
  pageRef: string;
  summary: string;
  branches: ConsonantBranch[];
  quickCheck: {
    word: string;
    ipa: string;
    target: string;
    correctIpa: string;
    options: string[];
    explain: string;
  }[];
}

// =========================================================================
// SƠ ĐỒ 3 PHỤ ÂM BIẾN ĐỔI CỐT LÕI (TRANG 109, 117, 120, 124)
// =========================================================================

export const CONSONANT_T_DIAGRAM: ConsonantDiagram = {
  id: 't',
  letter: '[t]',
  title: 'Sơ đồ nhận dạng 3 cách đọc Phụ âm [t]',
  pageRef: 'Trang 109 & 113',
  summary: 'Nhìn chữ cái ngay sau [t]: gặp [ia, ie, io] đọc /ʃ/, gặp [u] không nhấn đọc /tʃ/, còn lại giữ nguyên /t/.',
  branches: [
    {
      ipa: '/ʃ/',
      condition: '[t] + [ia, ie, io] → [tion] đọc /ʃən/ hoặc /ʃn/',
      examples: [
        { word: 'creation', ipa: '/kriˈeɪ.ʃən/', highlight: 't + io → /ʃ/' },
        { word: 'reaction', ipa: '/riˈæk.ʃən/', highlight: 't + io → /ʃ/' },
        { word: 'spatial', ipa: '/ˈspeɪ.ʃəl/', highlight: 't + ia → /ʃ/' },
      ],
      tone: 'red',
    },
    {
      ipa: '/tʃ/',
      condition: '[t] + [u] thuộc âm tiết KHÔNG nhấn trọng âm',
      examples: [
        { word: 'nature', ipa: '/ˈneɪ.tʃə/', highlight: 't + u (nhẹ) → /tʃ/' },
        { word: 'picture', ipa: '/ˈpɪk.tʃə/', highlight: 't + u (nhẹ) → /tʃ/' },
        { word: 'future', ipa: '/ˈfjuː.tʃə/', highlight: 't + u (nhẹ) → /tʃ/' },
      ],
      tone: 'amber',
    },
    {
      ipa: '/t/',
      condition: 'Trường hợp còn lại → giữ nguyên /t/',
      examples: [
        { word: 'container', ipa: '/kənˈteɪ.nə/', highlight: 't + ai → /t/' },
        { word: 'table', ipa: '/ˈteɪ.bəl/', highlight: 't + a → /t/' },
        { word: 'dictator', ipa: '/dɪkˈteɪ.tə/', highlight: 't + o → /t/' },
      ],
      tone: 'emerald',
    },
  ],
  quickCheck: [
    {
      word: 'station',
      ipa: '/ˈsteɪ.ʃən/',
      target: '[t] trong tion',
      correctIpa: '/ʃ/',
      options: ['/ʃ/', '/tʃ/', '/t/'],
      explain: '[t] + [io] nên đọc là /ʃ/ → [tion] = /ʃən/.',
    },
    {
      word: 'container',
      ipa: '/kənˈteɪ.nə/',
      target: '[t] trong tain',
      correctIpa: '/t/',
      options: ['/ʃ/', '/tʃ/', '/t/'],
      explain: '[t] đứng trước [ai], không rơi vào TH 1 & 2 nên giữ nguyên /t/.',
    },
    {
      word: 'nature',
      ipa: '/ˈneɪ.tʃə/',
      target: '[t] trong ture',
      correctIpa: '/tʃ/',
      options: ['/ʃ/', '/tʃ/', '/t/'],
      explain: '[t] + [u] ở âm tiết không nhấn nên đọc thành /tʃ/.',
    },
    {
      word: 'vacation',
      ipa: '/vəˈkeɪ.ʃən/',
      target: '[t] trong tion',
      correctIpa: '/ʃ/',
      options: ['/ʃ/', '/tʃ/', '/t/'],
      explain: '[t] + [io] → đọc thành /ʃ/.',
    },
  ],
};

export const CONSONANT_C_DIAGRAM: ConsonantDiagram = {
  id: 'c',
  letter: '[c]',
  title: 'Sơ đồ nhận dạng 4 cách đọc Phụ âm [c]',
  pageRef: 'Trang 117 & 120',
  summary: 'Nhìn chữ cái ngay sau [c]: gặp [ia, ie, io] → /ʃ/, gặp [e, i, y] → /s/, trường hợp còn lại → /k/, một số từ gốc Ý → /tʃ/.',
  branches: [
    {
      ipa: '/ʃ/',
      condition: '[c] + [ia, ie, io] → [cial] đọc là /ʃəl/',
      examples: [
        { word: 'facial', ipa: '/ˈfeɪ.ʃəl/', highlight: 'c + ia → /ʃ/' },
        { word: 'financial', ipa: '/faɪˈnæn.ʃəl/', highlight: 'c + ia → /ʃ/' },
        { word: 'glacial', ipa: '/ˈɡleɪ.ʃəl/', highlight: 'c + ia → /ʃ/' },
      ],
      tone: 'red',
    },
    {
      ipa: '/s/',
      condition: '[c] + [e, i, y]',
      examples: [
        { word: 'facer', ipa: '/ˈfeɪ.sə/', highlight: 'c + e → /s/' },
        { word: 'cancer', ipa: '/ˈkæn.sə/', highlight: 'c2 + e → /s/' },
        { word: 'citation', ipa: '/saɪˈteɪ.ʃən/', highlight: 'c + i → /s/' },
      ],
      tone: 'amber',
    },
    {
      ipa: '/k/',
      condition: 'Trường hợp còn lại → đọc là /k/',
      examples: [
        { word: 'backer', ipa: '/ˈbæ.kə/', highlight: 'ck + e → /k/' },
        { word: 'caper', ipa: '/ˈkeɪ.pə/', highlight: 'c + a → /k/' },
        { word: 'acacia', ipa: '/əˈkeɪ.ʃə/', highlight: 'c1 + a → /k/' },
      ],
      tone: 'emerald',
    },
    {
      ipa: '/tʃ/',
      condition: 'Một số từ gốc Ý (ghi nhớ riêng)',
      examples: [
        { word: 'cello', ipa: '/ˈtʃe.ləʊ/', highlight: 'gốc Ý → /tʃ/' },
        { word: 'cappuccino', ipa: '/ˌkæ.pəˈtʃiː.nəʊ/', highlight: 'gốc Ý → /tʃ/' },
      ],
      tone: 'blue',
    },
  ],
  quickCheck: [
    {
      word: 'facial',
      ipa: '/ˈfeɪ.ʃəl/',
      target: '[c] trong cial',
      correctIpa: '/ʃ/',
      options: ['/ʃ/', '/s/', '/k/'],
      explain: '[c] đứng trước [ia] → đọc là /ʃ/ ([cial] = /ʃəl/).',
    },
    {
      word: 'facer',
      ipa: '/ˈfeɪ.sə/',
      target: '[c] trong cer',
      correctIpa: '/s/',
      options: ['/ʃ/', '/s/', '/k/'],
      explain: '[c] đứng trước [e] → đọc là /s/.',
    },
    {
      word: 'backer',
      ipa: '/ˈbæ.kə/',
      target: '[c] trong cker',
      correctIpa: '/k/',
      options: ['/ʃ/', '/s/', '/k/'],
      explain: '[c] không đứng trước [ia,ie,io] hay [e,i,y] → đọc là /k/.',
    },
    {
      word: 'racial',
      ipa: '/ˈreɪ.ʃəl/',
      target: '[c] trong cial',
      correctIpa: '/ʃ/',
      options: ['/ʃ/', '/s/', '/k/'],
      explain: '[c] + [ia] → đọc là /ʃ/.',
    },
  ],
};

export const CONSONANT_G_DIAGRAM: ConsonantDiagram = {
  id: 'g',
  letter: '[g]',
  title: 'Sơ đồ nhận dạng Phụ âm [g]',
  pageRef: 'Trang 124',
  summary: 'Nếu [g] đứng trước [e, i, y] thì đọc là /dʒ/, các trường hợp còn lại giữ nguyên /ɡ/. Nhớ 3 từ ngoại lệ vàng!',
  branches: [
    {
      ipa: '/dʒ/',
      condition: '[g] + [e, i, y] → đọc thành /dʒ/',
      examples: [
        { word: 'arrange', ipa: '/əˈreɪndʒ/', highlight: 'g + e → /dʒ/' },
        { word: 'endanger', ipa: '/ɪnˈdeɪn.dʒə/', highlight: 'g + e → /dʒ/' },
        { word: 'pager', ipa: '/ˈpeɪ.dʒə/', highlight: 'g + e → /dʒ/' },
      ],
      tone: 'red',
    },
    {
      ipa: '/ɡ/',
      condition: 'Trường hợp còn lại → giữ nguyên /ɡ/',
      examples: [
        { word: 'grange', ipa: '/ɡreɪndʒ/', highlight: 'g1 + r → /ɡ/' },
        { word: 'gaining', ipa: '/ˈɡeɪ.nɪŋ/', highlight: 'g + a → /ɡ/' },
        { word: 'alligator', ipa: '/ˈæ.lɪ.ɡeɪ.tə/', highlight: 'g + a → /ɡ/' },
      ],
      tone: 'amber',
    },
    {
      ipa: 'Ngoại lệ /ɡ/',
      condition: '3 từ ngoại lệ cực hay gặp (dù [g] + [e, i] vẫn đọc /ɡ/)',
      examples: [
        { word: 'get', ipa: '/ɡet/', highlight: 'ngoại lệ → /ɡ/' },
        { word: 'begin', ipa: '/bɪˈɡɪn/', highlight: 'ngoại lệ → /ɡ/' },
        { word: 'forget', ipa: '/fəˈɡet/', highlight: 'ngoại lệ → /ɡ/' },
      ],
      tone: 'emerald',
    },
  ],
  quickCheck: [
    {
      word: 'stranger',
      ipa: '/ˈstreɪn.dʒə/',
      target: '[g] trong ger',
      correctIpa: '/dʒ/',
      options: ['/dʒ/', '/ɡ/'],
      explain: '[g] đứng trước [e] → đọc là /dʒ/.',
    },
    {
      word: 'angel',
      ipa: '/ˈeɪn.dʒəl/',
      target: '[g] trong gel',
      correctIpa: '/dʒ/',
      options: ['/dʒ/', '/ɡ/'],
      explain: '[g] đứng trước [e] → đọc là /dʒ/.',
    },
    {
      word: 'begin',
      ipa: '/bɪˈɡɪn/',
      target: '[g] trong gin',
      correctIpa: '/ɡ/',
      options: ['/dʒ/', '/ɡ/'],
      explain: 'Từ ngoại lệ kinh điển của sách (get, begin, forget) → đọc /ɡ/!',
    },
    {
      word: 'grange',
      ipa: '/ɡreɪndʒ/',
      target: '[g] ĐẦU từ (gr)',
      correctIpa: '/ɡ/',
      options: ['/dʒ/', '/ɡ/'],
      explain: '[g] đầu đứng trước [r] → giữ nguyên /ɡ/ (còn [g] cuối + [e] → /dʒ/).',
    },
  ],
};

// =========================================================================
// CHẶNG 1 · TRANG 105 – 107 · BÀI HỌC 24: aviator – alligator
// =========================================================================

export const B24_MINDMAP: MindmapBranch105[] = [
  { step: '1. Trọng âm', label: "Cách 1 âm", rule: '[ator] (từ 4+ âm tiết) → trọng âm cách [ator] 1 âm tiết', tone: 'red' },
  { step: '2. Âm [a]', label: '/eɪ/ vs /æ/', rule: '[a] + 1 phụ âm (trừ R) + [ia] → /eɪ/; còn lại → /æ/', tone: 'amber' },
  { step: '3. Âm [i]', label: '/ɪ/', rule: '[i] không nhấn trọng âm → đọc là /ɪ/ (thêm dấu huyền)', tone: 'emerald' },
  { step: '4. Âm [ator]', label: '/eɪ.tə/', rule: '[ator] đọc là /eɪ.tə/ (thêm dấu huyền vào /eɪ/ và /tə/)', tone: 'blue' },
];

export const B24_EXCEPTIONS: ExceptionWord105[] = [
  { word: 'predator', ipa: '/ˈpre.də.tə/', note: '3 âm tiết nhưng trọng âm rơi âm 1, [ator] → /ə.tə/', meaning: 'động vật ăn thịt' },
  { word: 'senator', ipa: '/ˈse.nə.tə/', note: '3 âm tiết nhưng trọng âm rơi âm 1, [ator] → /ə.tə/', meaning: 'thượng nghị sĩ' },
  { word: 'orator', ipa: '/ˈɒ.rə.tə/', note: '3 âm tiết nhưng trọng âm rơi âm 1, [ator] → /ə.tə/', meaning: 'nhà hùng biện' },
];

export const B24_TABLE1_4SYL: PracticeWord105[] = [
  { word: 'aviator', ipa: '/ˈeɪ.vi.eɪ.tə/', sound: '/eɪ/', cue: 'a + v + ia → /eɪ/', table: 1 },
  { word: 'calculator', ipa: '/ˈkæl.kjʊ.leɪ.tə/', sound: '/æ/', cue: 'a + lc + u → /æ/', table: 1 },
  { word: 'activator', ipa: '/ˈæk.tɪ.veɪ.tə/', sound: '/æ/', cue: 'a + ct + i → /æ/', table: 1 },
  { word: 'actuator', ipa: '/ˈæk.tjʊ.eɪ.tə/', sound: '/æ/', cue: 'a + ct + u → /æ/', table: 1 },
  { word: 'agitator', ipa: '/ˈæ.dʒɪ.teɪ.tə/', sound: '/æ/', cue: 'a + g + it (ko ia) → /æ/', table: 1 },
  { word: 'alligator', ipa: '/ˈæ.lɪ.ɡeɪ.tə/', sound: '/æ/', cue: 'a + ll + i → /æ/', table: 1 },
  { word: 'animator', ipa: '/ˈæ.nɪ.meɪ.tə/', sound: '/æ/', cue: 'a + n + im (ko ia) → /æ/', table: 1 },
  { word: 'calibrator', ipa: '/ˈkæ.lɪ.breɪ.tə/', sound: '/æ/', cue: 'a + l + ib (ko ia) → /æ/', table: 1 },
  { word: 'collaborator', ipa: '/kəˈlæ.bə.reɪ.tə/', sound: '/æ/', cue: 'a + b + o (ko ia) → /æ/', table: 1 },
  { word: 'tabulator', ipa: '/ˈtæ.bjʊ.leɪ.tə/', sound: '/æ/', cue: 'a + b + u → /æ/', table: 1 },
  { word: 'radiator', ipa: '/ˈreɪ.di.eɪ.tə/', sound: '/eɪ/', cue: 'a + d + ia → /eɪ/', table: 1 },
  { word: 'evaporator', ipa: '/ɪˈvæ.pə.reɪ.tə/', sound: '/æ/', cue: 'a + p + o (ko ia) → /æ/', table: 1 },
  { word: 'navigator', ipa: '/ˈnæ.vɪ.ɡeɪ.tə/', sound: '/æ/', cue: 'a + v + ig (ko ia) → /æ/', table: 1 },
  { word: 'evaluator', ipa: '/ɪˈvæ.ljʊ.eɪ.tə/', sound: '/æ/', cue: 'a + l + u → /æ/', table: 1 },
  { word: 'fabricator', ipa: '/ˈfæ.brɪ.keɪ.tə/', sound: '/æ/', cue: 'a + br + i → /æ/', table: 1 },
];

export const B24_TABLE2_3SYL: { word: string; ipa: string; stressChunk: string }[] = [
  { word: 'dictator', ipa: '/dɪkˈteɪ.tə/', stressChunk: 'dic-TÁ-tor' },
  { word: 'narrator', ipa: '/nəˈreɪ.tə/', stressChunk: 'nar-RÁ-tor' },
  { word: 'scrutator', ipa: '/skruːˈteɪ.tə/', stressChunk: 'scru-TÁ-tor' },
  { word: 'cremator', ipa: '/krɪˈmeɪ.tə/', stressChunk: 'cre-MÁ-tor' },
  { word: 'testator', ipa: '/tesˈteɪ.tə/', stressChunk: 'tes-TÁ-tor' },
  { word: 'vibrator', ipa: '/vaɪˈbreɪ.tə/', stressChunk: 'vi-BRÁ-tor' },
  { word: 'collator', ipa: '/kəˈleɪ.tə/', stressChunk: 'col-LÁ-tor' },
  { word: 'mandator', ipa: '/mænˈdeɪ.tə/', stressChunk: 'man-DÁ-tor' },
  { word: 'curator', ipa: '/kjʊəˈreɪ.tə/', stressChunk: 'cu-RÁ-tor' },
  { word: 'fellator', ipa: '/fəˈleɪ.tə/', stressChunk: 'fel-LÁ-tor' },
  { word: 'inflator', ipa: '/ɪnˈfleɪ.tə/', stressChunk: 'in-FLÁ-tor' },
  { word: 'spectator', ipa: '/spekˈteɪ.tə/', stressChunk: 'spec-TÁ-tor' },
  { word: 'equator', ipa: '/ɪˈkweɪ.tə/', stressChunk: 'e-QUÁ-tor' },
  { word: 'migrator', ipa: '/maɪˈɡreɪ.tə/', stressChunk: 'mi-GRÁ-tor' },
  { word: 'creator', ipa: '/kriˈeɪ.tə/', stressChunk: 'cre-Á-tor' },
  { word: 'dilator', ipa: '/daɪˈleɪ.tə/', stressChunk: 'di-LÁ-tor' },
  { word: 'donator', ipa: '/dəʊˈneɪ.tə/', stressChunk: 'do-NÁ-tor' },
  { word: 'cunctator', ipa: '/kʌŋkˈteɪ.tə/', stressChunk: 'cunc-TÁ-tor' },
  { word: 'translator', ipa: '/trænsˈleɪ.tə/', stressChunk: 'trans-LÁ-tor' },
  { word: 'rotator', ipa: '/rəʊˈteɪ.tə/', stressChunk: 'ro-TÁ-tor' },
];

// =========================================================================
// CHẶNG 2 · TRANG 108 – 111 · BÀI HỌC 25: reaction – creation
// =========================================================================

export const B25_MINDMAP: MindmapBranch105[] = [
  { step: '1. Trọng âm', label: 'Trước [io]', rule: 'Từ có [io] → trọng âm vào nguyên âm ngay trước [io]', tone: 'red' },
  { step: '2. Âm [a]', label: '/eɪ/ vs /æ/', rule: '[a] + 1 phụ âm (trừ R) + [ia, io] → /eɪ/; còn lại → /æ/', tone: 'amber' },
  { step: '3. Âm [t]', label: '/ʃ/', rule: '[t] + [io] → [t] đọc là /ʃ/ ([tion] = /ʃən/ hoặc /ʃn/)', tone: 'emerald' },
  { step: '4. Âm [e]', label: '/ɪ/', rule: '[e] không nhấn trọng âm → đọc là /ɪ/ (creation: /kriˈeɪ.ʃən/)', tone: 'blue' },
];

export const B25_EXCEPTIONS: ExceptionWord105[] = [
  { word: 'irrational', ipa: '/ɪˈræ.ʃə.nl/', note: 'Có [a]+t+[io] nhưng là ngoại lệ → đọc /æ/', meaning: 'phi lý' },
  { word: 'national', ipa: '/ˈnæ.ʃə.nəl/', note: 'Khác với nation /ˈneɪ.ʃən/! National đọc /æ/', meaning: 'thuộc quốc gia' },
  { word: 'ration', ipa: '/ˈræ.ʃən/', note: 'Ngoại lệ [a]+t+[io] → đọc /æ/', meaning: 'khẩu phần' },
  { word: 'rational', ipa: '/ˈræ.ʃə.nl/', note: 'Ngoại lệ [a]+t+[io] → đọc /æ/', meaning: 'hợp lý' },
];

export const B25_PRACTICE_WORDS: PracticeWord105[] = [
  // Bảng 1 (Trang 110) — 20 từ /eɪ/
  { word: 'citation', ipa: '/saɪˈteɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'collation', ipa: '/kɒˈleɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'conflation', ipa: '/kənˈfleɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'cremation', ipa: '/krɪˈmeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'deflation', ipa: '/dɪˈfleɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'dictation', ipa: '/dɪkˈteɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'dilation', ipa: '/daɪˈleɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'donation', ipa: '/dəʊˈneɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'duration', ipa: '/djʊəˈreɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'elation', ipa: '/ɪˈleɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'equation', ipa: '/ɪˈkweɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'gradation', ipa: '/ɡrəˈdeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'formation', ipa: '/fɔːˈmeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'vibration', ipa: '/vaɪˈbreɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'vocation', ipa: '/vəʊˈkeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'migration', ipa: '/maɪˈɡreɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'inflation', ipa: '/ɪnˈfleɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'legation', ipa: '/lɪˈɡeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'location', ipa: '/ləʊˈkeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  { word: 'station', ipa: '/ˈsteɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 1 },
  // Bảng 2 (Trang 111) — 19 từ /æ/ + 1 từ bẫy lactation (/eɪ/)
  { word: 'action', ipa: '/ˈæk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'attraction', ipa: '/əˈtræk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'caption', ipa: '/ˈkæp.ʃən/', sound: '/æ/', cue: 'a + pt (2 PA) + io → /æ/', table: 2 },
  { word: 'detraction', ipa: '/dɪˈtræk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'diffraction', ipa: '/dɪˈfræk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'factional', ipa: '/ˈfæk.ʃə.nəl/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'exaction', ipa: '/ɪɡˈzæk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'fractional', ipa: '/ˈfræk.ʃə.nl/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'faction', ipa: '/ˈfæk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'infraction', ipa: '/ɪnˈfræk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'fraction', ipa: '/ˈfræk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'reaction', ipa: '/riˈæk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'inaction', ipa: '/ɪnˈæk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'redaction', ipa: '/rɪˈdæk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'lactation', ipa: '/lækˈteɪ.ʃən/', sound: '/eɪ/', cue: 'Bẫy hay! Trọng âm ở [ta] + t + io → /eɪ/', table: 2 },
  { word: 'retraction', ipa: '/rɪˈtræk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'sanction', ipa: '/ˈsæŋk.ʃən/', sound: '/æ/', cue: 'a + nct (3 PA) + io → /æ/', table: 2 },
  { word: 'traction', ipa: '/ˈtræk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'refraction', ipa: '/rɪˈfræk.ʃən/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  { word: 'actionable', ipa: '/ˈæk.ʃə.nə.bl/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 2 },
  // Bảng 3 (Trang 111) — 20 từ hỗn hợp
  { word: 'mutation', ipa: '/mjuːˈteɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'nation', ipa: '/ˈneɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'narration', ipa: '/nəˈreɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'negation', ipa: '/nɪˈɡeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'notation', ipa: '/nəʊˈteɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'nutation', ipa: '/njuːˈteɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'oration', ipa: '/ɔːˈreɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'ovation', ipa: '/əʊˈveɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'probation', ipa: '/prəˈbeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'pulsation', ipa: '/pʌlˈseɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'relation', ipa: '/rɪˈleɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'relationship', ipa: '/rɪˈleɪ.ʃən.ʃɪp/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'rotation', ipa: '/rəʊˈteɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'vacation', ipa: '/vəˈkeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'sedation', ipa: '/sɪˈdeɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'sensation', ipa: '/senˈseɪ.ʃən/', sound: '/eɪ/', cue: 'a + t + io → /eɪ/', table: 3 },
  { word: 'distraction', ipa: '/dɪsˈtræk.ʃn/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 3 },
  { word: 'extraction', ipa: '/ɪksˈtræk.ʃn/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 3 },
  { word: 'subtraction', ipa: '/səbˈtræk.ʃn/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 3 },
  { word: 'transaction', ipa: '/trænˈzæk.ʃn/', sound: '/æ/', cue: 'a + ct (2 PA) + io → /æ/', table: 3 },
];

// =========================================================================
// CHẶNG 3 · TRANG 112 – 115 · BÀI HỌC 26: available – container ([ai])
// =========================================================================

export const B26_MINDMAP: MindmapBranch105[] = [
  { step: '1. Trọng âm', label: 'Ở chính [ai]', rule: 'Từ có [ai] → trọng âm ở chính [ai] (có 2 [ai] thì ưu tiên [ai] sau)', tone: 'red' },
  { step: '2. Âm [ai]', label: '/eɪ/', rule: '[ai] + phụ âm (trừ R) → [ai] luôn đọc là /eɪ/', tone: 'amber' },
  { step: '3. Âm [t]', label: '/t/', rule: 'Trong container, [t] ở trường hợp còn lại → giữ nguyên /t/', tone: 'emerald' },
  { step: '4. Âm [er]', label: '/ə/', rule: '[er] không nhấn trọng âm → đọc là /ə/', tone: 'blue' },
];

export const B26_EXCEPTIONS: ExceptionWord105[] = [
  { word: 'email', ipa: '/ˈiː.meɪl/', note: 'Trọng âm rơi âm 1 (/ˈiː/), KHÔNG vào [ai]', meaning: 'thư điện tử' },
  { word: 'detail', ipa: '/ˈdiː.teɪl/', note: 'Trọng âm rơi âm 1 (/ˈdiː/), [ai] đọc nhẹ /meɪl/ /teɪl/', meaning: 'chi tiết' },
  { word: 'retail', ipa: '/ˈriː.teɪl/', note: 'Trọng âm rơi âm 1 (/ˈriː/), KHÔNG vào [ai]', meaning: 'bán lẻ' },
  { word: 'mermaid', ipa: '/ˈmɜː.meɪd/', note: 'Trọng âm rơi âm 1 (/ˈmɜː/), KHÔNG vào [ai]', meaning: 'nàng tiên cá' },
];

export interface AiPracticeWord {
  word: string;
  ipa: string;
  table: 1 | 2 | 3;
  note?: string;
}

export const B26_PRACTICE_WORDS: AiPracticeWord[] = [
  // Bảng 1 (Trang 114)
  { word: 'aid', ipa: '/eɪd/', table: 1 },
  { word: 'aide', ipa: '/eɪd/', table: 1 },
  { word: 'chain', ipa: '/tʃeɪn/', table: 1 },
  { word: 'fail', ipa: '/feɪl/', table: 1 },
  { word: 'aim', ipa: '/eɪm/', table: 1 },
  { word: 'brainy', ipa: '/ˈbreɪ.ni/', table: 1 },
  { word: 'attain', ipa: '/əˈteɪn/', table: 1 },
  { word: 'avail', ipa: '/əˈveɪl/', table: 1 },
  { word: 'bait', ipa: '/beɪt/', table: 1 },
  { word: 'braille', ipa: '/breɪl/', table: 1 },
  { word: 'brain', ipa: '/breɪn/', table: 1 },
  { word: 'bail', ipa: '/beɪl/', table: 1 },
  { word: 'brail', ipa: '/breɪl/', table: 1 },
  { word: 'faint', ipa: '/feɪnt/', table: 1 },
  { word: 'faith', ipa: '/feɪθ/', table: 1 },
  { word: 'drain', ipa: '/dreɪn/', table: 1 },
  { word: 'braise', ipa: '/breɪz/', table: 1 },
  { word: 'caiman', ipa: '/ˈkeɪ.mən/', table: 1 },
  { word: 'cain', ipa: '/keɪn/', table: 1 },
  { word: 'daily', ipa: '/ˈdeɪ.li/', table: 1 },
  // Bảng 2 (Trang 114)
  { word: 'abstain', ipa: '/əbˈsteɪn/', table: 2 },
  { word: 'appraise', ipa: '/əˈpreɪz/', table: 2 },
  { word: 'cocaine', ipa: '/kəˈkeɪn/', table: 2 },
  { word: 'acclaim', ipa: '/əˈkleɪm/', table: 2 },
  { word: 'acquaint', ipa: '/əˈkweɪnt/', table: 2 },
  { word: 'dainty', ipa: '/ˈdeɪn.ti/', table: 2 },
  { word: 'daisy', ipa: '/ˈdeɪ.zi/', table: 2 },
  { word: 'afraid', ipa: '/əˈfreɪd/', table: 2 },
  { word: 'appraisal', ipa: '/əˈpreɪ.zəl/', table: 2 },
  { word: 'campaign', ipa: '/kæmˈpeɪn/', table: 2 },
  { word: 'contain', ipa: '/kənˈteɪn/', table: 2 },
  { word: 'await', ipa: '/əˈweɪt/', table: 2 },
  { word: 'bailiff', ipa: '/ˈbeɪ.lɪf/', table: 2 },
  { word: 'complain', ipa: '/kəmˈpleɪn/', table: 2 },
  { word: 'declaim', ipa: '/dɪˈkleɪm/', table: 2 },
  { word: 'derail', ipa: '/dɪˈreɪl/', table: 2 },
  { word: 'assail', ipa: '/əˈseɪl/', table: 2 },
  { word: 'complaint', ipa: '/kəmˈpleɪnt/', table: 2 },
  { word: 'constrain', ipa: '/kənˈstreɪn/', table: 2 },
  { word: 'constraint', ipa: '/kənˈstreɪnt/', table: 2 },
  // Bảng 3 (Trang 115)
  { word: 'claimant', ipa: '/ˈkleɪ.mənt/', table: 3 },
  { word: 'detain', ipa: '/dɪˈteɪn/', table: 3 },
  { word: 'curtail', ipa: '/kɜːˈteɪl/', table: 3 },
  { word: 'entrain', ipa: '/ɪnˈtreɪn/', table: 3 },
  { word: 'disclaim', ipa: '/dɪsˈkleɪm/', table: 3 },
  { word: 'enchain', ipa: '/ɪnˈtʃeɪn/', table: 3 },
  { word: 'explain', ipa: '/ɪksˈpleɪn/', table: 3 },
  { word: 'domain', ipa: '/dəʊˈmeɪn/', table: 3 },
  { word: 'entail', ipa: '/ɪnˈteɪl/', table: 3 },
  { word: 'failure', ipa: '/ˈfeɪ.ljə/', table: 3 },
  { word: 'disdain', ipa: '/dɪsˈdeɪn/', table: 3 },
  { word: 'bewail', ipa: '/bɪˈweɪl/', table: 3 },
  { word: 'exclaim', ipa: '/ɪksˈkleɪm/', table: 3 },
  { word: 'liaise', ipa: '/lɪˈeɪz/', table: 3 },
  { word: 'maintain', ipa: '/meɪnˈteɪn/', table: 3, note: 'Có 2 [ai] → ưu tiên nhấn vào [ai] SAU!' },
];

export const B26_STRESS_QUIZ = [
  { word: 'container', syllables: ['con', 'tai', 'ner'], correctIdx: 1, ipa: '/kənˈteɪ.nə/', explain: 'Trọng âm rơi vào chính [ai] → âm 2.' },
  { word: 'maintain', syllables: ['main', 'tain'], correctIdx: 1, ipa: '/meɪnˈteɪn/', explain: 'Từ có 2 [ai] → ưu tiên nhấn [ai] từ sau ra trước (âm 2)!' },
  { word: 'available', syllables: ['a', 'vai', 'la', 'ble'], correctIdx: 1, ipa: '/əˈveɪ.lə.bəl/', explain: 'Trọng âm rơi vào chính [ai] → âm 2.' },
  { word: 'detail', syllables: ['de', 'tail'], correctIdx: 0, ipa: '/ˈdiː.teɪl/', explain: 'Từ ngoại lệ Trang 115: nhấn âm 1 (/ˈdiː/)!' },
  { word: 'appraisal', syllables: ['ap', 'prai', 'sal'], correctIdx: 1, ipa: '/əˈpreɪ.zəl/', explain: 'Trọng âm rơi vào chính [ai] → âm 2.' },
  { word: 'mermaid', syllables: ['mer', 'maid'], correctIdx: 0, ipa: '/ˈmɜː.meɪd/', explain: 'Từ ngoại lệ Trang 115: nhấn âm 1 (/ˈmɜː/)!' },
  { word: 'claimant', syllables: ['clai', 'mant'], correctIdx: 0, ipa: '/ˈkleɪ.mənt/', explain: '[ai] nằm ở âm tiết đầu → nhấn âm 1.' },
  { word: 'email', syllables: ['e', 'mail'], correctIdx: 0, ipa: '/ˈiː.meɪl/', explain: 'Từ ngoại lệ Trang 115: nhấn âm 1 (/ˈiː/)!' },
];

// =========================================================================
// CHẶNG 4 · TRANG 116 – 118 · BÀI HỌC 27: facial – financial
// =========================================================================

export const B27_MINDMAP: MindmapBranch105[] = [
  { step: '1. Trọng âm', label: 'Trước [ia]', rule: 'Từ có [ia, io] → trọng âm vào nguyên âm ngay trước [ia]', tone: 'red' },
  { step: '2. Âm [a]', label: '/eɪ/ vs /æ/', rule: '[a] + 1 PA (trừ R) + [ia] → /eɪ/ (facial); 2 PA → /æ/ (financial)', tone: 'amber' },
  { step: '3. Âm [c]', label: '/ʃ/', rule: '[c] + [ia] → [c] đọc là /ʃ/ ([cial] = /ʃəl/)', tone: 'emerald' },
  { step: '4. Âm [f, l]', label: 'Giữ nguyên', rule: 'Phụ âm [f, l] thuộc 12 phụ âm giữ nguyên → /f/, /l/', tone: 'blue' },
];

export const B27_PRACTICE_WORDS: PracticeWord105[] = [
  // Bảng 1 (Trang 118) — 20 từ /eɪ/
  { word: 'acacia', ipa: '/əˈkeɪ.ʃə/', sound: '/eɪ/', cue: 'a + c + ia → /eɪ/', table: 1 },
  { word: 'Albania', ipa: '/ælˈbeɪ.nɪ.ə/', sound: '/eɪ/', cue: 'a2 + n + ia → /eɪ/', table: 1 },
  { word: 'alias', ipa: '/ˈeɪ.lɪ.əs/', sound: '/eɪ/', cue: 'a + l + ia → /eɪ/', table: 1 },
  { word: 'amiable', ipa: '/ˈeɪ.mi.ə.bəl/', sound: '/eɪ/', cue: 'a + m + ia → /eɪ/', table: 1 },
  { word: 'amiably', ipa: '/ˈeɪ.miə.bə.li/', sound: '/eɪ/', cue: 'a + m + ia → /eɪ/', table: 1 },
  { word: 'apian', ipa: '/ˈeɪ.pi.ən/', sound: '/eɪ/', cue: 'a + p + ia → /eɪ/', table: 1 },
  { word: 'apiarist', ipa: '/ˈeɪ.piə.rɪst/', sound: '/eɪ/', cue: 'a + p + ia → /eɪ/', table: 1 },
  { word: 'apiary', ipa: '/ˈeɪ.piə.ri/', sound: '/eɪ/', cue: 'a + p + ia → /eɪ/', table: 1 },
  { word: 'Arabia', ipa: '/əˈreɪ.bɪ.ə/', sound: '/eɪ/', cue: 'a2 + b + ia → /eɪ/', table: 1 },
  { word: 'Arabian', ipa: '/əˈreɪ.bɪ.ən/', sound: '/eɪ/', cue: 'a2 + b + ia → /eɪ/', table: 1 },
  { word: 'arcadia', ipa: '/əˈkeɪ.di.ə/', sound: '/eɪ/', cue: 'a2 + d + ia → /eɪ/', table: 1 },
  { word: 'Asia', ipa: '/ˈeɪ.ʒə/', sound: '/eɪ/', cue: 'a + s + ia → /eɪ/', table: 1 },
  { word: 'Asian', ipa: '/ˈeɪ.ʃən/', sound: '/eɪ/', cue: 'a + s + ia → /eɪ/', table: 1 },
  { word: 'aviary', ipa: '/ˈeɪ.vi.ə.ri/', sound: '/eɪ/', cue: 'a + v + ia → /eɪ/', table: 1 },
  { word: 'bilabial', ipa: '/baɪˈleɪ.bi.əl/', sound: '/eɪ/', cue: 'a + b + ia → /eɪ/', table: 1 },
  { word: 'Canadian', ipa: '/kəˈneɪ.di.ən/', sound: '/eɪ/', cue: 'a2 + d + ia → /eɪ/', table: 1 },
  { word: 'cranial', ipa: '/ˈkreɪ.ni.əl/', sound: '/eɪ/', cue: 'a + n + ia → /eɪ/', table: 1 },
  { word: 'facia', ipa: '/ˈfeɪ.ʃə/', sound: '/eɪ/', cue: 'a + c + ia → /eɪ/', table: 1 },
  { word: 'facial', ipa: '/ˈfeɪ.ʃəl/', sound: '/eɪ/', cue: 'a + c + ia → /eɪ/', table: 1 },
  { word: 'glacial', ipa: '/ˈɡleɪ.ʃəl/', sound: '/eɪ/', cue: 'a + c + ia → /eɪ/', table: 1 },
  // Bảng 2 (Trang 118) — 7 từ /æ/ + 13 từ /eɪ/
  { word: 'dalliance', ipa: '/ˈdæ.lɪ.əns/', sound: '/æ/', cue: 'a + ll (2 PA) + ia → /æ/', table: 2 },
  { word: 'gambia', ipa: '/ˈɡæm.bɪ.ə/', sound: '/æ/', cue: 'a + mb (2 PA) + ia → /æ/', table: 2 },
  { word: 'financial', ipa: '/faɪˈnæn.ʃəl/', sound: '/æ/', cue: 'a + nc (2 PA) + ia → /æ/', table: 2 },
  { word: 'ganglia', ipa: '/ˈɡæŋ.ɡliə/', sound: '/æ/', cue: 'a + ngl (3 PA) + ia → /æ/', table: 2 },
  { word: 'gambian', ipa: '/ˈɡæm.biən/', sound: '/æ/', cue: 'a + mb (2 PA) + ia → /æ/', table: 2 },
  { word: 'Latvia', ipa: '/ˈlæt.vɪə/', sound: '/æ/', cue: 'a + tv (2 PA) + ia → /æ/', table: 2 },
  { word: 'mafia', ipa: '/ˈmæ.fɪə/', sound: '/æ/', cue: 'Ngoại lệ gốc Ý → /æ/', table: 2 },
  { word: 'Tasmania', ipa: '/tæzˈmeɪ.nɪə/', sound: '/eɪ/', cue: 'a2 (nhấn) + n + ia → /eɪ/', table: 2 },
  { word: 'spatial', ipa: '/ˈspeɪ.ʃəl/', sound: '/eɪ/', cue: 'a + t + ia → /eɪ/', table: 2 },
  { word: 'Iranian', ipa: '/ɪˈreɪ.nɪ.ən/', sound: '/eɪ/', cue: 'a + n + ia → /eɪ/', table: 2 },
  { word: 'labial', ipa: '/ˈleɪ.biəl/', sound: '/eɪ/', cue: 'a + b + ia → /eɪ/', table: 2 },
  { word: 'mania', ipa: '/ˈmeɪ.niə/', sound: '/eɪ/', cue: 'a + n + ia → /eɪ/', table: 2 },
  { word: 'palatial', ipa: '/pəˈleɪ.ʃəl/', sound: '/eɪ/', cue: 'a2 + t + ia → /eɪ/', table: 2 },
  { word: 'racial', ipa: '/ˈreɪ.ʃəl/', sound: '/eɪ/', cue: 'a + c + ia → /eɪ/', table: 2 },
  { word: 'racialism', ipa: '/ˈreɪ.ʃə.lɪ.zm/', sound: '/eɪ/', cue: 'a + c + ia → /eɪ/', table: 2 },
  { word: 'racialist', ipa: '/ˈreɪ.ʃə.lɪst/', sound: '/eɪ/', cue: 'a + c + ia → /eɪ/', table: 2 },
  { word: 'radial', ipa: '/ˈreɪ.di.əl/', sound: '/eɪ/', cue: 'a + d + ia → /eɪ/', table: 2 },
  { word: 'radian', ipa: '/ˈreɪ.di.ən/', sound: '/eɪ/', cue: 'a + d + ia → /eɪ/', table: 2 },
  { word: 'radiance', ipa: '/ˈreɪ.di.əns/', sound: '/eɪ/', cue: 'a + d + ia → /eɪ/', table: 2 },
  { word: 'radiant', ipa: '/ˈreɪ.di.ənt/', sound: '/eɪ/', cue: 'a + d + ia → /eɪ/', table: 2 },
];

// =========================================================================
// CHẶNG 5 · TRANG 119 – 122 · BÀI HỌC 28: baker – backer ([er])
// =========================================================================

export const B28_MINDMAP: MindmapBranch105[] = [
  { step: '1. Trọng âm', label: 'Âm tiết (1)', rule: 'Từ 2 âm tiết có [er] ở cuối → trọng âm vào âm đầu tiên', tone: 'red' },
  { step: '2. Âm [a]', label: '/eɪ/ vs /æ/', rule: '[a] + 1 phụ âm (trừ R) + [er] → /eɪ/; 2+ PA → /æ/', tone: 'amber' },
  { step: '3. Âm [er]', label: '/ə/', rule: '[er] không nhấn trọng âm → đọc nhẹ thành /ə/', tone: 'emerald' },
  { step: '4. Âm [b, k, c]', label: 'Giữ nguyên / /k/', rule: '[b, k] giữ nguyên; [c] trong backer ở TH còn lại → /k/', tone: 'blue' },
];

export const B28_UNCHANGING_CONSONANTS = ['b', 'f', 'h', 'k', 'l', 'm', 'p', 'r', 'v', 'z', 'w', 'tr'];

export const B28_EXCEPTIONS: ExceptionWord105[] = [
  { word: 'lager', ipa: '/ˈlæ.ɡə/', note: 'Ngoại lệ: có 1 PA [g] nhưng [a] đọc /æ/ (hoặc /ɑː/ Anh)', meaning: 'bia lager' },
  { word: 'gather', ipa: '/ˈɡæ.ðə/', note: '[th] là cụm 2 chữ cái (cùng nhóm) nhưng [a] đọc /æ/', meaning: 'tụ tập, gom lại' },
  { word: 'lather', ipa: '/ˈlæ.ðə/', note: 'Ngoại lệ đọc /æ/ giống gather', meaning: 'bọt xà phòng' },
  { word: 'father', ipa: '/ˈfɑː.ðə/', note: 'Ngoại lệ cực quen thuộc: [a] đọc /ɑː/ dài', meaning: 'cha, bố' },
];

export const B28_PRACTICE_WORDS: PracticeWord105[] = [
  // Bảng 1 (Trang 121) — 20 từ /eɪ/
  { word: 'baler', ipa: '/ˈbeɪ.lə/', sound: '/eɪ/', cue: 'a + l + er → /eɪ/', table: 1 },
  { word: 'caber', ipa: '/ˈkeɪ.bə/', sound: '/eɪ/', cue: 'a + b + er → /eɪ/', table: 1 },
  { word: 'cager', ipa: '/ˈkeɪ.dʒə/', sound: '/eɪ/', cue: 'a + g + er → /eɪ/', table: 1 },
  { word: 'caper', ipa: '/ˈkeɪ.pə/', sound: '/eɪ/', cue: 'a + p + er → /eɪ/', table: 1 },
  { word: 'cater', ipa: '/ˈkeɪ.tə/', sound: '/eɪ/', cue: 'a + t + er → /eɪ/', table: 1 },
  { word: 'facer', ipa: '/ˈfeɪ.sə/', sound: '/eɪ/', cue: 'a + c + er → /eɪ/', table: 1 },
  { word: 'haler', ipa: '/ˈheɪ.lə/', sound: '/eɪ/', cue: 'a + l + er → /eɪ/', table: 1 },
  { word: 'haver', ipa: '/ˈheɪ.və/', sound: '/eɪ/', cue: 'a + v + er → /eɪ/', table: 1 },
  { word: 'laser', ipa: '/ˈleɪ.zə/', sound: '/eɪ/', cue: 'a + s + er → /eɪ/', table: 1 },
  { word: 'laver', ipa: '/ˈleɪ.və/', sound: '/eɪ/', cue: 'a + v + er → /eɪ/', table: 1 },
  { word: 'maser', ipa: '/ˈmeɪ.zə/', sound: '/eɪ/', cue: 'a + s + er → /eɪ/', table: 1 },
  { word: 'mater', ipa: '/ˈmeɪ.tə/', sound: '/eɪ/', cue: 'a + t + er → /eɪ/', table: 1 },
  { word: 'naker', ipa: '/ˈneɪ.kə/', sound: '/eɪ/', cue: 'a + k + er → /eɪ/', table: 1 },
  { word: 'pager', ipa: '/ˈpeɪ.dʒə/', sound: '/eɪ/', cue: 'a + g + er → /eɪ/', table: 1 },
  { word: 'paper', ipa: '/ˈpeɪ.pə/', sound: '/eɪ/', cue: 'a + p + er → /eɪ/', table: 1 },
  { word: 'hater', ipa: '/ˈheɪ.tə/', sound: '/eɪ/', cue: 'a + t + er → /eɪ/', table: 1 },
  { word: 'raver', ipa: '/ˈreɪ.və/', sound: '/eɪ/', cue: 'a + v + er → /eɪ/', table: 1 },
  { word: 'saber', ipa: '/ˈseɪ.bə/', sound: '/eɪ/', cue: 'a + b + er → /eɪ/', table: 1 },
  { word: 'taper', ipa: '/ˈteɪ.pə/', sound: '/eɪ/', cue: 'a + p + er → /eɪ/', table: 1 },
  { word: 'wader', ipa: '/ˈweɪ.də/', sound: '/eɪ/', cue: 'a + d + er → /eɪ/', table: 1 },
  // Bảng 2 (Trang 121) — 16 từ /eɪ/ + 4 từ /æ/
  { word: 'wafer', ipa: '/ˈweɪ.fə/', sound: '/eɪ/', cue: 'a + f + er → /eɪ/', table: 2 },
  { word: 'wager', ipa: '/ˈweɪ.dʒə/', sound: '/eɪ/', cue: 'a + g + er → /eɪ/', table: 2 },
  { word: 'waler', ipa: '/ˈweɪ.lə/', sound: '/eɪ/', cue: 'a + l + er → /eɪ/', table: 2 },
  { word: 'waver', ipa: '/ˈweɪ.və/', sound: '/eɪ/', cue: 'a + v + er → /eɪ/', table: 2 },
  { word: 'blazer', ipa: '/ˈbleɪ.zə/', sound: '/eɪ/', cue: 'a + z + er → /eɪ/', table: 2 },
  { word: 'chafer', ipa: '/ˈtʃeɪ.fə/', sound: '/eɪ/', cue: 'a + f + er → /eɪ/', table: 2 },
  { word: 'crater', ipa: '/ˈkreɪ.tə/', sound: '/eɪ/', cue: 'a + t + er → /eɪ/', table: 2 },
  { word: 'draper', ipa: '/ˈdreɪ.pə/', sound: '/eɪ/', cue: 'a + p + er → /eɪ/', table: 2 },
  { word: 'planer', ipa: '/ˈpleɪ.nə/', sound: '/eɪ/', cue: 'a + n + er → /eɪ/', table: 2 },
  { word: 'quaver', ipa: '/ˈkweɪ.və/', sound: '/eɪ/', cue: 'a + v + er → /eɪ/', table: 2 },
  { word: 'shaker', ipa: '/ˈʃeɪ.kə/', sound: '/eɪ/', cue: 'a + k + er → /eɪ/', table: 2 },
  { word: 'shaver', ipa: '/ˈʃeɪ.və/', sound: '/eɪ/', cue: 'a + v + er → /eɪ/', table: 2 },
  { word: 'slaver', ipa: '/ˈsleɪ.və/', sound: '/eɪ/', cue: 'a + v + er → /eɪ/', table: 2 },
  { word: 'stager', ipa: '/ˈsteɪ.dʒə/', sound: '/eɪ/', cue: 'a + g + er → /eɪ/', table: 2 },
  { word: 'safer', ipa: '/ˈseɪ.fə/', sound: '/eɪ/', cue: 'a + f + er → /eɪ/', table: 2 },
  { word: 'bather', ipa: '/ˈbeɪ.ðə/', sound: '/eɪ/', cue: 'a + th (1 âm /ð/) + er → /eɪ/', table: 2 },
  { word: 'badger', ipa: '/ˈbæ.dʒə/', sound: '/æ/', cue: 'a + dg (2 PA) + er → /æ/', table: 2 },
  { word: 'banger', ipa: '/ˈbæ.ŋə/', sound: '/æ/', cue: 'a + ng (2 PA) + er → /æ/', table: 2 },
  { word: 'banker', ipa: '/ˈbæŋ.kə/', sound: '/æ/', cue: 'a + nk (2 PA) + er → /æ/', table: 2 },
  { word: 'banner', ipa: '/ˈbæ.nə/', sound: '/æ/', cue: 'a + nn (2 PA) + er → /æ/', table: 2 },
  // Bảng 3 (Trang 122) — 28 từ /æ/
  { word: 'banter', ipa: '/ˈbæn.tə/', sound: '/æ/', cue: 'a + nt (2 PA) → /æ/', table: 3 },
  { word: 'batter', ipa: '/ˈbæ.tə/', sound: '/æ/', cue: 'a + tt (2 PA) → /æ/', table: 3 },
  { word: 'camber', ipa: '/ˈkæm.bə/', sound: '/æ/', cue: 'a + mb (2 PA) → /æ/', table: 3 },
  { word: 'camper', ipa: '/ˈkæm.pə/', sound: '/æ/', cue: 'a + mp (2 PA) → /æ/', table: 3 },
  { word: 'cancer', ipa: '/ˈkæn.sə/', sound: '/æ/', cue: 'a + nc (2 PA) → /æ/', table: 3 },
  { word: 'canker', ipa: '/ˈkæŋ.kə/', sound: '/æ/', cue: 'a + nk (2 PA) → /æ/', table: 3 },
  { word: 'canter', ipa: '/ˈkæn.tə/', sound: '/æ/', cue: 'a + nt (2 PA) → /æ/', table: 3 },
  { word: 'caster', ipa: '/ˈkæ.stə/', sound: '/æ/', cue: 'a + st (2 PA) → /æ/', table: 3 },
  { word: 'dagger', ipa: '/ˈdæ.ɡə/', sound: '/æ/', cue: 'a + gg (2 PA) → /æ/', table: 3 },
  { word: 'damper', ipa: '/ˈdæm.pə/', sound: '/æ/', cue: 'a + mp (2 PA) → /æ/', table: 3 },
  { word: 'dapper', ipa: '/ˈdæ.pə/', sound: '/æ/', cue: 'a + pp (2 PA) → /æ/', table: 3 },
  { word: 'gaffer', ipa: '/ˈɡæ.fə/', sound: '/æ/', cue: 'a + ff (2 PA) → /æ/', table: 3 },
  { word: 'gammer', ipa: '/ˈɡæ.mə/', sound: '/æ/', cue: 'a + mm (2 PA) → /æ/', table: 3 },
  { word: 'gasper', ipa: '/ˈɡæ.spə/', sound: '/æ/', cue: 'a + sp (2 PA) → /æ/', table: 3 },
  { word: 'hacker', ipa: '/ˈhæ.kə/', sound: '/æ/', cue: 'a + ck (2 PA) → /æ/', table: 3 },
  { word: 'hammer', ipa: '/ˈhæ.mə/', sound: '/æ/', cue: 'a + mm (2 PA) → /æ/', table: 3 },
  { word: 'hamper', ipa: '/ˈhæm.pə/', sound: '/æ/', cue: 'a + mp (2 PA) → /æ/', table: 3 },
  { word: 'hanger', ipa: '/ˈhæ.ŋə/', sound: '/æ/', cue: 'a + ng (2 PA) → /æ/', table: 3 },
  { word: 'hanker', ipa: '/ˈhæŋ.kə/', sound: '/æ/', cue: 'a + nk (2 PA) → /æ/', table: 3 },
  { word: 'hatter', ipa: '/ˈhæ.tə/', sound: '/æ/', cue: 'a + tt (2 PA) → /æ/', table: 3 },
  { word: 'ladder', ipa: '/ˈlæ.də/', sound: '/æ/', cue: 'a + dd (2 PA) → /æ/', table: 3 },
  { word: 'lancer', ipa: '/ˈlæn.sə/', sound: '/æ/', cue: 'a + nc (2 PA) → /æ/', table: 3 },
  { word: 'latter', ipa: '/ˈlæ.tə/', sound: '/æ/', cue: 'a + tt (2 PA) → /æ/', table: 3 },
  { word: 'manner', ipa: '/ˈmæ.nə/', sound: '/æ/', cue: 'a + nn (2 PA) → /æ/', table: 3 },
  { word: 'master', ipa: '/ˈmæ.stə/', sound: '/æ/', cue: 'a + st (2 PA) → /æ/', table: 3 },
  { word: 'matter', ipa: '/ˈmæ.tə/', sound: '/æ/', cue: 'a + tt (2 PA) → /æ/', table: 3 },
  { word: 'cracker', ipa: '/ˈkræ.kə/', sound: '/æ/', cue: 'a + ck (2 PA) → /æ/', table: 3 },
  { word: 'flapper', ipa: '/ˈflæ.pə/', sound: '/æ/', cue: 'a + pp (2 PA) → /æ/', table: 3 },
];

// =========================================================================
// CHẶNG 6 · TRANG 123 – 125 · BÀI HỌC 29: arrange – endanger ([ange])
// =========================================================================

export const B29_MINDMAP: MindmapBranch105[] = [
  { step: '1. Trọng âm', label: 'Ở [ange]', rule: 'Từ có chứa [ange] → trọng âm rơi vào chính [a] trong [ange]', tone: 'red' },
  { step: '2. Âm [a]', label: '/eɪ/', rule: 'Cụm [ange] luôn đọc thành /eɪndʒ/ ([a] → /eɪ/)', tone: 'amber' },
  { step: '3. Âm [g]', label: '/dʒ/', rule: '[g] đứng trước [e] → đọc là /dʒ/', tone: 'emerald' },
  { step: '4. Âm [en]', label: '/ɪn/', rule: '[en] không nhấn trọng âm → đọc là /ɪn/ (endanger: /ɪnˈdeɪn.dʒə/)', tone: 'blue' },
];

export const B29_TABLE1_ANGE: { word: string; ipa: string; cue: string }[] = [
  { word: 'mange', ipa: '/meɪndʒ/', cue: 'ange → /eɪndʒ/' },
  { word: 'strange', ipa: '/streɪndʒ/', cue: 'ange → /eɪndʒ/' },
  { word: 'range', ipa: '/reɪndʒ/', cue: 'ange → /eɪndʒ/' },
  { word: 'grange', ipa: '/ɡreɪndʒ/', cue: 'g1=/ɡ/, g2+e=/dʒ/' },
  { word: 'change', ipa: '/tʃeɪndʒ/', cue: 'ch=/tʃ/, ange=/eɪndʒ/' },
  { word: 'angel', ipa: '/ˈeɪn.dʒəl/', cue: 'ang+e → /eɪn.dʒəl/' },
  { word: 'ranger', ipa: '/ˈreɪn.dʒə/', cue: 'ange+r → /ˈreɪn.dʒə/' },
  { word: 'arrange', ipa: '/əˈreɪndʒ/', cue: 'a đầu nhẹ /ə/, nhấn [ran]' },
  { word: 'danger', ipa: '/ˈdeɪn.dʒə/', cue: 'ange+r → /ˈdeɪn.dʒə/' },
  { word: 'stranger', ipa: '/ˈstreɪn.dʒə/', cue: 'ange+r → /ˈstreɪn.dʒə/' },
  { word: 'derange', ipa: '/dɪˈreɪndʒ/', cue: 'de nhẹ /dɪ/, nhấn [ran]' },
  { word: 'exchange', ipa: '/ɪksˈtʃeɪndʒ/', cue: 'ex nhẹ /ɪks/, nhấn [chan]' },
  { word: 'changeable', ipa: '/ˈtʃeɪn.dʒə.bəl/', cue: 'nhấn [chan], [able]=/ə.bəl/' },
  { word: 'changeless', ipa: '/ˈtʃeɪndʒ.lɪs/', cue: 'nhấn [chan], [less]=/lɪs/' },
  { word: 'arranger', ipa: '/əˈreɪn.dʒə/', cue: 'a nhẹ /ə/, nhấn [ran]' },
  { word: 'dangerous', ipa: '/ˈdeɪn.dʒə.rəs/', cue: 'nhấn [dan], [ous]=/əs/' },
];

export const B29_TABLE2_AI_ING: { word: string; ipa: string; cue: string }[] = [
  { word: 'raiding', ipa: '/ˈreɪ.dɪŋ/', cue: '[ai] + d → /eɪ/' },
  { word: 'tailing', ipa: '/ˈteɪ.lɪŋ/', cue: '[ai] + l → /eɪ/' },
  { word: 'training', ipa: '/ˈtreɪ.nɪŋ/', cue: '[ai] + n → /eɪ/' },
  { word: 'praising', ipa: '/ˈpreɪ.zɪŋ/', cue: '[ai] + s → /eɪ/' },
  { word: 'waiting', ipa: '/ˈweɪ.tɪŋ/', cue: '[ai] + t → /eɪ/' },
  { word: 'sailing', ipa: '/ˈseɪ.lɪŋ/', cue: '[ai] + l → /eɪ/' },
  { word: 'gaining', ipa: '/ˈɡeɪ.nɪŋ/', cue: '[ai] + n → /eɪ/' },
  { word: 'spraining', ipa: '/ˈspreɪ.nɪŋ/', cue: '[ai] + n → /eɪ/' },
  { word: 'prevailing', ipa: '/prɪˈveɪ.lɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'refraining', ipa: '/rɪˈfreɪ.nɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'remaining', ipa: '/rɪˈmeɪ.nɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'sustaining', ipa: '/səsˈteɪ.nɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'tailoring', ipa: '/ˈteɪ.lə.rɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'campaigning', ipa: '/kæmˈpeɪ.nɪŋ/', cue: 'nhấn [ai], [g] câm' },
  { word: 'retaining', ipa: '/rɪˈteɪ.nɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'reclaiming', ipa: '/rɪˈkleɪ.mɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'acquainting', ipa: '/əˈkweɪn.tɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'restraining', ipa: '/rɪˈstreɪ.nɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'abstaining', ipa: '/əbˈsteɪ.nɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'straightening', ipa: '/ˈstreɪ.tə.nɪŋ/', cue: '[ai] + gh câm → /eɪ/' },
];
