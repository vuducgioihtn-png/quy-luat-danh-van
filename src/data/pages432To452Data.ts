export interface PracticeWord432 {
  word: string;
  ipa: string;
  sound: string;
  table: 1 | 2 | 3;
  rule: string;
  highlightNote?: string;
}

export interface MindmapNode432 {
  id: string;
  step: string;
  title: string;
  rule: string;
  detail: string;
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface BranchItem432 {
  id: string;
  label: string;
  sound: string;
  condition: string;
  examples: { word: string; ipa: string; note: string }[];
  tone: 'blue' | 'emerald' | 'amber' | 'rose';
}

export interface ExceptionWord432 {
  word: string;
  ipa: string;
  note: string;
}

export interface RapidQuiz432 {
  id: string;
  word: string;
  ipa: string;
  question: string;
  options: string[];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 (Trang 432): Thực hành Bài 129 — Tiền tố [en] (40 từ)
// =========================================================================
export const B129_PRACTICE_WORDS: PracticeWord432[] = [
  // Bảng từ 1 (20 từ)
  { word: 'enquire', ipa: '/ɪnˈkwaɪə/', sound: '/aɪə/', table: 1, rule: '2 âm tiết [en] → nhấn âm 2; [ir]+e → /aɪə/' },
  { word: 'entire', ipa: '/ɪnˈtaɪə/', sound: '/aɪə/', table: 1, rule: '2 âm tiết [en] → nhấn âm 2; [ir]+e → /aɪə/' },
  { word: 'enrobe', ipa: '/ɪnˈrəʊb/', sound: '/əʊ/', table: 1, rule: '[o]+1 PA+e → /əʊ/' },
  { word: 'encode', ipa: '/ɪnˈkəʊd/', sound: '/əʊ/', table: 1, rule: '[o]+1 PA+e → /əʊ/' },
  { word: 'enroll', ipa: '/ɪnˈrəʊl/', sound: '/əʊ/', table: 1, rule: '[oll] → /əʊl/' },
  { word: 'enclose', ipa: '/ɪnˈkləʊz/', sound: '/əʊ/', table: 1, rule: '[o]+1 PA+e → /əʊ/' },
  { word: 'ensconce', ipa: '/ɪnˈskɒns/', sound: '/ɒ/', table: 1, rule: '[o]+2 PA (nc) → /ɒ/' },
  { word: 'enrol', ipa: '/ɪnˈrəʊl/', sound: '/əʊ/', table: 1, rule: '[ol] cuối → /əʊl/' },
  { word: 'enact', ipa: '/ɪˈnækt/', sound: '/æ/', table: 1, rule: '[a]+2 PA (ct) → /æ/' },
  { word: 'enslave', ipa: '/ɪnˈsleɪv/', sound: '/eɪ/', table: 1, rule: '[a]+1 PA+e → /eɪ/' },
  { word: 'engrave', ipa: '/ɪnˈɡreɪv/', sound: '/eɪ/', table: 1, rule: '[a]+1 PA+e → /eɪ/' },
  { word: 'enthrone', ipa: '/ɪnˈθrəʊn/', sound: '/əʊ/', table: 1, rule: '[o]+1 PA+e → /əʊ/' },
  { word: 'encage', ipa: '/ɪnˈkeɪdʒ/', sound: '/eɪ/', table: 1, rule: '[a]+1 PA+e → /eɪ/; [ge] → /dʒ/' },
  { word: 'encamp', ipa: '/ɪnˈkæmp/', sound: '/æ/', table: 1, rule: '[a]+2 PA (mp) → /æ/' },
  { word: 'encase', ipa: '/ɪnˈkeɪs/', sound: '/eɪ/', table: 1, rule: '[a]+1 PA+e → /eɪ/' },
  { word: 'enclasp', ipa: '/ɪnˈklæsp/', sound: '/æ/', table: 1, rule: '[a]+2 PA (sp) → /æ/' },
  { word: 'enchant', ipa: '/ɪnˈtʃɑːnt/', sound: '/ɑː/', table: 1, rule: 'Anh-Anh: [a]+nt → /ɑː/ (US: /æ/)', highlightNote: 'Anh-Anh đọc /ɑː/, Anh-Mỹ đọc /æ/' },
  { word: 'enable', ipa: '/ɪˈneɪ.bl/', sound: '/eɪ/', table: 1, rule: '[a]+ble → /eɪ/' },
  { word: 'enrage', ipa: '/ɪnˈreɪdʒ/', sound: '/eɪ/', table: 1, rule: '[a]+1 PA+e → /eɪ/; [ge] → /dʒ/' },
  { word: 'engage', ipa: '/ɪnˈɡeɪdʒ/', sound: '/eɪ/', table: 1, rule: '[a]+1 PA+e → /eɪ/; [ge] → /dʒ/' },

  // Bảng từ 2 (20 từ)
  { word: 'encircle', ipa: '/ɪnˈsɜː.kl/', sound: '/ɜː/', table: 2, rule: '3 âm tiết [en] → nhấn âm 2; [ir]+PA → /ɜː/' },
  { word: 'encircling', ipa: '/ɪnˈsɜː.klɪŋ/', sound: '/ɜː/', table: 2, rule: '[ir]+PA → /ɜː/; [ci] → /s/' },
  { word: 'environ', ipa: '/ɪnˈvaɪə.rən/', sound: '/aɪə/', table: 2, rule: '[ir]+nguyên âm [o] → /aɪə/' },
  { word: 'enquirer', ipa: '/ɪnˈkwaɪə.rə/', sound: '/aɪə/', table: 2, rule: '[en]+NA+[er] nhấn âm 2; [ir]+e → /aɪə/' },
  { word: 'enquiring', ipa: '/ɪnˈkwaɪə.rɪŋ/', sound: '/aɪə/', table: 2, rule: '[en]+NA+[ing] nhấn âm 2; [ir]+i → /aɪə/' },
  { word: 'enquiry', ipa: '/ɪnˈkwaɪə.ri/', sound: '/aɪə/', table: 2, rule: '[ir]+y → /aɪə/' },
  { word: 'encoding', ipa: '/ɪnˈkəʊ.dɪŋ/', sound: '/əʊ/', table: 2, rule: '[en]+NA+[ing] nhấn âm 2; [o]+1 PA+i → /əʊ/' },
  { word: 'enfolding', ipa: '/ɪnˈfəʊl.dɪŋ/', sound: '/əʊ/', table: 2, rule: '[old] → /əʊld/' },
  { word: 'enrolling', ipa: '/ɪnˈrəʊ.lɪŋ/', sound: '/əʊ/', table: 2, rule: '[oll] → /əʊl/' },
  { word: 'enclosing', ipa: '/ɪnˈkləʊ.zɪŋ/', sound: '/əʊ/', table: 2, rule: '[o]+1 PA+i → /əʊ/' },
  { word: 'enclosure', ipa: '/ɪnˈkləʊ.ʒə/', sound: '/əʊ/', table: 2, rule: '[o]+1 PA+u → /əʊ/; [su] → /ʒə/' },
  { word: 'enchanter', ipa: '/ɪnˈtʃæn.tə/', sound: '/æ/', table: 2, rule: '[en]+NA+[er] nhấn âm 2; [a]+2 PA → /æ/' },
  { word: 'entangle', ipa: '/ɪnˈtæŋ.ɡl/', sound: '/æ/', table: 2, rule: '[a]+2 PA (ng) → /æ/' },
  { word: 'enthalpy', ipa: '/enˈθæl.pi/', sound: '/æ/', table: 2, rule: '[a]+2 PA (lp) → /æ/', highlightNote: 'Tiền tố [en] giữ /en/ trong thuật ngữ khoa học' },
  { word: 'entrapping', ipa: '/ɪnˈtræ.pɪŋ/', sound: '/æ/', table: 2, rule: '[a]+2 PA (pp) → /æ/' },
  { word: 'enslaving', ipa: '/ɪnˈsleɪ.vɪŋ/', sound: '/eɪ/', table: 2, rule: '[a]+1 PA+i → /eɪ/' },
  { word: 'endanger', ipa: '/ɪnˈdeɪn.dʒə/', sound: '/eɪ/', table: 2, rule: '[ange] → /eɪndʒ/' },
  { word: 'encasing', ipa: '/ɪnˈkeɪ.sɪŋ/', sound: '/eɪ/', table: 2, rule: '[a]+1 PA+i → /eɪ/' },
  { word: 'enacting', ipa: '/ɪˈnæk.tɪŋ/', sound: '/æ/', table: 2, rule: '[a]+2 PA (ct) → /æ/' },
  { word: 'engaging', ipa: '/ɪnˈɡeɪ.dʒɪŋ/', sound: '/eɪ/', table: 2, rule: '[a]+1 PA+i → /eɪ/; [gi] → /dʒ/' },
];

// =========================================================================
// CHẶNG 2 (Trang 433–435): Bài 130 — thirty – encircle
// =========================================================================
export const B130_IR_BRANCHES: BranchItem432[] = [
  {
    id: 'ir-pa',
    label: 'Trường hợp (1): [ir] + phụ âm (trừ R)',
    sound: '/ɜː/',
    condition: 'Sau [ir] là 1 phụ âm khác R (t, d, th, st, c, k, m, p, ch...)',
    tone: 'blue',
    examples: [
      { word: 'thirty', ipa: '/ˈθɜː.ti/', note: '[ir] + t → /ɜː/' },
      { word: 'encircle', ipa: '/ɪnˈsɜː.kəl/', note: '[ir] + c → /ɜː/' },
      { word: 'birthday', ipa: '/ˈbɜːθ.deɪ/', note: '[ir] + th → /ɜː/' },
    ],
  },
  {
    id: 'ir-end',
    label: 'Trường hợp (2): [ir] ở cuối từ',
    sound: '/ɜː/',
    condition: '[ir] đứng tận cùng của từ và nhận trọng âm',
    tone: 'emerald',
    examples: [
      { word: 'bestir', ipa: '/bɪˈstɜː/', note: '[ir] cuối từ → /ɜː/' },
      { word: 'astir', ipa: '/əˈstɜː/', note: '[ir] cuối từ → /ɜː/' },
      { word: 'stir', ipa: '/stɜː/', note: '[ir] cuối từ → /ɜː/' },
    ],
  },
  {
    id: 'ir-vowel',
    label: 'Trường hợp (3): [ir] + nguyên âm',
    sound: '/aɪə/',
    condition: 'Sau [ir] là nguyên âm [e, i, o, a, y] (kể cả [e] câm)',
    tone: 'amber',
    examples: [
      { word: 'enquire', ipa: '/ɪnˈkwaɪə/', note: '[ir] + e → /aɪə/' },
      { word: 'environ', ipa: '/ɪnˈvaɪə.rən/', note: '[ir] + o → /aɪə/' },
      { word: 'require', ipa: '/rɪˈkwaɪə/', note: '[ir] + e → /aɪə/' },
    ],
  },
];

export const B130_CONSONANT_C_BRANCHES: BranchItem432[] = [
  {
    id: 'c-sh',
    label: '1. Âm /ʃ/',
    sound: '/ʃ/',
    condition: '[c] đứng trước cụm [ia, ie, io]',
    tone: 'rose',
    examples: [
      { word: 'special', ipa: '/ˈspe.ʃəl/', note: '[c] + ia → /ʃ/' },
      { word: 'ancient', ipa: '/ˈeɪn.ʃənt/', note: '[c] + ie → /ʃ/' },
      { word: 'precious', ipa: '/ˈpre.ʃəs/', note: '[c] + io → /ʃ/' },
    ],
  },
  {
    id: 'c-s',
    label: '2. Âm /s/',
    sound: '/s/',
    condition: '[c] đứng trước [e, i, y]',
    tone: 'amber',
    examples: [
      { word: 'encircle', ipa: '/ɪnˈsɜː.kəl/', note: '[cir] có [c]+[i] → /s/' },
      { word: 'circuit', ipa: '/ˈsɜː.kət/', note: '[cir] có [c]+[i] → /s/' },
      { word: 'emergence', ipa: '/ɪˈmɜː.dʒəns/', note: '[ce] có [c]+[e] → /s/' },
    ],
  },
  {
    id: 'c-k',
    label: '3. Âm /k/',
    sound: '/k/',
    condition: 'Tất cả các trường hợp còn lại (trước a, o, u, phụ âm hoặc cuối từ)',
    tone: 'emerald',
    examples: [
      { word: 'encircle', ipa: '/ɪnˈsɜː.kəl/', note: '[cle] có [c]+[l] → /kəl/' },
      { word: 'circuit', ipa: '/ˈsɜː.kət/', note: '[cuit] có [c]+[u] → /k/' },
      { word: 'circlet', ipa: '/ˈsɜː.klɪt/', note: '[clet] có [c]+[l] → /k/' },
    ],
  },
  {
    id: 'c-ch',
    label: '4. Âm /tʃ/',
    sound: '/tʃ/',
    condition: 'Một số từ vay mượn gốc Ý (c + e / i)',
    tone: 'blue',
    examples: [
      { word: 'cello', ipa: '/ˈtʃe.ləʊ/', note: 'Từ gốc Ý → /tʃ/' },
      { word: 'concerto', ipa: '/kənˈtʃɜː.təʊ/', note: 'Từ gốc Ý → /tʃ/' },
      { word: 'cappuccino', ipa: '/ˌkæ.pʊˈtʃiː.nəʊ/', note: 'Từ gốc Ý → /tʃ/' },
    ],
  },
];

export const B130_MINDMAP: MindmapNode432[] = [
  {
    id: 'b130-1',
    step: '1',
    title: 'Trọng âm',
    rule: '[en] – Trọng âm ở âm (2)',
    detail: 'Từ 3 âm tiết mở đầu bằng [en] → nhấn ngay âm tiết thứ 2 [cir]; [en] không nhấn đọc thành /ɪn/.',
    tone: 'rose',
  },
  {
    id: 'b130-2',
    step: '2',
    title: 'Âm [ir]',
    rule: '[ir] + phụ âm (trừ R) → /ɜː/',
    detail: 'Sau [ir] là phụ âm [c] nên [ir] đọc là /ɜː/ → [cir] = /ˈsɜː/.',
    tone: 'amber',
  },
  {
    id: 'b130-3',
    step: '3',
    title: 'Âm [cle]',
    rule: '[cle] đọc là /kəl/ (hoặc /kl/)',
    detail: 'Chữ [c] thứ hai đứng trước phụ âm [l] (trường hợp còn lại) nên đọc /k/, ghép [le] thành /kəl/.',
    tone: 'emerald',
  },
  {
    id: 'b130-4',
    step: '4',
    title: 'Âm [ci]',
    rule: '[c] + [i], [c] đọc là /s/',
    detail: 'Chữ [c] đầu tiên đứng ngay trước [i] nên đọc mềm thành /s/ → ghép trọn vẹn /ɪnˈsɜː.kəl/.',
    tone: 'indigo',
  },
];

export const B130_PRACTICE_WORDS: PracticeWord432[] = [
  // Bảng từ 1 (20 từ)
  { word: 'birch', ipa: '/bɜːtʃ/', sound: '1 âm tiết', table: 1, rule: '[ir]+ch → /ɜː/' },
  { word: 'bird', ipa: '/bɜːd/', sound: '1 âm tiết', table: 1, rule: '[ir]+d → /ɜː/' },
  { word: 'birth', ipa: '/bɜːθ/', sound: '1 âm tiết', table: 1, rule: '[ir]+th → /ɜː/' },
  { word: 'chirp', ipa: '/tʃɜːp/', sound: '1 âm tiết', table: 1, rule: '[ir]+p → /ɜː/' },
  { word: 'first', ipa: '/fɜːst/', sound: '1 âm tiết', table: 1, rule: '[ir]+st → /ɜː/' },
  { word: 'flirt', ipa: '/flɜːt/', sound: '1 âm tiết', table: 1, rule: '[ir]+t → /ɜː/' },
  { word: 'dirge', ipa: '/dɜːdʒ/', sound: '1 âm tiết', table: 1, rule: '[ir]+ge → /ɜː/; [ge] → /dʒ/' },
  { word: 'dirt', ipa: '/dɜːt/', sound: '1 âm tiết', table: 1, rule: '[ir]+t → /ɜː/' },
  { word: 'firm', ipa: '/fɜːm/', sound: '1 âm tiết', table: 1, rule: '[ir]+m → /ɜː/' },
  { word: 'bestir', ipa: '/bɪˈstɜː/', sound: 'Âm 2', table: 1, rule: '[be] đầu nhấn âm 2; [ir] cuối → /ɜː/', highlightNote: 'TH(2): [ir] ở cuối từ → /ɜː/' },
  { word: 'shirk', ipa: '/ʃɜːk/', sound: '1 âm tiết', table: 1, rule: '[ir]+k → /ɜː/' },
  { word: 'thirsty', ipa: '/ˈθɜːs.ti/', sound: 'Âm 1', table: 1, rule: '2 âm tiết đuôi [y] → nhấn âm 1' },
  { word: 'squirt', ipa: '/skwɜːt/', sound: '1 âm tiết', table: 1, rule: '[qu] → /kw/; [ir]+t → /ɜː/' },
  { word: 'mirth', ipa: '/mɜːθ/', sound: '1 âm tiết', table: 1, rule: '[ir]+th → /ɜː/' },
  { word: 'skirt', ipa: '/skɜːt/', sound: '1 âm tiết', table: 1, rule: '[ir]+t → /ɜː/' },
  { word: 'circle', ipa: '/ˈsɜː.kl/', sound: 'Âm 1', table: 1, rule: '2 âm tiết đuôi [le] → nhấn âm 1; [ci]→/s/, [cle]→/kl/' },
  { word: 'shirt', ipa: '/ʃɜːt/', sound: '1 âm tiết', table: 1, rule: '[ir]+t → /ɜː/' },
  { word: 'skirl', ipa: '/skɜːl/', sound: '1 âm tiết', table: 1, rule: '[ir]+l → /ɜː/' },
  { word: 'quirk', ipa: '/kwɜːk/', sound: '1 âm tiết', table: 1, rule: '[qu] → /kw/; [ir]+k → /ɜː/' },
  { word: 'quirky', ipa: '/ˈkwɜː.ki/', sound: 'Âm 1', table: 1, rule: '2 âm tiết đuôi [y] → nhấn âm 1' },

  // Bảng từ 2 (20 từ)
  { word: 'affirm', ipa: '/əˈfɜːm/', sound: 'Âm 2', table: 2, rule: 'Tiền tố [a] nhấn âm 2; [ir]+m → /ɜː/' },
  { word: 'affirming', ipa: '/əˈfɜː.mɪŋ/', sound: 'Âm 2', table: 2, rule: 'Giữ trọng âm gốc [firm] → /ɜː/' },
  { word: 'astir', ipa: '/əˈstɜː/', sound: 'Âm 2', table: 2, rule: 'Tiền tố [a] nhấn âm 2; [ir] cuối → /ɜː/', highlightNote: 'TH(2): [ir] ở cuối từ → /ɜː/' },
  { word: 'dirty', ipa: '/ˈdɜː.ti/', sound: 'Âm 1', table: 2, rule: '2 âm tiết đuôi [y] → nhấn âm 1' },
  { word: 'besmirch', ipa: '/bɪˈsmɜːtʃ/', sound: 'Âm 2', table: 2, rule: 'Tiền tố [be] nhấn âm 2; [ir]+ch → /ɜː/' },
  { word: 'circuitry', ipa: '/ˈsɜː.kə.tri/', sound: 'Âm 1', table: 2, rule: '3 âm tiết đuôi [y] nhấn âm 1; [c]+[i]→/s/, [c]+[u]→/k/' },
  { word: 'chirping', ipa: '/ˈtʃɜː.pɪŋ/', sound: 'Âm 1', table: 2, rule: '2 âm tiết đuôi [ing] → nhấn âm 1' },
  { word: 'chirpy', ipa: '/ˈtʃɜː.pi/', sound: 'Âm 1', table: 2, rule: '2 âm tiết đuôi [y] → nhấn âm 1' },
  { word: 'circuit', ipa: '/ˈsɜː.kət/', sound: 'Âm 1', table: 2, rule: '[ci]→/s/; [cuit] không nhấn → /kət/' },
  { word: 'encircling', ipa: '/ɪnˈsɜː.klɪŋ/', sound: 'Âm 2', table: 2, rule: 'Tiền tố [en] nhấn âm 2; [ir]+PA → /ɜː/' },
  { word: 'circlet', ipa: '/ˈsɜː.klɪt/', sound: 'Âm 1', table: 2, rule: '2 âm tiết đuôi [et] → nhấn âm 1' },
  { word: 'circling', ipa: '/ˈsɜː.klɪŋ/', sound: 'Âm 1', table: 2, rule: '2 âm tiết đuôi [ing] → nhấn âm 1' },
  { word: 'virgin', ipa: '/ˈvɜː.dʒɪn/', sound: 'Âm 1', table: 2, rule: '[ir]+g → /ɜː/; [g]+[i] → /dʒ/' },
  { word: 'virginal', ipa: '/ˈvɜː.dʒɪ.nəl/', sound: 'Âm 1', table: 2, rule: 'Đuôi [al] có 1 PA trước → nhấn cách 1 âm tiết' },
  { word: 'whirring', ipa: '/ˈwɜː.rɪŋ/', sound: 'Âm 1', table: 2, rule: 'Gốc [whir] + [ing] giữ nguyên âm /ɜː/' },
  { word: 'firming', ipa: '/ˈfɜː.mɪŋ/', sound: 'Âm 1', table: 2, rule: '2 âm tiết đuôi [ing] → nhấn âm 1' },
  { word: 'thirty', ipa: '/ˈθɜː.ti/', sound: 'Âm 1', table: 2, rule: '2 âm tiết đuôi [y] → nhấn âm 1' },
  { word: 'virgil', ipa: '/ˈvɜː.dʒəl/', sound: 'Âm 1', table: 2, rule: '[ir]+g → /ɜː/; [g]+[i] → /dʒ/' },
  { word: 'infirmity', ipa: '/ɪnˈfɜː.mɪ.ti/', sound: 'Âm 2', table: 2, rule: 'Đuôi [ity] nhấn ngay trước nó → [firm]' },
  { word: 'shirking', ipa: '/ˈʃɜː.kɪŋ/', sound: 'Âm 1', table: 2, rule: '2 âm tiết đuôi [ing] → nhấn âm 1' },
];

// =========================================================================
// CHẶNG 3 (Trang 436–438): Bài 131 — emergence – intelligence (Chốt Phần X)
// =========================================================================
export const B131_MINDMAP: MindmapNode432[] = [
  {
    id: 'b131-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Dấu hiệu trọng âm [ence]',
    detail: 'Trước [ence] có 2 phụ âm (r, g) nên trọng âm rơi ngay trước [ence] → âm [mer].',
    tone: 'rose',
  },
  {
    id: 'b131-2',
    step: '2',
    title: 'Âm [er]',
    rule: '[er] + phụ âm (trừ R) → /ɜː/',
    detail: 'Sau [er] là phụ âm [g] (khác R) nên [er] đọc là /ɜː/ → [mer] = /ˈmɜː/.',
    tone: 'amber',
  },
  {
    id: 'b131-3',
    step: '3',
    title: 'Âm [g]',
    rule: '[g] + [e], [g] đọc là /dʒ/',
    detail: 'Chữ [g] đứng trước [e] nên chuyển thành âm /dʒ/ (không đọc /ɡ/).',
    tone: 'emerald',
  },
  {
    id: 'b131-4',
    step: '4',
    title: 'Âm [c]',
    rule: '[c] + [e], [c] đọc là /s/',
    detail: 'Chữ [c] đứng trước [e] đọc là /s/ → [gence] không nhấn = /dʒəns/, ghép thành /ɪˈmɜː.dʒəns/.',
    tone: 'indigo',
  },
];

export const B131_EXCEPTIONS: ExceptionWord432[] = [
  { word: 'excellence', ipa: '/ˈek.sə.ləns/', note: 'Dù có [ll] kép nhưng trọng âm vẫn rơi âm 1 /ˈek/ (cách [ence] 1 âm tiết)' },
  { word: 'coherence', ipa: '/kəʊˈhɪə.rəns/', note: 'Trước [ence] chỉ có 1 PA [r] nhưng vẫn nhấn ngay trước [ence] → /hɪə/' },
  { word: 'condolence', ipa: '/kənˈdəʊ.ləns/', note: 'Trước [ence] chỉ có 1 PA [l] nhưng nhấn ngay trước [ence] → /dəʊ/' },
  { word: 'imprudence', ipa: '/ɪmˈpruː.dəns/', note: 'Trước [ence] chỉ có 1 PA [d] nhưng nhấn ngay trước [ence] → /pruː/' },
];

export const B131_PRACTICE_WORDS: PracticeWord432[] = [
  // Bảng từ 1 (16 từ)
  { word: 'penitence', ipa: '/ˈpe.nɪ.təns/', sound: '/e/', table: 1, rule: '1 PA [t] trước [ence] → cách 1 âm tiết [pe]' },
  { word: 'decadence', ipa: '/ˈde.kə.dəns/', sound: '/e/', table: 1, rule: '1 PA [d] trước [ence] → cách 1 âm tiết [de]' },
  { word: 'deference', ipa: '/ˈde.fə.rəns/', sound: '/e/', table: 1, rule: '1 PA [r] trước [ence] → cách 1 âm tiết [de]' },
  { word: 'eloquence', ipa: '/ˈe.ləʊ.kwəns/', sound: '/e/', table: 1, rule: 'Trước [ence] có [qu] → cách 1 âm tiết [e]' },
  { word: 'dependence', ipa: '/dɪˈpen.dəns/', sound: '/e/', table: 1, rule: '2 PA [nd] trước [ence] → nhấn ngay trước [pen]' },
  { word: 'reverence', ipa: '/ˈre.və.rəns/', sound: '/e/', table: 1, rule: '1 PA [r] trước [ence] → cách 1 âm tiết [re]' },
  { word: 'negligence', ipa: '/ˈneɡ.lɪ.dʒəns/', sound: '/e/', table: 1, rule: '1 PA [g] trước [ence] → cách 1 âm tiết [neg]' },
  { word: 'evidence', ipa: '/ˈe.vɪ.dəns/', sound: '/e/', table: 1, rule: '1 PA [d] trước [ence] → cách 1 âm tiết [e]' },
  { word: 'divergence', ipa: '/dɪˈvɜː.dʒəns/', sound: '/ɜː/', table: 1, rule: '2 PA [rg] trước [ence] → nhấn [ver]; [er]+PA → /ɜː/' },
  { word: 'deterrence', ipa: '/dɪˈte.rəns/', sound: '/e/', table: 1, rule: '2 PA [rr] trước [ence] → nhấn [ter]; [e]+[rr] → /e/', highlightNote: 'Bẫy [rr] kép: [er]+[r] đọc /e/, không đọc /ɜː/' },
  { word: 'eminence', ipa: '/ˈe.mɪ.nəns/', sound: '/e/', table: 1, rule: '1 PA [n] trước [ence] → cách 1 âm tiết [e]' },
  { word: 'pertinence', ipa: '/ˈpɜː.tɪ.nəns/', sound: '/ɜː/', table: 1, rule: '1 PA [n] trước [ence] → nhấn [per]; [er]+PA → /ɜː/' },
  { word: 'emergence', ipa: '/ɪˈmɜː.dʒəns/', sound: '/ɜː/', table: 1, rule: '2 PA [rg] trước [ence] → nhấn [mer]; [er]+PA → /ɜː/' },
  { word: 'indigence', ipa: '/ˈɪn.dɪ.dʒəns/', sound: '/ɪ/', table: 1, rule: '1 PA [g] trước [ence] → cách 1 âm tiết [in]' },
  { word: 'residence', ipa: '/ˈre.zɪ.dəns/', sound: '/e/', table: 1, rule: '1 PA [d] trước [ence] → cách 1 âm tiết [re]' },
  { word: 'reference', ipa: '/ˈre.fə.rəns/', sound: '/e/', table: 1, rule: '1 PA [r] trước [ence] → cách 1 âm tiết [re]' },

  // Bảng từ 2 (18 từ)
  { word: 'prevalence', ipa: '/ˈpre.və.ləns/', sound: '/e/', table: 2, rule: '1 PA [l] trước [ence] → cách 1 âm tiết [pre]' },
  { word: 'permanence', ipa: '/ˈpɜː.mə.nəns/', sound: '/ɜː/', table: 2, rule: '1 PA [n] trước [ence] → nhấn [per]; [er]+PA → /ɜː/' },
  { word: 'concurrence', ipa: '/kənˈkʌ.rəns/', sound: '/ʌ/', table: 2, rule: '2 PA [rr] trước [ence] → nhấn [cur]; [u]+[rr] → /ʌ/', highlightNote: 'Bẫy [rr] kép: [u]+[rr] đọc /ʌ/' },
  { word: 'independence', ipa: '/ˌɪn.dɪˈpen.dəns/', sound: '/e/', table: 2, rule: '2 PA [nd] trước [ence] → nhấn [pen], phụ ở [in]' },
  { word: 'impertinence', ipa: '/ɪmˈpɜː.tɪ.nəns/', sound: '/ɜː/', table: 2, rule: '1 PA [n] trước [ence] → nhấn [per]; [er]+PA → /ɜː/' },
  { word: 'convergence', ipa: '/kənˈvɜː.dʒəns/', sound: '/ɜː/', table: 2, rule: '2 PA [rg] trước [ence] → nhấn [ver]; [er]+PA → /ɜː/' },
  { word: 'malevolence', ipa: '/məˈle.və.ləns/', sound: '/e/', table: 2, rule: '1 PA [l] trước [ence] → cách 1 âm tiết [le]' },
  { word: 'submergence', ipa: '/səbˈmɜː.dʒəns/', sound: '/ɜː/', table: 2, rule: '2 PA [rg] trước [ence] → nhấn [mer]; [er]+PA → /ɜː/' },
  { word: 'phosphorescence', ipa: '/ˌfɒs.fəˈre.səns/', sound: '/e/', table: 2, rule: '2 PA [sc] trước [ence] → nhấn ngay trước [res]' },
  { word: 'existence', ipa: '/ɪɡˈzɪs.təns/', sound: '/ɪ/', table: 2, rule: '2 PA [st] trước [ence] → nhấn ngay trước [zis]' },
  { word: 'effulgence', ipa: '/ɪˈfʌl.dʒəns/', sound: '/ʌ/', table: 2, rule: '2 PA [lg] trước [ence] → nhấn ngay trước [ful]' },
  { word: 'intelligence', ipa: '/ɪnˈte.lɪ.dʒəns/', sound: '/e/', table: 2, rule: '1 PA [g] trước [ence] → cách 1 âm tiết [te]' },
  { word: 'effervescence', ipa: '/ˌe.fəˈve.səns/', sound: '/e/', table: 2, rule: '2 PA [sc] trước [ence] → nhấn ngay trước [ves]' },
  { word: 'beneficence', ipa: '/bɪˈne.fɪ.səns/', sound: '/e/', table: 2, rule: '1 PA [c] trước [ence] → cách 1 âm tiết [ne]' },
  { word: 'benevolence', ipa: '/bɪˈne.və.ləns/', sound: '/e/', table: 2, rule: '1 PA [l] trước [ence] → cách 1 âm tiết [ne]' },
  { word: 'reticence', ipa: '/ˈre.tɪ.səns/', sound: '/e/', table: 2, rule: '1 PA [c] trước [ence] → cách 1 âm tiết [re]' },
  { word: 'preference', ipa: '/ˈpre.fə.rəns/', sound: '/e/', table: 2, rule: '1 PA [r] trước [ence] → cách 1 âm tiết [pre]' },
  { word: 'pestilence', ipa: '/ˈpes.tɪ.ləns/', sound: '/e/', table: 2, rule: '1 PA [l] trước [ence] → cách 1 âm tiết [pes]' },
];

// =========================================================================
// CHẶNG 4 (Trang 439–442): Mở Khóa Phần XI [or] · Bài 132 importance – ignorance
// =========================================================================
export const B132_OR_BRANCHES: BranchItem432[] = [
  {
    id: 'or-after-w',
    label: 'Trường hợp (1): [w] + [or]',
    sound: '/ɜː/',
    condition: 'Khi [or] nhận trọng âm và đứng ngay sau phụ âm [w]',
    tone: 'amber',
    examples: [
      { word: 'work', ipa: '/wɜːk/', note: '[w] + [or] → /ɜː/' },
      { word: 'world', ipa: '/wɜːld/', note: '[w] + [or] → /ɜː/' },
      { word: 'worth', ipa: '/wɜːθ/', note: '[w] + [or] → /ɜː/' },
    ],
  },
  {
    id: 'or-other',
    label: 'Trường hợp (2): Phụ âm khác + [or]',
    sound: '/ɔː/',
    condition: 'Khi [or] nhận trọng âm và KHÔNG đứng sau [w] (hoặc đứng đầu từ)',
    tone: 'blue',
    examples: [
      { word: 'importance', ipa: '/ɪmˈpɔː.təns/', note: '[p] + [or] → /ɔː/' },
      { word: 'memorial', ipa: '/məˈmɔː.ri.əl/', note: '[m] + [or] → /ɔː/' },
      { word: 'ordinance', ipa: '/ˈɔː.dɪ.nəns/', note: '[or] đầu từ → /ɔː/' },
    ],
  },
];

export const B132_MINDMAP: MindmapNode432[] = [
  {
    id: 'b132-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [ance]',
    detail: 'Trước [ance] có 2 phụ âm (r, t) nên trọng âm rơi ngay trước [ance] → âm [por].',
    tone: 'rose',
  },
  {
    id: 'b132-2',
    step: '2',
    title: 'Âm [or]',
    rule: '[or] không đứng sau [w] → /ɔː/',
    detail: 'Trước [or] là phụ âm [p] (khác [w]) nên [or] đọc /ɔː/ → [por] = /ˈpɔː/.',
    tone: 'amber',
  },
  {
    id: 'b132-3',
    step: '3',
    title: 'Âm [t]',
    rule: 'Phụ âm [t] giữ nguyên → /t/',
    detail: '[t] không đứng trước [ia, ie, io] hay [u] không nhấn nên giữ nguyên âm /t/.',
    tone: 'emerald',
  },
  {
    id: 'b132-4',
    step: '4',
    title: 'Âm [c]',
    rule: '[c] + [e], [c] đọc là /s/',
    detail: '[c] đứng trước [e] đọc /s/ → [tance] không nhấn = /təns/, ghép thành /ɪmˈpɔː.təns/.',
    tone: 'indigo',
  },
];

export const B132_EXCEPTIONS: ExceptionWord432[] = [
  { word: 'circumstance', ipa: '/ˈsɜː.kəm.stəns/', note: 'Trước [ance] có 2 PA [st] nhưng trọng âm vẫn rơi âm 1 [cir] → /ɜː/' },
  { word: 'aspirant', ipa: '/əˈspaɪə.rənt/', note: 'Trước [ant] có 1 PA [r] nhưng nhấn ngay trước [ant] → [pir] = /paɪə/' },
  { word: 'appliance', ipa: '/əˈplaɪ.əns/', note: 'Trước [ance] có nguyên âm [i] nhưng nhấn ngay trước [ance] → [pli] = /plaɪ/' },
];

export const B132_PRACTICE_WORDS: PracticeWord432[] = [
  // Bảng từ 1 (20 từ)
  { word: 'important', ipa: '/ɪmˈpɔː.tənt/', sound: '/ɔː/', table: 1, rule: '2 PA [rt] trước [ant] → nhấn [por] → /ɔː/' },
  { word: 'cormorant', ipa: '/ˈkɔː.mə.rənt/', sound: '/ɔː/', table: 1, rule: '1 PA [r] trước [ant] → cách 1 âm tiết [cor] → /ɔː/' },
  { word: 'discordant', ipa: '/dɪˈskɔː.dənt/', sound: '/ɔː/', table: 1, rule: '2 PA [rd] trước [ant] → nhấn [cor] → /ɔː/' },
  { word: 'exorbitant', ipa: '/ɪɡˈzɔː.bɪ.tənt/', sound: '/ɔː/', table: 1, rule: '1 PA [t] trước [ant] → cách 1 âm tiết [or] → /ɔː/' },
  { word: 'ignorant', ipa: '/ˈɪɡ.nə.rənt/', sound: '/ɪ/', table: 1, rule: '1 PA [r] trước [ant] → nhấn [ig] → /ɪ/' },
  { word: 'accordance', ipa: '/əˈkɔː.dəns/', sound: '/ɔː/', table: 1, rule: '2 PA [rd] trước [ance] → nhấn [cor] → /ɔː/' },
  { word: 'ignorance', ipa: '/ˈɪɡ.nə.rəns/', sound: '/ɪ/', table: 1, rule: '1 PA [r] trước [ance] → nhấn [ig] → /ɪ/' },
  { word: 'informant', ipa: '/ɪnˈfɔː.mənt/', sound: '/ɔː/', table: 1, rule: '2 PA [rm] trước [ant] → nhấn [for] → /ɔː/' },
  { word: 'importance', ipa: '/ɪmˈpɔː.təns/', sound: '/ɔː/', table: 1, rule: '2 PA [rt] trước [ance] → nhấn [por] → /ɔː/' },
  { word: 'performance', ipa: '/pəˈfɔː.məns/', sound: '/ɔː/', table: 1, rule: '2 PA [rm] trước [ance] → nhấn [for] → /ɔː/' },
  { word: 'ordinance', ipa: '/ˈɔː.dɪ.nəns/', sound: '/ɔː/', table: 1, rule: '1 PA [n] trước [ance] → nhấn [or] → /ɔː/' },
  { word: 'discordance', ipa: '/dɪˈskɔː.dəns/', sound: '/ɔː/', table: 1, rule: '2 PA [rd] trước [ance] → nhấn [cor] → /ɔː/' },
  { word: 'sufferance', ipa: '/ˈsʌ.fə.rəns/', sound: '/ʌ/', table: 1, rule: '1 PA [r] trước [ance] → nhấn [suf] → /ʌ/' },
  { word: 'aberrant', ipa: '/æˈbe.rənt/', sound: '/e/', table: 1, rule: '2 PA [rr] trước [ant] → nhấn [ber]; [e]+[rr] → /e/', highlightNote: '[rr] kép làm [e] đọc /e/' },
  { word: 'conversant', ipa: '/kənˈvɜː.sənt/', sound: '/ɜː/', table: 1, rule: '2 PA [rs] trước [ant] → nhấn [ver] → /ɜː/' },
  { word: 'reverberant', ipa: '/rɪˈvɜː.bə.rənt/', sound: '/ɜː/', table: 1, rule: '1 PA [r] trước [ant] → nhấn [ver] → /ɜː/' },
  { word: 'dispersant', ipa: '/dɪˈspɜː.sənt/', sound: '/ɜː/', table: 1, rule: '2 PA [rs] trước [ant] → nhấn [sper] → /ɜː/' },
  { word: 'tolerance', ipa: '/ˈtɒ.lə.rəns/', sound: '/ɒ/', table: 1, rule: '1 PA [r] trước [ance] → nhấn [tol] → /ɒ/' },
  { word: 'observant', ipa: '/əbˈzɜː.vənt/', sound: '/ɜː/', table: 1, rule: '2 PA [rv] trước [ant] → nhấn [zer] → /ɜː/' },
  { word: 'temperance', ipa: '/ˈtem.pə.rəns/', sound: '/e/', table: 1, rule: '1 PA [r] trước [ance] → nhấn [tem] → /e/' },

  // Bảng từ 2 (20 từ)
  { word: 'deliverance', ipa: '/dɪˈlɪ.və.rəns/', sound: '/ɪ/', table: 2, rule: '1 PA [r] trước [ance] → nhấn [li] → /ɪ/' },
  { word: 'inheritance', ipa: '/ɪnˈhe.rɪ.təns/', sound: '/e/', table: 2, rule: '1 PA [t] trước [ance] → nhấn [he] → /e/' },
  { word: 'intolerance', ipa: '/ɪnˈtɒ.lə.rəns/', sound: '/ɒ/', table: 2, rule: '1 PA [r] trước [ance] → nhấn [tol] → /ɒ/' },
  { word: 'conformance', ipa: '/kənˈfɔː.məns/', sound: '/ɔː/', table: 2, rule: '2 PA [rm] trước [ance] → nhấn [for] → /ɔː/' },
  { word: 'observance', ipa: '/əbˈzɜː.vəns/', sound: '/ɜː/', table: 2, rule: '2 PA [rv] trước [ance] → nhấn [zer] → /ɜː/' },
  { word: 'utterance', ipa: '/ˈʌ.tə.rəns/', sound: '/ʌ/', table: 2, rule: '1 PA [r] trước [ance] → nhấn [ut] → /ʌ/' },
  { word: 'irrelevance', ipa: '/ɪˈre.lɪ.vəns/', sound: '/e/', table: 2, rule: '1 PA [v] trước [ance] → nhấn [re] → /e/' },
  { word: 'dominance', ipa: '/ˈdɒ.mɪ.nəns/', sound: '/ɒ/', table: 2, rule: '1 PA [n] trước [ance] → nhấn [do] → /ɒ/' },
  { word: 'provenance', ipa: '/ˈprɒ.vɪ.nəns/', sound: '/ɒ/', table: 2, rule: '1 PA [n] trước [ance] → nhấn [pro] → /ɒ/' },
  { word: 'nonchalance', ipa: '/ˈnɒn.ʃə.ləns/', sound: '/ɒ/', table: 2, rule: '1 PA [l] trước [ance] → nhấn [non]; [ch] gốc Pháp → /ʃ/' },
  { word: 'consonance', ipa: '/ˈkɒn.sə.nəns/', sound: '/ɒ/', table: 2, rule: '1 PA [n] trước [ance] → nhấn [con] → /ɒ/' },
  { word: 'inconstant', ipa: '/ɪnˈkɒn.stənt/', sound: '/ɒ/', table: 2, rule: '3 PA [nst] trước [ant] → nhấn [con] → /ɒ/' },
  { word: 'concordance', ipa: '/kənˈkɔː.dəns/', sound: '/ɔː/', table: 2, rule: '2 PA [rd] trước [ance] → nhấn [cor] → /ɔː/' },
  { word: 'refrigerant', ipa: '/rɪˈfrɪ.dʒə.rənt/', sound: '/ɪ/', table: 2, rule: '1 PA [r] trước [ant] → nhấn [fri] → /ɪ/' },
  { word: 'remonstrance', ipa: '/rɪˈmɒn.strəns/', sound: '/ɒ/', table: 2, rule: '3 PA [str] trước [ance] → nhấn [mon] → /ɒ/' },
  { word: 'determinant', ipa: '/dɪˈtɜː.mɪ.nənt/', sound: '/ɜː/', table: 2, rule: '1 PA [n] trước [ant] → nhấn [ter] → /ɜː/' },
  { word: 'concordant', ipa: '/kənˈkɔː.dənt/', sound: '/ɔː/', table: 2, rule: '2 PA [rd] trước [ant] → nhấn [cor] → /ɔː/' },
  { word: 'exuberant', ipa: '/ɪɡˈzjuː.bə.rənt/', sound: '/juː/', table: 2, rule: '1 PA [r] trước [ant] → nhấn [zu] → /juː/' },
  { word: 'acquittance', ipa: '/əˈkwɪ.təns/', sound: '/ɪ/', table: 2, rule: '2 PA [tt] trước [ance] → nhấn [quit] → /kwɪ/' },
  { word: 'ambulance', ipa: '/ˈæm.bju.ləns/', sound: '/æ/', table: 2, rule: '1 PA [l] trước [ance] → nhấn [am] → /æ/' },
];

// =========================================================================
// CHẶNG 5 (Trang 443–445): Bài 133 — memorial – testimonial
// =========================================================================
export const B133_MINDMAP: MindmapNode432[] = [
  {
    id: 'b133-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [ia]',
    detail: 'Từ có cụm [ia, ien, io, iu] → trọng âm rơi ngay trước nó → âm [mor].',
    tone: 'rose',
  },
  {
    id: 'b133-2',
    step: '2',
    title: 'Âm [or]',
    rule: '[or] không đứng sau [w] → /ɔː/',
    detail: 'Sau [o] là [r] tạo thành cụm [or] (không sau [w]) nên đọc /ɔː/ — khác hẳn testimonial (/əʊ/).',
    tone: 'amber',
  },
  {
    id: 'b133-3',
    step: '3',
    title: 'Âm [ia]',
    rule: '[ia] không đứng sau [s, g, c, t] → /i.ə/',
    detail: 'Sau [r], cụm [ia] tách rõ thành /i.ə/ nên [rial] đọc là /ri.əl/.',
    tone: 'emerald',
  },
  {
    id: 'b133-4',
    step: '4',
    title: 'Âm [me]',
    rule: '[e] không nhấn đọc là /ɪ/ (hoặc /ə/)',
    detail: 'Âm đầu [me] không nhấn thêm dấu huyền → ghép trọn vẹn /məˈmɔː.ri.əl/ hoặc /mɪˈmɔː.ri.əl/.',
    tone: 'indigo',
  },
];

export const B133_PRACTICE_WORDS: PracticeWord432[] = [
  // Bảng 1 Trang 445 (20 từ)
  { word: 'censorial', ipa: '/senˈsɔː.ri.əl/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [sor] → /ɔː/' },
  { word: 'cordial', ipa: '/ˈkɔː.di.əl/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [ord] → nhấn [cor] → /ɔː/' },
  { word: 'cordiality', ipa: '/ˌkɔː.diˈæ.lɪ.ti/', sound: '/ɔː/', table: 1, rule: 'Đuôi [ity] nhấn [al] /æ/; trọng âm phụ ở [cor] → /ɔː/', highlightNote: 'Trọng âm chính ở [al] /æ/, phụ ở [cor] /ɔː/' },
  { word: 'euphoria', ipa: '/juːˈfɔː.ri.ə/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [phor] → /ɔː/' },
  { word: 'editorial', ipa: '/ˌe.dɪˈtɔː.ri.əl/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'factorial', ipa: '/fækˈtɔː.ri.əl/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'georgia', ipa: '/ˈdʒɔː.dʒə/', sound: '/ɔː/', table: 1, rule: '[g]+[ia] → /dʒə/; [eor] đọc /ɔː/' },
  { word: 'historian', ipa: '/hɪˈstɔː.ri.ən/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'manorial', ipa: '/məˈnɔː.ri.əl/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [nor] → /ɔː/' },
  { word: 'memorial', ipa: '/mɪˈmɔː.ri.əl/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [mor] → /ɔː/' },
  { word: 'morphia', ipa: '/ˈmɔː.fi.ə/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [orph] → nhấn [mor] → /ɔː/' },
  { word: 'pictorial', ipa: '/pɪkˈtɔː.ri.əl/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'sartorial', ipa: '/sɑːˈtɔː.ri.əl/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'pretoria', ipa: '/prɪˈtɔː.ri.ə/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'stentorian', ipa: '/stenˈtɔː.ri.ən/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'portion', ipa: '/ˈpɔː.ʃən/', sound: '/ɔː/', table: 1, rule: 'Trước [io] là [ort] → nhấn [por] → /ɔː/; [tion]→/ʃən/' },
  { word: 'tutorial', ipa: '/tjuːˈtɔː.ri.əl/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'victoria', ipa: '/vɪkˈtɔː.ri.ə/', sound: '/ɔː/', table: 1, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'scorpion', ipa: '/ˈskɔː.pi.ən/', sound: '/ɔː/', table: 1, rule: 'Trước [io] là [orp] → nhấn [scor] → /ɔː/' },
  { word: 'abortion', ipa: '/əˈbɔː.ʃən/', sound: '/ɔː/', table: 1, rule: 'Trước [io] là [ort] → nhấn [bor] → /ɔː/' },

  // Bảng 2 Trang 445 (15 từ)
  { word: 'California', ipa: '/ˌkæ.ləˈfɔː.ni.ə/', sound: '/ɔː/', table: 2, rule: 'Trước [ia] là [orn] → nhấn [for] → /ɔː/' },
  { word: 'directorial', ipa: '/ˌdɪ.rəkˈtɔː.ri.əl/', sound: '/ɔː/', table: 2, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'territorial', ipa: '/ˌte.rɪˈtɔː.ri.əl/', sound: '/ɔː/', table: 2, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'absorption', ipa: '/əbˈsɔːp.ʃən/', sound: '/ɔː/', table: 2, rule: 'Trước [io] là [orpt] → nhấn [sorp] → /ɔː/' },
  { word: 'corporation', ipa: '/ˌkɔː.pəˈreɪ.ʃən/', sound: '/ɔː/', table: 2, rule: 'Trọng âm phụ ở [cor] → /ɔː/; chính ở [ra] /eɪ/', highlightNote: 'Trọng âm chính ở [ra] /eɪ/, phụ ở [cor] /ɔː/' },
  { word: 'proportionate', ipa: '/prəˈpɔː.ʃə.nət/', sound: '/ɔː/', table: 2, rule: 'Gốc [proportion] + [ate] → giữ nhấn [por] /ɔː/' },
  { word: 'ordination', ipa: '/ˌɔː.dɪˈneɪ.ʃən/', sound: '/ɔː/', table: 2, rule: 'Trọng âm phụ ở [or] → /ɔː/; chính ở [na] /eɪ/', highlightNote: 'Trọng âm chính ở [na] /eɪ/, phụ ở [or] /ɔː/' },
  { word: 'consortium', ipa: '/kənˈsɔː.ti.əm/', sound: '/ɔː/', table: 2, rule: 'Trước [iu] là [ort] → nhấn [sor] → /ɔː/' },
  { word: 'proportion', ipa: '/prəˈpɔː.ʃən/', sound: '/ɔː/', table: 2, rule: 'Trước [io] là [ort] → nhấn [por] → /ɔː/' },
  { word: 'proctorial', ipa: '/prɒkˈtɔː.ri.əl/', sound: '/ɔː/', table: 2, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'accordion', ipa: '/əˈkɔː.di.ən/', sound: '/ɔː/', table: 2, rule: 'Trước [io] là [ord] → nhấn [cor] → /ɔː/' },
  { word: 'apportion', ipa: '/əˈpɔː.ʃən/', sound: '/ɔː/', table: 2, rule: 'Trước [io] là [ort] → nhấn [por] → /ɔː/' },
  { word: 'distortion', ipa: '/dɪsˈtɔː.ʃən/', sound: '/ɔː/', table: 2, rule: 'Trước [io] là [ort] → nhấn [tor] → /ɔː/' },
  { word: 'extortion', ipa: '/ɪkˈstɔː.ʃən/', sound: '/ɔː/', table: 2, rule: 'Trước [io] là [ort] → nhấn [tor] → /ɔː/' },
  { word: 'contortion', ipa: '/kənˈtɔː.ʃən/', sound: '/ɔː/', table: 2, rule: 'Trước [io] là [ort] → nhấn [tor] → /ɔː/' },

  // Bảng 3: 9 từ mở rộng Trang 444 (-orium / -orial / -ordial)
  { word: 'honorarium', ipa: '/ˌɒ.nəˈreə.ri.əm/', sound: '/eə/', table: 3, rule: 'Ôn Phần VIII: [ar]+[iu] đọc /eə/ (không phải [or])', highlightNote: 'Cẩn thận bẫy [ar] → /eə/ giữa loạt từ [or]!' },
  { word: 'moratorium', ipa: '/ˌmɒ.rəˈtɔː.ri.əm/', sound: '/ɔː/', table: 3, rule: 'Trước [iu] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'sanatorium', ipa: '/ˌsæ.nəˈtɔː.ri.əm/', sound: '/ɔː/', table: 3, rule: 'Trước [iu] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'crematorium', ipa: '/ˌkre.məˈtɔː.ri.əm/', sound: '/ɔː/', table: 3, rule: 'Trước [iu] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'scriptorium', ipa: '/skrɪpˈtɔː.ri.əm/', sound: '/ɔː/', table: 3, rule: 'Trước [iu] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'dictatorial', ipa: '/ˌdɪk.təˈtɔː.ri.əl/', sound: '/ɔː/', table: 3, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'purgatorial', ipa: '/ˌpɜː.ɡəˈtɔː.ri.əl/', sound: '/ɔː/', table: 3, rule: 'Trước [ia] là [or] → nhấn [tor] → /ɔː/; phụ [pur] /ɜː/' },
  { word: 'professorial', ipa: '/ˌprɒ.feˈsɔː.ri.əl/', sound: '/ɔː/', table: 3, rule: 'Trước [ia] là [or] → nhấn [sor] → /ɔː/' },
  { word: 'primordial', ipa: '/praɪˈmɔː.di.əl/', sound: '/ɔː/', table: 3, rule: 'Trước [ia] là [ord] → nhấn [mor] → /ɔː/' },
];

// =========================================================================
// CHẶNG 6 (Trang 446–448): Bài 134 — enormous – torturous
// =========================================================================
export const B134_CONSONANT_T_BRANCHES: BranchItem432[] = [
  {
    id: 't-sh',
    label: '1. Âm /ʃ/',
    sound: '/ʃ/',
    condition: '[t] đứng trước cụm [ia, ie, io]',
    tone: 'rose',
    examples: [
      { word: 'portion', ipa: '/ˈpɔː.ʃən/', note: '[t] + [io] → /ʃ/' },
      { word: 'essential', ipa: '/ɪˈsen.ʃəl/', note: '[t] + [ia] → /ʃ/' },
      { word: 'patient', ipa: '/ˈpeɪ.ʃənt/', note: '[t] + [ie] → /ʃ/' },
    ],
  },
  {
    id: 't-ch',
    label: '2. Âm /tʃ/',
    sound: '/tʃ/',
    condition: '[t] + [u] thuộc âm KHÔNG nhấn trọng âm',
    tone: 'amber',
    examples: [
      { word: 'torturous', ipa: '/ˈtɔː.tʃə.rəs/', note: '[tu] không nhấn → /tʃə/' },
      { word: 'fortunate', ipa: '/ˈfɔː.tʃə.nət/', note: '[tu] không nhấn → /tʃə/' },
      { word: 'nature', ipa: '/ˈneɪ.tʃə/', note: '[tu] không nhấn → /tʃə/' },
    ],
  },
  {
    id: 't-t',
    label: '3. Âm /t/',
    sound: '/t/',
    condition: 'Tất cả các trường hợp còn lại (kể cả [tu] có nhấn trọng âm)',
    tone: 'emerald',
    examples: [
      { word: 'torturous', ipa: '/ˈtɔː.tʃə.rəs/', note: '[tor] đầu từ → /t/' },
      { word: 'fortuitous', ipa: '/fɔːˈtjuː.ɪ.təs/', note: '[tu] nhấn trọng âm → /tjuː/' },
      { word: 'important', ipa: '/ɪmˈpɔː.tənt/', note: '[t]+[a] → /t/' },
    ],
  },
];

export const B134_MINDMAP: MindmapNode432[] = [
  {
    id: 'b134-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [ous]',
    detail: 'Trước [ous] có 2 phụ âm (r, m) nên trọng âm rơi ngay trước [ous] → âm [nor].',
    tone: 'rose',
  },
  {
    id: 'b134-2',
    step: '2',
    title: 'Âm [or]',
    rule: '[or] không đứng sau [w] → /ɔː/',
    detail: 'Trước [or] là phụ âm [n] (khác [w]) nên [or] đọc /ɔː/ → [nor] = /ˈnɔː/.',
    tone: 'amber',
  },
  {
    id: 'b134-3',
    step: '3',
    title: 'Âm [ous]',
    rule: '[ous] không nhấn đọc là /əs/',
    detail: 'Hậu tố [ous] luôn không nhấn trọng âm và đọc nhẹ thành /əs/ → [mous] = /məs/.',
    tone: 'emerald',
  },
  {
    id: 'b134-4',
    step: '4',
    title: 'Âm [e]',
    rule: '[e] không nhấn đọc là /ɪ/',
    detail: 'Âm [e] đầu từ không nhấn đọc nhẹ /ɪ/ (thêm dấu huyền) → ghép thành /ɪˈnɔː.məs/.',
    tone: 'indigo',
  },
];

export const B134_PRACTICE_WORDS: PracticeWord432[] = [
  // Bảng từ 1 (20 từ)
  { word: 'amorphous', ipa: '/əˈmɔː.fəs/', sound: '/ɔː/', table: 1, rule: '2 PA [rph] trước [ous] → nhấn [mor] → /ɔː/' },
  { word: 'censorious', ipa: '/senˈsɔː.ri.əs/', sound: '/ɔː/', table: 1, rule: 'Trước [io] là [or] → nhấn [sor] → /ɔː/' },
  { word: 'sonorous', ipa: '/ˈsɒ.nə.rəs/', sound: '/ɒ/', table: 1, rule: '1 PA [r] trước [ous] → cách 1 âm tiết [so] → /ɒ/' },
  { word: 'tortuous', ipa: '/ˈtɔː.tju.əs/', sound: '/ɔː/', table: 1, rule: 'Trước [ous] là [u] (NA) → cách 1 âm tiết [tor] → /ɔː/' },
  { word: 'erogenous', ipa: '/ɪˈrɒ.dʒɪ.nəs/', sound: '/ɒ/', table: 1, rule: '1 PA [n] trước [ous] → cách 1 âm tiết [ro] → /ɒ/' },
  { word: 'gorgeous', ipa: '/ˈɡɔː.dʒəs/', sound: '/ɔː/', table: 1, rule: '2 PA [rg] trước [eous] → nhấn [gor] → /ɔː/' },
  { word: 'prosperous', ipa: '/ˈprɒs.pə.rəs/', sound: '/ɒ/', table: 1, rule: '1 PA [r] trước [ous] → cách 1 âm tiết [pros] → /ɒ/' },
  { word: 'phosphorous', ipa: '/ˈfɒs.fə.rəs/', sound: '/ɒ/', table: 1, rule: '1 PA [r] trước [ous] → cách 1 âm tiết [phos] → /ɒ/' },
  { word: 'dolorous', ipa: '/ˈdɒ.lə.rəs/', sound: '/ɒ/', table: 1, rule: '1 PA [r] trước [ous] → cách 1 âm tiết [do] → /ɒ/' },
  { word: 'enormous', ipa: '/ɪˈnɔː.məs/', sound: '/ɔː/', table: 1, rule: '2 PA [rm] trước [ous] → nhấn [nor] → /ɔː/' },
  { word: 'fortuitous', ipa: '/fɔːˈtjuː.ɪ.təs/', sound: '/juː/', table: 1, rule: '1 PA [t] trước [ous] → cách 1 âm tiết [tui] → /tjuː/', highlightNote: '[tu] nhận trọng âm nên đọc /tjuː/, không đọc /tʃ/' },
  { word: 'victorious', ipa: '/vɪkˈtɔː.ri.əs/', sound: '/ɔː/', table: 1, rule: 'Trước [io] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'humorous', ipa: '/ˈhjuː.mə.rəs/', sound: '/juː/', table: 1, rule: '1 PA [r] trước [ous] → cách 1 âm tiết [hu] → /hjuː/' },
  { word: 'inglorious', ipa: '/ɪnˈɡlɔː.ri.əs/', sound: '/ɔː/', table: 1, rule: 'Trước [io] là [or] → nhấn [glor] → /ɔː/' },
  { word: 'notorious', ipa: '/nəʊˈtɔː.ri.əs/', sound: '/ɔː/', table: 1, rule: 'Trước [io] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'ominous', ipa: '/ˈɒ.mɪ.nəs/', sound: '/ɒ/', table: 1, rule: '1 PA [n] trước [ous] → cách 1 âm tiết [o] → /ɒ/' },
  { word: 'onerous', ipa: '/ˈɒ.nə.rəs/', sound: '/ɒ/', table: 1, rule: '1 PA [r] trước [ous] → cách 1 âm tiết [o] → /ɒ/' },
  { word: 'ponderous', ipa: '/ˈpɒn.də.rəs/', sound: '/ɒ/', table: 1, rule: '1 PA [r] trước [ous] → cách 1 âm tiết [pon] → /ɒ/' },
  { word: 'populous', ipa: '/ˈpɒ.pju.ləs/', sound: '/ɒ/', table: 1, rule: '1 PA [l] trước [ous] → cách 1 âm tiết [po] → /ɒ/' },
  { word: 'innocuous', ipa: '/ɪˈnɒ.kju.əs/', sound: '/ɒ/', table: 1, rule: 'Nguyên âm [u] trước [ous] → cách 1 âm tiết [no] → /ɒ/' },

  // Bảng từ 2 (15 từ)
  { word: 'homologous', ipa: '/hɒˈmɒ.lə.ɡəs/', sound: '/ɒ/', table: 2, rule: '1 PA [g] trước [ous] → cách 1 âm tiết [mo] → /ɒ/' },
  { word: 'incongruous', ipa: '/ɪnˈkɒŋ.ɡru.əs/', sound: '/ɒ/', table: 2, rule: 'Nguyên âm [u] trước [ous] → cách 1 âm tiết [con] → /ɒ/' },
  { word: 'posthumous', ipa: '/ˈpɒs.tju.məs/', sound: '/ɒ/', table: 2, rule: '1 PA [m] trước [ous] → cách 1 âm tiết [post] → /ɒ/' },
  { word: 'malodorous', ipa: '/mæˈləʊ.də.rəs/', sound: '/əʊ/', table: 2, rule: '1 PA [r] trước [ous] → nhấn [o] của odor → /əʊ/', highlightNote: 'Gốc từ odor (/ˈəʊ.də/) nên [o] giữ âm /əʊ/' },
  { word: 'meritorious', ipa: '/ˌme.rɪˈtɔː.ri.əs/', sound: '/ɔː/', table: 2, rule: 'Trước [io] là [or] → nhấn [tor] → /ɔː/' },
  { word: 'synonymous', ipa: '/sɪˈnɒ.nɪ.məs/', sound: '/ɒ/', table: 2, rule: '1 PA [m] trước [ous] → cách 1 âm tiết [no] → /ɒ/' },
  { word: 'pseudonymous', ipa: '/sjuːˈdɒ.nɪ.məs/', sound: '/ɒ/', table: 2, rule: '1 PA [m] trước [ous] → cách 1 âm tiết [do] → /ɒ/' },
  { word: 'polymorphous', ipa: '/ˌpɒ.lɪˈmɔː.fəs/', sound: '/ɔː/', table: 2, rule: '2 PA [rph] trước [ous] → nhấn [mor] → /ɔː/' },
  { word: 'monotonous', ipa: '/məˈnɒ.tə.nəs/', sound: '/ɒ/', table: 2, rule: '1 PA [n] trước [ous] → cách 1 âm tiết [no] → /ɒ/' },
  { word: 'autonomous', ipa: '/ɔːˈtɒ.nə.məs/', sound: '/ɒ/', table: 2, rule: '1 PA [m] trước [ous] → cách 1 âm tiết [to] → /ɒ/' },
  { word: 'endogenous', ipa: '/enˈdɒ.dʒɪ.nəs/', sound: '/ɒ/', table: 2, rule: '1 PA [n] trước [ous] → cách 1 âm tiết [do] → /ɒ/' },
  { word: 'nitrogenous', ipa: '/naɪˈtrɒ.dʒɪ.nəs/', sound: '/ɒ/', table: 2, rule: '1 PA [n] trước [ous] → cách 1 âm tiết [tro] → /ɒ/' },
  { word: 'anomalous', ipa: '/əˈnɒ.mə.ləs/', sound: '/ɒ/', table: 2, rule: '1 PA [l] trước [ous] → cách 1 âm tiết [no] → /ɒ/' },
  { word: 'anonymous', ipa: '/əˈnɒ.nɪ.məs/', sound: '/ɒ/', table: 2, rule: '1 PA [m] trước [ous] → cách 1 âm tiết [no] → /ɒ/' },
  { word: 'preposterous', ipa: '/prɪˈpɒs.tə.rəs/', sound: '/ɒ/', table: 2, rule: '1 PA [r] trước [ous] → cách 1 âm tiết [pos] → /ɒ/' },
];

// =========================================================================
// CHẶNG 7 (Trang 449–451): Bài 135 — coordinate – unfortunate
// =========================================================================
export const B135_UNSTRESSED_O_BRANCHES: BranchItem432[] = [
  {
    id: 'o-schwa',
    label: '1. Âm /ə/',
    sound: '/ə/',
    condition: 'Quy luật chung của [o] không nhấn trọng âm',
    tone: 'rose',
    examples: [
      { word: 'corporate', ipa: '/ˈkɔː.pə.rət/', note: '[po] không nhấn → /pə/' },
      { word: 'percolate', ipa: '/ˈpɜː.kə.leɪt/', note: '[co] giữa từ không nhấn → /kə/' },
      { word: 'freedom', ipa: '/ˈfriː.dəm/', note: '[dom] không nhấn → /dəm/' },
    ],
  },
  {
    id: 'o-ou',
    label: '2. Âm /əʊ/',
    sound: '/əʊ/',
    condition: '[o] cuối từ · [o]+phụ âm [l] · Một số từ [o+1 PA+e] · Tiền tố [co-]',
    tone: 'amber',
    examples: [
      { word: 'coordinate', ipa: '/kəʊˈɔː.dɪ.neɪt/', note: 'Tiền tố [co] luôn đọc /kəʊ/' },
      { word: 'photo', ipa: '/ˈfəʊ.təʊ/', note: '[o] cuối từ → /əʊ/' },
      { word: 'cooperate', ipa: '/kəʊˈɒ.pə.reɪt/', note: 'Tiền tố [co] = cùng, đồng thời → /kəʊ/' },
    ],
  },
  {
    id: 'o-short',
    label: '3. Âm /ɒ/',
    sound: '/ɒ/',
    condition: '[o] không nhấn đứng cùng phụ âm [c, k]',
    tone: 'emerald',
    examples: [
      { word: 'proctorial', ipa: '/prɒkˈtɔː.ri.əl/', note: '[proc] có [o]+[c] → /ɒ/' },
      { word: 'october', ipa: '/ɒkˈtəʊ.bə/', note: '[oc] có [o]+[c] → /ɒ/' },
      { word: 'cockatoo', ipa: '/ˌkɒ.kəˈtuː/', note: '[co]+[ck] → /ɒ/' },
    ],
  },
];

export const B135_MINDMAP: MindmapNode432[] = [
  {
    id: 'b135-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [ate]',
    detail: 'Từ tận cùng bằng [ate] luôn nhấn cách [ate] 1 âm tiết → rơi ngay vào âm [or].',
    tone: 'rose',
  },
  {
    id: 'b135-2',
    step: '2',
    title: 'Âm [or]',
    rule: '[or] không đứng sau [w] → /ɔː/',
    detail: '[or] không đứng sau [w] nên đọc dài thành /ɔː/ → /ˈɔː/.',
    tone: 'amber',
  },
  {
    id: 'b135-3',
    step: '3',
    title: 'Âm [co]',
    rule: 'Tiền tố [co] đọc là /kəʊ/',
    detail: 'Tiền tố [co] ("cùng, đồng thời") luôn đọc /kəʊ/; vì không nhấn nên thêm dấu huyền.',
    tone: 'emerald',
  },
  {
    id: 'b135-4',
    step: '4',
    title: 'Âm [ate]',
    rule: '[ate] đọc là /eɪt/ (động từ) hoặc /ət/ (tính/danh từ)',
    detail: 'Động từ coordinate đọc /eɪt/ → /kəʊˈɔː.dɪ.neɪt/ (còn unfortunate là tính từ nên đọc /ət/).',
    tone: 'indigo',
  },
];

export const B135_PRACTICE_WORDS: PracticeWord432[] = [
  // Bảng từ 1 (20 từ: hậu tố [ate] ôn tổng hợp [or, er, ar, ir])
  { word: 'formulate', ipa: '/ˈfɔː.mju.leɪt/', sound: '/ɔː/', table: 1, rule: 'Cách [ate] 1 âm → [for] /ɔː/; động từ [ate]→/eɪt/' },
  { word: 'fornicate', ipa: '/ˈfɔː.nɪ.keɪt/', sound: '/ɔː/', table: 1, rule: 'Cách [ate] 1 âm → [for] /ɔː/; động từ [ate]→/eɪt/' },
  { word: 'fortunate', ipa: '/ˈfɔː.tʃə.nət/', sound: '/ɔː/', table: 1, rule: '[for] /ɔː/; [tu]→/tʃə/; tính từ [ate]→/ət/' },
  { word: 'fortunately', ipa: '/ˈfɔː.tʃə.nət.li/', sound: '/ɔː/', table: 1, rule: 'Giữ nguyên gốc fortunate + [ly]' },
  { word: 'arbitrate', ipa: '/ˈɑː.bɪ.treɪt/', sound: '/ɑː/', table: 1, rule: 'Cách [ate] 1 âm → [ar]+PA → /ɑː/' },
  { word: 'incorporate', ipa: '/ɪnˈkɔː.pə.rət/', sound: '/ɔː/', table: 1, rule: 'Cách [ate] 1 âm → [cor] /ɔː/; tính từ [ate]→/ət/' },
  { word: 'inordinate', ipa: '/ɪˈnɔː.dɪ.nət/', sound: '/ɔː/', table: 1, rule: 'Cách [ate] 1 âm → [or] /ɔː/; tính từ [ate]→/ət/' },
  { word: 'carbonate', ipa: '/ˈkɑː.bə.nət/', sound: '/ɑː/', table: 1, rule: 'Cách [ate] 1 âm → [car] /ɑː/; danh từ [ate]→/ət/' },
  { word: 'orchestrate', ipa: '/ˈɔː.kɪ.streɪt/', sound: '/ɔː/', table: 1, rule: 'Cách [ate] 1 âm → [or] /ɔː/; [ch] gốc Hy Lạp→/k/' },
  { word: 'ordinate', ipa: '/ˈɔː.dɪ.nət/', sound: '/ɔː/', table: 1, rule: 'Cách [ate] 1 âm → [or] /ɔː/; danh từ [ate]→/ət/' },
  { word: 'perpetrate', ipa: '/ˈpɜː.pɪ.treɪt/', sound: '/ɜː/', table: 1, rule: 'Cách [ate] 1 âm → [er]+PA → /ɜː/' },
  { word: 'terminate', ipa: '/ˈtɜː.mɪ.neɪt/', sound: '/ɜː/', table: 1, rule: 'Cách [ate] 1 âm → [er]+PA → /ɜː/' },
  { word: 'circulate', ipa: '/ˈsɜː.kju.leɪt/', sound: '/ɜː/', table: 1, rule: 'Cách [ate] 1 âm → [ir]+PA → /ɜː/; [ci]→/s/' },
  { word: 'percolate', ipa: '/ˈpɜː.kə.leɪt/', sound: '/ɜː/', table: 1, rule: 'Cách [ate] 1 âm → [er]+PA → /ɜː/' },
  { word: 'corporate', ipa: '/ˈkɔː.pə.rət/', sound: '/ɔː/', table: 1, rule: 'Cách [ate] 1 âm → [cor] /ɔː/; tính từ [ate]→/ət/' },
  { word: 'determinate', ipa: '/dɪˈtɜː.mɪ.nət/', sound: '/ɜː/', table: 1, rule: 'Cách [ate] 1 âm → [ter] /ɜː/; tính từ [ate]→/ət/' },
  { word: 'perforate', ipa: '/ˈpɜː.fə.reɪt/', sound: '/ɜː/', table: 1, rule: 'Cách [ate] 1 âm → [er]+PA → /ɜː/' },
  { word: 'permeate', ipa: '/ˈpɜː.mɪ.eɪt/', sound: '/ɜː/', table: 1, rule: 'Cách [ate] 1 âm → [er]+PA → /ɜː/' },
  { word: 'vertebrate', ipa: '/ˈvɜː.tɪ.brət/', sound: '/ɜː/', table: 1, rule: 'Cách [ate] 1 âm → [er]+PA → /ɜː/; danh từ [ate]→/ət/' },
  { word: 'extortionate', ipa: '/ɪkˈstɔː.ʃə.nət/', sound: '/ɔː/', table: 1, rule: 'Cách [ate] 1 âm → [tor] /ɔː/; [ti]→/ʃ/' },

  // Bảng từ 2 (20 từ: tiền tố [di / dis] + [ing] nhấn âm 2)
  { word: 'divorcing', ipa: '/dɪˈvɔː.sɪŋ/', sound: '/ɔː/', table: 2, rule: '[di]+NA+[ing] nhấn âm 2; [or]→/ɔː/; [ci]→/s/' },
  { word: 'dispensing', ipa: '/dɪˈspen.sɪŋ/', sound: '/e/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [e]+2 PA→/e/' },
  { word: 'disporting', ipa: '/dɪˈspɔː.tɪŋ/', sound: '/ɔː/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [or]→/ɔː/' },
  { word: 'dispersing', ipa: '/dɪˈspɜː.sɪŋ/', sound: '/ɜː/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [er]+PA→/ɜː/' },
  { word: 'dissecting', ipa: '/dɪˈsek.tɪŋ/', sound: '/e/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [e]+2 PA→/e/' },
  { word: 'displacing', ipa: '/dɪsˈpleɪ.sɪŋ/', sound: '/eɪ/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [a]+1 PA+i→/eɪ/' },
  { word: 'disrobing', ipa: '/dɪsˈrəʊ.bɪŋ/', sound: '/əʊ/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [o]+1 PA+i→/əʊ/' },
  { word: 'displaying', ipa: '/dɪˈspleɪ.ɪŋ/', sound: '/eɪ/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [ay]→/eɪ/' },
  { word: 'dissolving', ipa: '/dɪˈzɒl.vɪŋ/', sound: '/ɒ/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [o]+2 PA→/ɒ/' },
  { word: 'displeasing', ipa: '/dɪˈspliː.zɪŋ/', sound: '/iː/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [ea]→/iː/' },
  { word: 'dissuading', ipa: '/dɪˈsweɪ.dɪŋ/', sound: '/eɪ/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [ua]→/weɪ/' },
  { word: 'distressing', ipa: '/dɪˈstre.sɪŋ/', sound: '/e/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [e]+2 PA→/e/' },
  { word: 'distilling', ipa: '/dɪˈstɪ.lɪŋ/', sound: '/ɪ/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [i]+2 PA→/ɪ/' },
  { word: 'disputing', ipa: '/dɪˈspjuː.tɪŋ/', sound: '/juː/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [u]+1 PA+i→/juː/' },
  { word: 'distrusting', ipa: '/dɪˈstrʌs.tɪŋ/', sound: '/ʌ/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [u]+2 PA→/ʌ/' },
  { word: 'disturbing', ipa: '/dɪˈstɜː.bɪŋ/', sound: '/ɜː/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [ur]+PA→/ɜː/' },
  { word: 'dissenting', ipa: '/dɪˈsen.tɪŋ/', sound: '/e/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [e]+2 PA→/e/' },
  { word: 'disrupting', ipa: '/dɪsˈrʌp.tɪŋ/', sound: '/ʌ/', table: 2, rule: '[dis]+NA+[ing] nhấn âm 2; [u]+2 PA→/ʌ/' },
  { word: 'divulging', ipa: '/daɪˈvʌl.dʒɪŋ/', sound: '/ʌ/', table: 2, rule: '[di] đọc /daɪ/; [u]+2 PA→/ʌ/; [gi]→/dʒ/', highlightNote: '[di] trong divulging đọc /daɪ/' },
  { word: 'divining', ipa: '/dɪˈvaɪ.nɪŋ/', sound: '/aɪ/', table: 2, rule: '[di]+NA+[ing] nhấn âm 2; [i]+1 PA+i→/aɪ/' },
];

// =========================================================================
// CHẶNG 8 (Trang 452): Bài 136 — explore – exploration & Quiz Chốt Cụm
// =========================================================================
export const P432_452_MASTER_COMPARE = [
  {
    id: 'w-or',
    pattern: '[w] + [or]',
    sound: '/ɜː/',
    rule: '[or] đứng sau phụ âm [w] đổi sang âm /ɜː/',
    examples: [
      { word: 'work', ipa: '/wɜːk/' },
      { word: 'world', ipa: '/wɜːld/' },
      { word: 'worth', ipa: '/wɜːθ/' },
    ],
  },
  {
    id: 'pa-or',
    pattern: 'PA khác + [or]',
    sound: '/ɔː/',
    rule: '[or] KHÔNG đứng sau [w] đọc dài thành /ɔː/',
    examples: [
      { word: 'importance', ipa: '/ɪmˈpɔː.təns/' },
      { word: 'memorial', ipa: '/məˈmɔː.ri.əl/' },
      { word: 'explore', ipa: '/ɪkˈsplɔː/' },
    ],
  },
  {
    id: 'o-pa-ia',
    pattern: '[o] + 1 PA (≠ R) + [ia]',
    sound: '/əʊ/',
    rule: 'Sau [o] không phải [r] mà là 1 phụ âm khác + [ia] → [o] đọc /əʊ/',
    examples: [
      { word: 'testimonial', ipa: '/ˌtes.tɪˈməʊ.ni.əl/' },
      { word: 'ceremonial', ipa: '/ˌse.rɪˈməʊ.ni.əl/' },
      { word: 'colonial', ipa: '/kəˈləʊ.ni.əl/' },
    ],
  },
  {
    id: 'ir-dual',
    pattern: '[ir] + PA vs [ir] + NA',
    sound: '/ɜː/ vs /aɪə/',
    rule: '[ir] + phụ âm / cuối từ → /ɜː/; [ir] + nguyên âm → /aɪə/',
    examples: [
      { word: 'encircle', ipa: '/ɪnˈsɜː.kəl/' },
      { word: 'enquire', ipa: '/ɪnˈkwaɪə/' },
      { word: 'environ', ipa: '/ɪnˈvaɪə.rən/' },
    ],
  },
];

export const P432_452_RAPID_QUIZ: RapidQuiz432[] = [
  {
    id: 'q432-1',
    word: 'encircle',
    ipa: '/ɪnˈsɜː.kəl/',
    question: 'Trong từ "encircle" (Bài 130), hai chữ [c] lần lượt đọc là gì?',
    options: ['/s/ rồi /k/', '/k/ rồi /s/', 'Cả hai đều /s/', 'Cả hai đều /k/'],
    correct: '/s/ rồi /k/',
    explain: 'Chữ [c] đầu đứng trước [i] ([cir]) nên đọc /s/; chữ [c] sau đứng trước [l] ([cle]) nên đọc /k/.',
  },
  {
    id: 'q432-2',
    word: 'environ',
    ipa: '/ɪnˈvaɪə.rən/',
    question: 'Âm [ir] trong "environ" (Trang 432) đọc thành âm nào?',
    options: ['/aɪə/', '/ɜː/', '/ɪə/', '/eə/'],
    correct: '/aɪə/',
    explain: 'Từ 3 âm tiết có tiền tố [en] nhấn âm 2 [vir]; sau [ir] là nguyên âm [o] nên [ir] đọc /aɪə/.',
  },
  {
    id: 'q432-3',
    word: 'emergence',
    ipa: '/ɪˈmɜː.dʒəns/',
    question: 'Vì sao "emergence" nhấn ở [mer], còn "intelligence" lại nhấn ở [te]?',
    options: [
      'emergence có 2 PA (rg) trước [ence], intelligence chỉ có 1 PA (g)',
      'Vì emergence có 3 âm tiết còn intelligence có 4 âm tiết',
      'Vì cả hai là từ ngoại lệ cần học thuộc',
      'Vì chữ [m] luôn nhận trọng âm',
    ],
    correct: 'emergence có 2 PA (rg) trước [ence], intelligence chỉ có 1 PA (g)',
    explain: 'Quy luật [ent, ence]: trước đuôi có 2 PA → nhấn ngay trước nó; có 1 PA → nhấn cách đuôi 1 âm tiết.',
  },
  {
    id: 'q432-4',
    word: 'deterrence',
    ipa: '/dɪˈte.rəns/',
    question: 'Cụm [er] nhấn trọng âm trong "deterrence" (Trang 438) đọc thành âm nào?',
    options: ['/e/', '/ɜː/', '/ɪə/', '/ə/'],
    correct: '/e/',
    explain: 'Cẩn thận bẫy [rr] kép! Sau [er] lại là chữ [r] nữa nên không đọc /ɜː/, mà đọc /e/ → /dɪˈte.rəns/.',
  },
  {
    id: 'q432-5',
    word: 'importance',
    ipa: '/ɪmˈpɔː.təns/',
    question: 'Theo quy luật Phần XI, khi nào [or] nhấn trọng âm đọc thành /ɔː/?',
    options: [
      'Khi [or] KHÔNG đứng sau phụ âm [w]',
      'Khi [or] đứng ngay sau phụ âm [w]',
      'Chỉ khi [or] đứng ở đầu từ',
      'Khi sau [or] là nguyên âm [a]',
    ],
    correct: 'Khi [or] KHÔNG đứng sau phụ âm [w]',
    explain: 'Phần XI: [w] + [or] → /ɜː/ (work, world); đứng sau mọi phụ âm khác (hoặc đầu từ) → /ɔː/.',
  },
  {
    id: 'q432-6',
    word: 'memorial vs testimonial',
    ipa: '/məˈmɔː.ri.əl/ vs /ˌtes.tɪˈməʊ.ni.əl/',
    question: 'Cả hai từ đều có [o] đi với [ia], vì sao "memorial" đọc /ɔː/ còn "testimonial" đọc /əʊ/?',
    options: [
      'Sau [o] của memorial là [r] ([or]→/ɔː/), còn testimonial là [n] (≠ R → /əʊ/)',
      'Vì testimonial dài hơn nên đọc /əʊ/',
      'Vì memorial có tiền tố [me]',
      'Do giọng Anh-Anh và Anh-Mỹ khác nhau',
    ],
    correct: 'Sau [o] của memorial là [r] ([or]→/ɔː/), còn testimonial là [n] (≠ R → /əʊ/)',
    explain: 'Ghi nhớ vàng Trang 444: Luôn kiểm tra sau [o] có phải phụ âm [r] hay không trước khi áp dụng quy luật.',
  },
  {
    id: 'q432-7',
    word: 'torturous',
    ipa: '/ˈtɔː.tʃə.rəs/',
    question: 'Trong "torturous" (Bài 134), chữ [t] đầu và chữ [t] thứ hai đọc lần lượt là gì?',
    options: ['/t/ rồi /tʃ/', '/tʃ/ rồi /t/', 'Cả hai đều /t/', '/t/ rồi /ʃ/'],
    correct: '/t/ rồi /tʃ/',
    explain: '[tor] nhấn trọng âm nên [t] giữ /t/; còn [tu] thuộc âm không nhấn nên [t] biến đổi thành /tʃ/.',
  },
  {
    id: 'q432-8',
    word: 'coordinate',
    ipa: '/kəʊˈɔː.dɪ.neɪt/',
    question: 'Tiền tố [co] (nghĩa "cùng, đồng thời") trong "coordinate" đọc như thế nào?',
    options: [
      'Luôn đọc /kəʊ/ (không nhấn thì thêm dấu huyền)',
      'Đọc thành /kə/ như mọi âm [o] không nhấn',
      'Đọc thành /kɒ/ vì có chữ [c]',
      'Đọc thành /kuː/',
    ],
    correct: 'Luôn đọc /kəʊ/ (không nhấn thì thêm dấu huyền)',
    explain: 'Bài 135: Tiền tố [co] luôn giữ /kəʊ/. Không nhấn trọng âm thêm dấu huyền; nếu là trọng âm phụ thì không thêm dấu.',
  },
];
