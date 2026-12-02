// Dữ liệu chi tiết từ Trang 274 đến Trang 294 sách "Quy luật Đánh vần Tiếng Anh"
// PHẦN VI (tiếp theo): Nguyên âm [o] — Thực hành Bài 78 & Bài học 79 → Bài học 85

export interface MindmapBranch274 {
  index: string;
  label: string;
  detail: string;
  tone: 'red' | 'amber' | 'emerald' | 'purple';
}

export interface ConsonantBranch274 {
  id: string;
  num: string;
  sound: string;
  rule: string;
  examples: { word: string; ipa: string; note?: string }[];
  tone: 'red' | 'amber' | 'emerald' | 'purple';
}

export interface SimpleWord274 {
  word: string;
  ipa: string;
  table: 1 | 2;
  tag?: string;
  note?: string;
  highlight?: boolean;
}

export interface OPatternWord274 {
  word: string;
  ipa: string;
  oSound: 'ou' | 'o_short' | 'other';
  table: 1 | 2;
  stressType?: 'skip_1' | 'right_before' | 'exception';
  note?: string;
  highlight?: boolean;
}

export interface ExceptionWord274 {
  word: string;
  ipa: string;
  meaning: string;
  note: string;
}

export interface QuizItem274 {
  word: string;
  ipa: string;
  prompt: string;
  options: [string, string];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 274 · THỰC HÀNH BÀI 78: 40 TỪ [oa] → /əʊ/
// =========================================================================

export const B78_PRACTICE_WORDS: SimpleWord274[] = [
  // Bảng từ ① (Trang 274 · 20 từ 1 âm tiết [oa] → /əʊ/)
  { word: 'cloak', ipa: '/kləʊk/', table: 1, tag: '1 âm tiết' },
  { word: 'bloat', ipa: '/bləʊt/', table: 1, tag: '1 âm tiết' },
  { word: 'coach', ipa: '/kəʊtʃ/', table: 1, tag: '1 âm tiết', note: '[ch] → /tʃ/' },
  { word: 'coast', ipa: '/kəʊst/', table: 1, tag: '1 âm tiết' },
  { word: 'coal', ipa: '/kəʊl/', table: 1, tag: '1 âm tiết' },
  { word: 'boast', ipa: '/bəʊst/', table: 1, tag: '1 âm tiết' },
  { word: 'boat', ipa: '/bəʊt/', table: 1, tag: '1 âm tiết' },
  { word: 'coax', ipa: '/kəʊks/', table: 1, tag: '1 âm tiết', note: '[x] → /ks/' },
  { word: 'poach', ipa: '/pəʊtʃ/', table: 1, tag: '1 âm tiết', note: '[ch] → /tʃ/' },
  { word: 'float', ipa: '/fləʊt/', table: 1, tag: '1 âm tiết' },
  { word: 'foal', ipa: '/fəʊl/', table: 1, tag: '1 âm tiết' },
  { word: 'croak', ipa: '/krəʊk/', table: 1, tag: '1 âm tiết' },
  { word: 'roach', ipa: '/rəʊtʃ/', table: 1, tag: '1 âm tiết', note: '[ch] → /tʃ/' },
  { word: 'stoat', ipa: '/stəʊt/', table: 1, tag: '1 âm tiết' },
  { word: 'goat', ipa: '/ɡəʊt/', table: 1, tag: '1 âm tiết' },
  { word: 'foam', ipa: '/fəʊm/', table: 1, tag: '1 âm tiết' },
  { word: 'oast', ipa: '/əʊst/', table: 1, tag: '1 âm tiết' },
  { word: 'oath', ipa: '/əʊθ/', table: 1, tag: '1 âm tiết', note: '[th] → /θ/' },
  { word: 'loan', ipa: '/ləʊn/', table: 1, tag: '1 âm tiết' },
  { word: 'load', ipa: '/ləʊd/', table: 1, tag: '1 âm tiết' },

  // Bảng từ ② (Trang 274 · 20 từ 1 → 4 âm tiết [oa] → /əʊ/)
  { word: 'goal', ipa: '/ɡəʊl/', table: 2, tag: '1 âm tiết' },
  { word: 'loaf', ipa: '/ləʊf/', table: 2, tag: '1 âm tiết' },
  { word: 'throat', ipa: '/θrəʊt/', table: 2, tag: '1 âm tiết', note: '[th] → /θ/' },
  { word: 'afloat', ipa: '/əˈfləʊt/', table: 2, tag: '2 âm tiết', note: '[a] đầu → /ə/' },
  { word: 'approach', ipa: '/əˈprəʊtʃ/', table: 2, tag: '2 âm tiết', note: '[a] đầu → /ə/' },
  { word: 'coastal', ipa: '/ˈkəʊs.təl/', table: 2, tag: '2 âm tiết', note: '[al] không nhấn → /əl/' },
  { word: 'coastline', ipa: '/ˈkəʊst.laɪn/', table: 2, tag: 'Từ ghép', note: 'line → /laɪn/' },
  { word: 'encroach', ipa: '/ɪnˈkrəʊtʃ/', table: 2, tag: '2 âm tiết', note: '[en] → /ɪn/' },
  { word: 'foamy', ipa: '/ˈfəʊ.mi/', table: 2, tag: '2 âm tiết', note: '[y] cuối → /i/' },
  { word: 'bemoan', ipa: '/bɪˈməʊn/', table: 2, tag: '2 âm tiết', note: '[be] không nhấn → /bɪ/' },
  { word: 'reproach', ipa: '/rɪˈprəʊtʃ/', table: 2, tag: '2 âm tiết', note: '[re] không nhấn → /rɪ/' },
  { word: 'floating', ipa: '/ˈfləʊ.tɪŋ/', table: 2, tag: '2 âm tiết', note: '[ing] → /ɪŋ/' },
  { word: 'encroaching', ipa: '/ɪnˈkrəʊ.tʃɪŋ/', table: 2, tag: '3 âm tiết', note: '[en]→/ɪn/ · [ing]→/ɪŋ/' },
  { word: 'approaching', ipa: '/əˈprəʊ.tʃɪŋ/', table: 2, tag: '3 âm tiết', note: '[a]→/ə/ · [ing]→/ɪŋ/' },
  {
    word: 'coalition',
    ipa: '/ˌkəʊ.əˈlɪ.ʃən/',
    table: 2,
    tag: 'Tách [o.a]',
    highlight: true,
    note: '[o] & [a] tách 2 âm tiết! Trọng âm trước [io]',
  },
  { word: 'approachable', ipa: '/əˈprəʊ.tʃə.bl/', table: 2, tag: '4 âm tiết', note: '[able] → /ə.bl/' },
  { word: 'loadable', ipa: '/ˈləʊ.də.bl/', table: 2, tag: '3 âm tiết', note: '[able] → /ə.bl/' },
  {
    word: 'Croatian',
    ipa: '/krəʊˈeɪ.ʃən/',
    table: 2,
    tag: 'Tách [o.a]',
    highlight: true,
    note: '[o] & [a] tách 2 âm tiết! Nhấn [a] trước [ia]',
  },
  { word: 'bemoaning', ipa: '/bɪˈməʊ.nɪŋ/', table: 2, tag: '3 âm tiết', note: '[be]→/bɪ/ · [ing]→/ɪŋ/' },
  { word: 'reproaching', ipa: '/rɪˈprəʊ.tʃɪŋ/', table: 2, tag: '3 âm tiết', note: '[re]→/rɪ/ · [ing]→/ɪŋ/' },
];

// =========================================================================
// CHẶNG 2 · TRANG 275 – 277 · BÀI 79: Cambodia – Colombia ([ia, ie, io, iu])
// =========================================================================

export const B79_IA_IE_IO_IU_BRANCHES: ConsonantBranch274[] = [
  {
    id: 'sgct',
    num: '1',
    sound: '/ə/',
    rule: '[s, g, c, t] + [ia, ie, io] → cụm nguyên âm rút gọn thành /ə/',
    examples: [
      { word: 'social', ipa: '/ˈsəʊ.ʃəl/', note: '[c]+[ia] → /ʃə/' },
      { word: 'emotion', ipa: '/ɪˈməʊ.ʃən/', note: '[t]+[io] → /ʃə/' },
      { word: 'erosion', ipa: '/ɪˈrəʊ.ʒən/', note: 'NA+[s]+[io] → /ʒə/' },
    ],
    tone: 'red',
  },
  {
    id: 'other_cons',
    num: '2',
    sound: '/i.ə/',
    rule: 'Phụ âm KHÁC [s, g, c, t] + [ia, ie, io] → đọc tách rõ 2 nhịp /i.ə/',
    examples: [
      { word: 'Cambodia', ipa: '/kæmˈbəʊ.di.ə/', note: '[d]+[ia] → /di.ə/' },
      { word: 'Colombia', ipa: '/kəˈlɒm.bi.ə/', note: '[b]+[ia] → /bi.ə/' },
      { word: 'colonial', ipa: '/kəˈləʊ.ni.əl/', note: '[n]+[ia] → /ni.ə/' },
    ],
    tone: 'amber',
  },
  {
    id: 'iu_always',
    num: '3',
    sound: '/i.ə/',
    rule: '[iu] KHÔNG cần quan tâm phụ âm đứng trước — LUÔN đọc là /i.ə/',
    examples: [
      { word: 'podium', ipa: '/ˈpəʊ.di.əm/', note: '[dium] → /di.əm/' },
      { word: 'sodium', ipa: '/ˈsəʊ.di.əm/', note: '[dium] → /di.əm/' },
      { word: 'strontium', ipa: '/ˈstrɒn.ti.əm/', note: 'kể cả sau [t] vẫn /ti.əm/!' },
    ],
    tone: 'emerald',
  },
];

export const B79_MINDMAP: MindmapBranch274[] = [
  {
    index: '1',
    label: 'Trọng âm',
    detail: "Từ có [ia, ien, io, iu] → trọng âm (') rơi ngay vào nguyên âm trước nó",
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o]',
    detail: '[o]+1 PA (trừ R)+[ia] → /əʊ/ (Cambodia); 2 PA → /ɒ/ (Colombia)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [ia]',
    detail: '[ia] không đứng sau [s, g, c, t] → đọc tách 2 nhịp /i.ə/ ([dia]→/di.ə/)',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Âm [c]',
    detail: '[c] đứng trước [a, o] → đọc là /k/',
    tone: 'purple',
  },
];

export const B79_PRACTICE_WORDS: OPatternWord274[] = [
  // Bảng từ ① (Trang 277 · 20 từ)
  { word: 'asocial', ipa: '/əˈsəʊ.ʃəl/', oSound: 'ou', table: 1, note: '[c]+[ia] → /ʃə/' },
  { word: 'associate', ipa: '/əˈsəʊ.ʃɪ.eɪt/', oSound: 'ou', table: 1, note: 'Động từ → /eɪt/' },
  { word: 'colloquial', ipa: '/kəˈləʊ.kwɪ.əl/', oSound: 'ou', table: 1, note: '[qu] → /kw/' },
  { word: 'sociable', ipa: '/ˈsəʊ.ʃə.bl/', oSound: 'ou', table: 1, note: '[c]+[ia] → /ʃə/' },
  { word: 'colonial', ipa: '/kəˈləʊ.ni.əl/', oSound: 'ou', table: 1, note: '[n]+[ia] → /ni.ə/' },
  { word: 'parochial', ipa: '/pəˈrəʊ.ki.əl/', oSound: 'ou', table: 1, note: '[ch] → /k/' },
  { word: 'dissociate', ipa: '/dɪˈsəʊ.ʃɪ.eɪt/', oSound: 'ou', table: 1, note: '[c]+[ia] → /ʃɪ/' },
  { word: 'socialist', ipa: '/ˈsəʊ.ʃə.lɪst/', oSound: 'ou', table: 1, note: '[c]+[ia] → /ʃə/' },
  { word: 'podia', ipa: '/ˈpəʊ.dɪ.ə/', oSound: 'ou', table: 1 },
  { word: 'foliate', ipa: '/ˈfəʊ.lɪ.ət/', oSound: 'ou', table: 1 },
  { word: 'phobia', ipa: '/ˈfəʊ.bɪ.ə/', oSound: 'ou', table: 1, note: '[ph] → /f/' },
  { word: 'foliage', ipa: '/ˈfəʊ.lɪ.ɪdʒ/', oSound: 'ou', table: 1, note: '[age] → /ɪdʒ/' },
  { word: 'socialise', ipa: '/ˈsəʊ.ʃə.laɪz/', oSound: 'ou', table: 1, note: '[ise] → /aɪz/' },
  { word: 'Estonia', ipa: '/eˈstəʊ.nɪ.ə/', oSound: 'ou', table: 1 },
  { word: 'Ethiopia', ipa: '/ˌiːθɪˈəʊ.pɪ.ə/', oSound: 'ou', table: 1, highlight: true, note: 'Trọng âm phụ (,) ở [E]' },
  { word: 'jovial', ipa: '/ˈdʒəʊ.vi.əl/', oSound: 'ou', table: 1 },
  { word: 'negotiate', ipa: '/nɪˈɡəʊ.ʃɪ.eɪt/', oSound: 'ou', table: 1, note: '[t]+[ia] → /ʃ/' },
  { word: 'joviality', ipa: '/ˌdʒəʊ.vɪˈæ.lɪ.ti/', oSound: 'ou', table: 1, highlight: true, note: 'Cách [ty] 1 âm → [a]' },
  { word: 'jovian', ipa: '/ˈdʒəʊ.vɪ.ən/', oSound: 'ou', table: 1 },
  { word: 'social', ipa: '/ˈsəʊ.ʃəl/', oSound: 'ou', table: 1, note: '[c]+[ia] → /ʃə/' },

  // Bảng từ ② (Trang 277 · 15 từ dài + trọng âm phụ)
  { word: 'negotiation', ipa: '/nɪˌɡəʊ.ʃɪˈeɪ.ʃən/', oSound: 'ou', table: 2, note: 'Nhấn [a] trước [io]' },
  { word: 'magnolia', ipa: '/mæɡˈnəʊ.li.ə/', oSound: 'ou', table: 2 },
  { word: 'matrimonial', ipa: '/ˌmæ.trɪˈməʊ.ni.əl/', oSound: 'ou', table: 2, note: 'Phụ (,) ở [ma]' },
  { word: 'melancholia', ipa: '/ˌme.lənˈkəʊ.li.ə/', oSound: 'ou', table: 2, note: '[ch] → /k/' },
  { word: 'microbial', ipa: '/maɪˈkrəʊ.bɪ.əl/', oSound: 'ou', table: 2, highlight: true, note: '[icr] → /maɪ/ (huyền)' },
  { word: 'monomial', ipa: '/mɒˈnəʊ.mɪ.əl/', oSound: 'ou', table: 2 },
  { word: 'draconian', ipa: '/dreɪˈkəʊ.ni.ən/', oSound: 'ou', table: 2 },
  { word: 'pneumonia', ipa: '/njuːˈməʊ.ni.ə/', oSound: 'ou', table: 2, highlight: true, note: '[p] đầu câm!' },
  { word: 'ceremonial', ipa: '/ˌse.rəˈməʊ.ni.əl/', oSound: 'ou', table: 2, note: '[c]+e → /s/' },
  { word: 'polynomial', ipa: '/ˌpɒ.lɪˈnəʊ.mi.əl/', oSound: 'ou', table: 2, note: 'Phụ (,) /ɒ/ · Chính (\') /əʊ/' },
  { word: 'testimonial', ipa: '/ˌtes.təˈməʊ.ni.əl/', oSound: 'ou', table: 2 },
  { word: 'confidential', ipa: '/ˌkɒn.fɪˈden.ʃəl/', oSound: 'o_short', table: 2, highlight: true, note: 'Phụ (,) [con]→/ɒ/ · Chính [den]' },
  { word: 'socialistic', ipa: '/ˌsəʊ.ʃəˈlɪs.tɪk/', oSound: 'ou', table: 2, note: 'Nhấn ngay trước [ic]' },
  { word: 'providential', ipa: '/ˌprɒ.vɪˈden.ʃəl/', oSound: 'o_short', table: 2, highlight: true, note: 'Phụ (,) [pro]→/ɒ/ · Chính [den]' },
  { word: 'consequential', ipa: '/ˌkɒn.sɪˈkwen.ʃəl/', oSound: 'o_short', table: 2, highlight: true, note: 'Phụ (,) [con]→/ɒ/ · [qu]→/kw/' },
];

// =========================================================================
// CHẶNG 3 · TRANG 278 – 280 · BÀI 80: emotion – adoption ([io])
// =========================================================================

export const B80_MINDMAP: MindmapBranch274[] = [
  {
    index: '1',
    label: 'Trọng âm',
    detail: "Quy luật dấu hiệu [io] → trọng âm (') rơi ngay trước [io] ([mo] / [dop])",
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o]',
    detail: '[o]+1 PA (trừ R)+[io] → /əʊ/ (emotion); 2 PA → /ɒ/ (adoption)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [io]',
    detail: '[io] đứng sau [s, g, c, t] → đọc /ə/ ([tion] → /ʃən/); sau PA khác → /i.ə/',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Âm [t] & đầu từ',
    detail: '[t]+[io] → /ʃ/; [e] không nhấn → /ɪ/ (emotion); [a] không nhấn → /ə/ (adoption)',
    tone: 'purple',
  },
];

export const B80_PRACTICE_WORDS: OPatternWord274[] = [
  // Bảng từ ① (Trang 280 · 20 từ)
  { word: 'commotion', ipa: '/kəˈməʊ.ʃən/', oSound: 'ou', table: 1 },
  { word: 'option', ipa: '/ˈɒp.ʃən/', oSound: 'o_short', table: 1, note: '2 PA [pt]+[io] → /ɒ/' },
  { word: 'copious', ipa: '/ˈkəʊ.pi.əs/', oSound: 'ou', table: 1, note: '[p]+[io] → /pi.ə/' },
  { word: 'corrosion', ipa: '/kəˈrəʊ.ʒən/', oSound: 'ou', table: 1, note: 'NA+[s]+[io] → /ʒə/' },
  { word: 'devotion', ipa: '/dɪˈvəʊ.ʃən/', oSound: 'ou', table: 1 },
  { word: 'devotional', ipa: '/dɪˈvəʊ.ʃə.nl/', oSound: 'ou', table: 1 },
  { word: 'emotion', ipa: '/ɪˈməʊ.ʃən/', oSound: 'ou', table: 1, highlight: true, note: 'Từ mẫu /əʊ/' },
  { word: 'emotional', ipa: '/ɪˈməʊ.ʃə.nl/', oSound: 'ou', table: 1 },
  { word: 'erosion', ipa: '/ɪˈrəʊ.ʒən/', oSound: 'ou', table: 1, note: 'NA+[s]+[io] → /ʒə/' },
  { word: 'explosion', ipa: '/ɪkˈspləʊ.ʒən/', oSound: 'ou', table: 1, note: 'NA+[s]+[io] → /ʒə/' },
  { word: 'felonious', ipa: '/fɪˈləʊ.ni.əs/', oSound: 'ou', table: 1, note: '[n]+[io] → /ni.ə/' },
  { word: 'ferocious', ipa: '/fəˈrəʊ.ʃəs/', oSound: 'ou', table: 1, note: '[c]+[io] → /ʃə/' },
  { word: 'folio', ipa: '/ˈfəʊ.lɪ.əʊ/', oSound: 'ou', table: 1, note: '[o] cuối → /əʊ/' },
  { word: 'optional', ipa: '/ˈɒp.ʃə.nl/', oSound: 'o_short', table: 1, note: '2 PA [pt]+[io] → /ɒ/' },
  { word: 'lotion', ipa: '/ˈləʊ.ʃən/', oSound: 'ou', table: 1 },
  { word: 'melodious', ipa: '/məˈləʊ.di.əs/', oSound: 'ou', table: 1, note: '[d]+[io] → /di.ə/' },
  { word: 'motion', ipa: '/ˈməʊ.ʃən/', oSound: 'ou', table: 1 },
  { word: 'motional', ipa: '/ˈməʊ.ʃə.nl/', oSound: 'ou', table: 1 },
  { word: 'notion', ipa: '/ˈnəʊ.ʃən/', oSound: 'ou', table: 1 },
  { word: 'notional', ipa: '/ˈnəʊ.ʃə.nl/', oSound: 'ou', table: 1 },

  // Bảng từ ② (Trang 280 · 20 từ trộn /əʊ/ vs /ɒ/ + trọng âm phụ)
  { word: 'precocious', ipa: '/prɪˈkəʊ.ʃəs/', oSound: 'ou', table: 2, note: '[c]+[io] → /ʃə/' },
  { word: 'promotion', ipa: '/prəˈməʊ.ʃən/', oSound: 'ou', table: 2 },
  { word: 'proposition', ipa: '/ˌprɒ.pəˈzɪ.ʃən/', oSound: 'o_short', table: 2, note: 'Phụ (,) [pro] → /ɒ/' },
  { word: 'population', ipa: '/ˌpɒ.pjʊˈleɪ.ʃən/', oSound: 'o_short', table: 2, note: 'Phụ (,) [po] → /ɒ/' },
  { word: 'adoption', ipa: '/əˈdɒp.ʃən/', oSound: 'o_short', table: 2, highlight: true, note: 'Từ mẫu /ɒ/ (2 PA [pt])' },
  { word: 'concoction', ipa: '/kənˈkɒk.ʃən/', oSound: 'o_short', table: 2, note: '2 PA [ct] → /ɒ/' },
  { word: 'conscious', ipa: '/ˈkɒn.ʃəs/', oSound: 'o_short', table: 2, note: '2 PA [nsc] → /ɒ/' },
  { word: 'noxious', ipa: '/ˈnɒk.ʃəs/', oSound: 'o_short', table: 2, highlight: true, note: '[x] = /kʃ/ (2 âm) → /ɒ/' },
  { word: 'obnoxious', ipa: '/əbˈnɒk.ʃəs/', oSound: 'o_short', table: 2, note: '[x]+[io] → /kʃə/' },
  { word: 'obvious', ipa: '/ˈɒb.vɪ.əs/', oSound: 'o_short', table: 2, note: '2 PA [bv] → /ɒ/' },
  { word: 'subconscious', ipa: '/səbˈkɒn.ʃəs/', oSound: 'o_short', table: 2, note: '2 PA [nsc] → /ɒ/' },
  { word: 'toleration', ipa: '/ˌtɒ.ləˈreɪ.ʃən/', oSound: 'o_short', table: 2, note: 'Phụ (,) [to] → /ɒ/' },
  { word: 'odious', ipa: '/ˈəʊ.di.əs/', oSound: 'ou', table: 2, note: '[o]+1 PA [d]+[io] → /əʊ/' },
  { word: 'polio', ipa: '/ˈpəʊ.lɪ.əʊ/', oSound: 'ou', table: 2 },
  { word: 'portfolio', ipa: '/pɔːtˈfəʊ.li.əʊ/', oSound: 'ou', table: 2 },
  { word: 'potion', ipa: '/ˈpəʊ.ʃən/', oSound: 'ou', table: 2 },
  { word: 'imbroglio', ipa: '/ɪmˈbrəʊ.lɪ.əʊ/', oSound: 'ou', table: 2, highlight: true, note: 'Gốc Ý: [g] câm → /ˈbrəʊ.lɪ.əʊ/' },
  { word: 'commodious', ipa: '/kəˈməʊ.di.əs/', oSound: 'ou', table: 2 },
  { word: 'provocation', ipa: '/ˌprɒ.vəˈkeɪ.ʃn/', oSound: 'o_short', table: 2, note: 'Phụ (,) [pro] → /ɒ/' },
  { word: 'profanation', ipa: '/ˌprɒ.fəˈneɪ.ʃən/', oSound: 'o_short', table: 2, note: 'Phụ (,) [pro] → /ɒ/' },
];

// =========================================================================
// CHẶNG 4 · TRANG 281 – 283 · BÀI 81: podium – monosodium ([iu] → /i.ə/)
// =========================================================================

export const B81_MINDMAP: MindmapBranch274[] = [
  {
    index: '1',
    label: 'Trọng âm',
    detail: "Quy luật dấu hiệu [iu] → trọng âm chính (') ngay trước [iu]; từ dài có phụ (,) cách 1 âm",
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o]',
    detail: '[o]+1 PA (trừ R)+[iu] → /əʊ/ (podium, -sodium); trọng âm phụ [mo] → /ɒ/',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [iu]',
    detail: 'Cực dễ: KHÔNG cần xét phụ âm trước — [iu] LUÔN đọc /i.ə/ ([dium] → /di.əm/)',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Phụ âm [p, m]',
    detail: 'Phụ âm [p, m] giữ nguyên cách đọc /p/, /m/',
    tone: 'purple',
  },
];

export const B81_PRACTICE_WORDS: OPatternWord274[] = [
  // Bảng từ ① (Trang 283 · 18 từ đuôi [iu])
  { word: 'chromium', ipa: '/ˈkrəʊ.mi.əm/', oSound: 'ou', table: 1, note: '[ch] → /k/' },
  { word: 'encomium', ipa: '/ɪnˈkəʊ.mi.əm/', oSound: 'ou', table: 1, note: '[en] → /ɪn/' },
  { word: 'odium', ipa: '/ˈəʊ.di.əm/', oSound: 'ou', table: 1 },
  { word: 'ammonium', ipa: '/əˈməʊ.ni.əm/', oSound: 'ou', table: 1 },
  { word: 'harmonium', ipa: '/hɑːˈməʊ.ni.əm/', oSound: 'ou', table: 1 },
  { word: 'opium', ipa: '/ˈəʊ.pi.əm/', oSound: 'ou', table: 1 },
  { word: 'opprobrium', ipa: '/əˈprəʊ.brɪ.əm/', oSound: 'ou', table: 1, highlight: true, note: 'Cụm [br]+[iu] vẫn đọc /əʊ/' },
  { word: 'pandemonium', ipa: '/ˌpæn.dəˈməʊ.ni.əm/', oSound: 'ou', table: 1, note: 'Phụ (,) ở [pan]' },
  { word: 'plutonium', ipa: '/pluːˈtəʊ.ni.əm/', oSound: 'ou', table: 1 },
  { word: 'podium', ipa: '/ˈpəʊ.dɪ.əm/', oSound: 'ou', table: 1, highlight: true, note: 'Từ mẫu Bài 81' },
  { word: 'polonium', ipa: '/pəˈləʊ.nɪ.əm/', oSound: 'ou', table: 1 },
  { word: 'rhodium', ipa: '/ˈrəʊ.di.əm/', oSound: 'ou', table: 1, note: '[h] câm' },
  { word: 'sodium', ipa: '/ˈsəʊ.di.əm/', oSound: 'ou', table: 1 },
  { word: 'symposium', ipa: '/sɪmˈpəʊ.zi.əm/', oSound: 'ou', table: 1, note: '[s] giữa 2 NA → /z/' },
  { word: 'osmium', ipa: '/ˈɒz.mɪ.əm/', oSound: 'o_short', table: 1, highlight: true, note: '2 PA [sm]+[iu] → /ɒ/' },
  { word: 'strontium', ipa: '/ˈstrɒn.ti.əm/', oSound: 'o_short', table: 1, highlight: true, note: '2 PA [nt]→/ɒ/ · [tiu] vẫn /ti.ə/!' },
  { word: 'colloquium', ipa: '/kəˈləʊ.kwɪ.əm/', oSound: 'ou', table: 1, note: '[qu] → /kw/' },
  { word: 'mobius', ipa: '/ˈməʊ.bi.əs/', oSound: 'ou', table: 1 },

  // Bảng từ ② (Trang 283 · 16 từ tổng ôn [ia, io, ing])
  { word: 'associating', ipa: '/əˈsəʊ.ʃɪ.eɪ.tɪŋ/', oSound: 'ou', table: 2, note: '[c]+[ia] → /ʃɪ/' },
  { word: 'obviate', ipa: '/ˈɒb.vɪ.eɪt/', oSound: 'o_short', table: 2, note: '2 PA [bv] → /ɒ/' },
  { word: 'obviating', ipa: '/ˈɒb.vɪ.eɪ.tɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'socialism', ipa: '/ˈsəʊ.ʃə.lɪ.zm/', oSound: 'ou', table: 2, note: '[ism] → /ɪ.zm/' },
  { word: 'Utopia', ipa: '/juːˈtəʊ.pi.ə/', oSound: 'ou', table: 2 },
  { word: 'custodian', ipa: '/kəˈstəʊ.di.ən/', oSound: 'ou', table: 2 },
  { word: 'Bosnia', ipa: '/ˈbɒz.nɪ.ə/', oSound: 'o_short', table: 2, note: '2 PA [sn] → /ɒ/' },
  { word: 'politician', ipa: '/ˌpɒ.lɪˈtɪ.ʃən/', oSound: 'o_short', table: 2, note: 'Phụ (,) [po] → /ɒ/' },
  { word: 'flopping', ipa: '/ˈflɒ.pɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [pp] → /ɒ/' },
  { word: 'flossing', ipa: '/ˈflɒ.sɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [ss] → /ɒ/' },
  { word: 'fobbing', ipa: '/ˈfɒ.bɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [bb] → /ɒ/' },
  { word: 'fogging', ipa: '/ˈfɒ.ɡɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [gg] → /ɒ/' },
  { word: 'toning', ipa: '/ˈtəʊ.nɪŋ/', oSound: 'ou', table: 2, note: '1 PA [n] → /əʊ/' },
  { word: 'zoning', ipa: '/ˈzəʊ.nɪŋ/', oSound: 'ou', table: 2, note: '1 PA [n] → /əʊ/' },
  { word: 'hosing', ipa: '/ˈhəʊ.zɪŋ/', oSound: 'ou', table: 2, note: '1 PA [s]→/z/ · /əʊ/' },
  { word: 'prosing', ipa: '/ˈprəʊ.zɪŋ/', oSound: 'ou', table: 2, note: '1 PA [s]→/z/ · /əʊ/' },
];

// =========================================================================
// CHẶNG 5 · TRANG 284 – 286 · BÀI 82: monitor – professor (Đuôi [or])
// =========================================================================

export const B82_MINDMAP: MindmapBranch274[] = [
  {
    index: '1',
    label: 'Trọng âm [or]',
    detail: 'Trước [or] có 1 PA → cách [or] 1 âm (monitor); có 2 PA → ngay trước [or] (professor); trừ [ator]',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o] / [e]',
    detail: 'monitor: [o] không thuộc luật /əʊ/ → /ɒ/; professor: [e] không thuộc /iː/ → /e/',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm giữa nhẹ',
    detail: '[ni] không nhấn → /nɪ/; [pro] không nhấn → /prə/',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Đuôi [or]',
    detail: '[or] không nhấn đọc /ə/ (một số từ như matador, corridor đọc /ɔː/ thêm dấu huyền)',
    tone: 'purple',
  },
];

export const B82_PRACTICE_WORDS: OPatternWord274[] = [
  // Bảng từ ① (Trang 286 · 23 từ duy nhất đuôi [or] — sách in lặp transistor 2 lần)
  { word: 'adaptor', ipa: '/əˈdæp.tə/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [pt] trước [or]' },
  { word: 'ambassador', ipa: '/æmˈbæ.sə.də/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [d] → cách 1 âm' },
  { word: 'attractor', ipa: '/əˈtræk.tə/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [ct] trước [or]' },
  { word: 'bachelor', ipa: '/ˈbæ.tʃə.lə/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [l] → cách 1 âm' },
  { word: 'capacitor', ipa: '/kəˈpæ.sɪ.tə/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [t] → cách 1 âm' },
  { word: 'contractor', ipa: '/kənˈtræk.tə/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [ct] trước [or]' },
  { word: 'detractor', ipa: '/dɪˈtræk.tə/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [ct] trước [or]' },
  { word: 'extractor', ipa: '/ɪkˈstræk.tə/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [ct] · [x]→/ks/' },
  { word: 'janitor', ipa: '/ˈdʒæ.nɪ.tə/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [t] → cách 1 âm' },
  { word: 'matador', ipa: '/ˈmæ.tə.dɔː/', oSound: 'other', table: 1, stressType: 'skip_1', highlight: true, note: '[or] đọc /ɔː/ (dấu huyền)' },
  { word: 'protractor', ipa: '/prəˈtræk.tə/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [ct] trước [or]' },
  { word: 'transactor', ipa: '/trænˈzæk.tə/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [ct] trước [or]' },
  { word: 'transistor', ipa: '/trænˈzɪs.tə/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [st] trước [or]' },
  { word: 'anaphor', ipa: '/ˈæ.nɪ.fə/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[ph] = 1 âm /f/ → cách 1 âm' },
  { word: 'apparitor', ipa: '/əˈpæ.rɪ.tə/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [t] → cách 1 âm' },
  {
    word: 'chancellor',
    ipa: '/ˈtʃæn.sə.lə/',
    oSound: 'other',
    table: 1,
    stressType: 'exception',
    highlight: true,
    note: 'Sách tô đỏ: 2 chữ [ll] nhưng nhấn âm 1!',
  },
  { word: 'corridor', ipa: '/ˈkɒ.rɪ.dɔː/', oSound: 'o_short', table: 1, stressType: 'skip_1', highlight: true, note: '[o]→/ɒ/ · [or]→/ɔː/ (huyền)' },
  { word: 'impostor', ipa: '/ɪmˈpɒs.tə/', oSound: 'o_short', table: 1, stressType: 'right_before', note: '2 PA [st] · [o]→/ɒ/' },
  { word: 'inhibitor', ipa: '/ɪnˈhɪ.bɪ.tə/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [t] → cách 1 âm' },
  { word: 'inquisitor', ipa: '/ɪnˈkwɪ.zɪ.tə/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[qu]→/kw/ · [s]→/z/' },
  { word: 'predictor', ipa: '/prɪˈdɪk.tə/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [ct] trước [or]' },
  { word: 'visitor', ipa: '/ˈvɪ.zɪ.tə/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [t] → cách 1 âm' },
  { word: 'solicitor', ipa: '/səˈlɪ.sɪ.tə/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[c]+i → /s/' },

  // Bảng từ ② (Trang 286 · 16 từ ôn [o]+1 PA+[e] → /əʊ/)
  { word: 'hope', ipa: '/həʊp/', oSound: 'ou', table: 2, note: '[o]+1 PA+[e]' },
  { word: 'hose', ipa: '/həʊz/', oSound: 'ou', table: 2, note: '[s] → /z/' },
  { word: 'hove', ipa: '/həʊv/', oSound: 'ou', table: 2, note: '[ove] → /əʊv/' },
  { word: 'lone', ipa: '/ləʊn/', oSound: 'ou', table: 2 },
  { word: 'spoke', ipa: '/spəʊk/', oSound: 'ou', table: 2 },
  { word: 'probe', ipa: '/prəʊb/', oSound: 'ou', table: 2 },
  { word: 'vole', ipa: '/vəʊl/', oSound: 'ou', table: 2 },
  { word: 'joke', ipa: '/dʒəʊk/', oSound: 'ou', table: 2 },
  { word: 'bloke', ipa: '/bləʊk/', oSound: 'ou', table: 2 },
  { word: 'wove', ipa: '/wəʊv/', oSound: 'ou', table: 2, note: '[ove] → /əʊv/' },
  { word: 'mode', ipa: '/məʊd/', oSound: 'ou', table: 2 },
  { word: 'rope', ipa: '/rəʊp/', oSound: 'ou', table: 2 },
  { word: 'clone', ipa: '/kləʊn/', oSound: 'ou', table: 2 },
  { word: 'broke', ipa: '/brəʊk/', oSound: 'ou', table: 2 },
  { word: 'close', ipa: '/kləʊs/', oSound: 'ou', table: 2, note: 'Tính từ → /s/' },
  { word: 'chose', ipa: '/tʃəʊz/', oSound: 'ou', table: 2, note: '[ch]→/tʃ/ · [s]→/z/' },
];

// =========================================================================
// CHẶNG 6 · TRANG 287 – 289 · BÀI 83: bankruptcy – novelty (3 âm tiết [y])
// =========================================================================

export const B83_CONSONANT_C_BRANCHES: ConsonantBranch274[] = [
  {
    id: 'c_sh',
    num: '1',
    sound: '/ʃ/',
    rule: '[c] + [ia, ie, io] → đọc là /ʃ/',
    examples: [
      { word: 'social', ipa: '/ˈsəʊ.ʃəl/', note: '[c]+[ia] → /ʃ/' },
      { word: 'ferocious', ipa: '/fəˈrəʊ.ʃəs/', note: '[c]+[io] → /ʃ/' },
    ],
    tone: 'red',
  },
  {
    id: 'c_s',
    num: '2',
    sound: '/s/',
    rule: '[c] + [e, i, y] → đọc là /s/ (vd: [cy] đọc /si/ thêm dấu huyền!)',
    examples: [
      { word: 'bankruptcy', ipa: '/ˈbæŋ.krəpt.si/', note: '[cy] → /si/' },
      { word: 'policy', ipa: '/ˈpɒ.lɪ.si/', note: '[cy] → /si/' },
      { word: 'prophecy', ipa: '/ˈprɒ.fɪ.si/', note: '[cy] → /si/' },
    ],
    tone: 'amber',
  },
  {
    id: 'c_k',
    num: '3',
    sound: '/k/',
    rule: 'Trường hợp còn lại → đọc là /k/',
    examples: [
      { word: 'cavity', ipa: '/ˈkæ.vɪ.ti/', note: '[c]+a → /k/' },
      { word: 'comity', ipa: '/ˈkɒ.mɪ.ti/', note: '[c]+o → /k/' },
    ],
    tone: 'emerald',
  },
  {
    id: 'c_ch',
    num: '4',
    sound: '/tʃ/',
    rule: 'Một số từ gốc Ý → đọc là /tʃ/',
    examples: [
      { word: 'cello', ipa: '/ˈtʃe.ləʊ/', note: 'Từ gốc Ý' },
      { word: 'concerto', ipa: '/kənˈtʃɜː.təʊ/', note: '[c]+e gốc Ý → /tʃ/' },
    ],
    tone: 'purple',
  },
];

export const B83_MINDMAP: MindmapBranch274[] = [
  {
    index: '1',
    label: 'Trọng âm [y]',
    detail: 'Từ 3 âm tiết có [y] ở cuối → trọng âm rơi ngay âm đầu tiên (bankruptcy, novelty)',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [a] / [o]',
    detail: 'bankruptcy: [a]→/æ/; novelty: [o]→/ɒ/; âm giữa [u, e] không nhấn → /ə/',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [n] trước [k]',
    detail: '[n] đứng trước /k/ đọc thành /ŋ/ ([bank] → /ˈbæŋk/)',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Đuôi [cy] / [y]',
    detail: '[c]+[y] → /si/ (dấu huyền). Lưu ý riêng [fy, py] thì [y] đọc /aɪ/!',
    tone: 'purple',
  },
];

export const B83_PRACTICE_WORDS: OPatternWord274[] = [
  // Bảng từ ① (Trang 289 · 32 từ 3 âm tiết tận cùng [y])
  { word: 'amity', ipa: '/ˈæ.mɪ.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'amnesty', ipa: '/ˈæm.nɪs.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'carroty', ipa: '/ˈkæ.rə.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'cavity', ipa: '/ˈkæ.vɪ.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'charity', ipa: '/ˈtʃæ.rɪ.ti/', oSound: 'other', table: 1, note: '[ch] → /tʃ/' },
  { word: 'chastity', ipa: '/ˈtʃæs.tɪ.ti/', oSound: 'other', table: 1, note: '[ch] → /tʃ/' },
  { word: 'clarity', ipa: '/ˈklæ.rɪ.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'faculty', ipa: '/ˈfæ.kəl.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'gravity', ipa: '/ˈɡræ.vɪ.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'laxity', ipa: '/ˈlæk.sɪ.ti/', oSound: 'other', table: 1, note: '[x] → /ks/' },
  { word: 'majesty', ipa: '/ˈmæ.dʒɪs.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'parity', ipa: '/ˈpæ.rɪ.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'sacristy', ipa: '/ˈsæ.krɪs.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'sanity', ipa: '/ˈsæ.nɪ.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'sanctity', ipa: '/ˈsæŋk.tɪ.ti/', oSound: 'other', table: 1, note: '[n]+/k/ → /ŋ/' },
  { word: 'travesty', ipa: '/ˈtræ.vɪs.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'vanity', ipa: '/ˈvæ.nɪ.ti/', oSound: 'other', table: 1, note: '[a] → /æ/' },
  { word: 'captaincy', ipa: '/ˈkæp.tən.si/', oSound: 'other', table: 1, highlight: true, note: '[cy] → /si/' },
  { word: 'stagnancy', ipa: '/ˈstæɡ.nən.si/', oSound: 'other', table: 1, highlight: true, note: '[cy] → /si/' },
  { word: 'comity', ipa: '/ˈkɒ.mɪ.ti/', oSound: 'o_short', table: 1, note: '[o] → /ɒ/' },
  { word: 'crotchety', ipa: '/ˈkrɒ.tʃɪ.ti/', oSound: 'o_short', table: 1, note: '[o] → /ɒ/' },
  { word: 'honesty', ipa: '/ˈɒ.nɪ.sti/', oSound: 'o_short', table: 1, highlight: true, note: '[h] đầu câm · [o] → /ɒ/' },
  { word: 'jollity', ipa: '/ˈdʒɒ.lɪ.ti/', oSound: 'o_short', table: 1, note: '[o] → /ɒ/' },
  { word: 'modesty', ipa: '/ˈmɒ.dɪ.sti/', oSound: 'o_short', table: 1, note: '[o] → /ɒ/' },
  { word: 'oddity', ipa: '/ˈɒ.dɪ.ti/', oSound: 'o_short', table: 1, note: '[o] → /ɒ/' },
  { word: 'polity', ipa: '/ˈpɒ.lɪ.ti/', oSound: 'o_short', table: 1, note: '[o] → /ɒ/' },
  { word: 'poverty', ipa: '/ˈpɒ.və.ti/', oSound: 'o_short', table: 1, note: '[o] → /ɒ/' },
  { word: 'property', ipa: '/ˈprɒ.pə.ti/', oSound: 'o_short', table: 1, note: '[o] → /ɒ/' },
  { word: 'constancy', ipa: '/ˈkɒn.stən.si/', oSound: 'o_short', table: 1, highlight: true, note: '[o]→/ɒ/ · [cy]→/si/' },
  { word: 'policy', ipa: '/ˈpɒ.lɪ.si/', oSound: 'o_short', table: 1, highlight: true, note: '[o]→/ɒ/ · [cy]→/si/' },
  { word: 'prophecy', ipa: '/ˈprɒ.fɪ.si/', oSound: 'o_short', table: 1, highlight: true, note: '[ph]→/f/ · [cy]→/si/' },
  { word: 'solvency', ipa: '/ˈsɒl.vən.si/', oSound: 'o_short', table: 1, highlight: true, note: '[o]→/ɒ/ · [cy]→/si/' },

  // Bảng từ ② (Trang 289 · 8 từ ôn [ing] /əʊ/ vs /ɒ/)
  { word: 'joking', ipa: '/ˈdʒəʊ.kɪŋ/', oSound: 'ou', table: 2, note: '1 PA [k] → /əʊ/' },
  { word: 'loping', ipa: '/ˈləʊ.pɪŋ/', oSound: 'ou', table: 2, note: '1 PA [p] → /əʊ/' },
  { word: 'moping', ipa: '/ˈməʊ.pɪŋ/', oSound: 'ou', table: 2, note: '1 PA [p] → /əʊ/' },
  { word: 'nosing', ipa: '/ˈnəʊ.zɪŋ/', oSound: 'ou', table: 2, note: '1 PA [s]→/z/ · /əʊ/' },
  { word: 'dogging', ipa: '/ˈdɒ.ɡɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [gg] → /ɒ/' },
  { word: 'donning', ipa: '/ˈdɒ.nɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [nn] → /ɒ/' },
  { word: 'dropping', ipa: '/ˈdrɒ.pɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [pp] → /ɒ/' },
  { word: 'dotting', ipa: '/ˈdɒ.tɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [tt] → /ɒ/' },
];

// =========================================================================
// CHẶNG 7 · TRANG 290 – 292 · BÀI 84: possible – responsible (Đuôi [le] & [s])
// =========================================================================

export const B84_CONSONANT_S_BRANCHES: ConsonantBranch274[] = [
  {
    id: 's_sh',
    num: '1',
    sound: '/ʃ/',
    rule: 'Phụ âm + [s] + [u, ia, io] → đọc là /ʃ/',
    examples: [
      { word: 'tension', ipa: '/ˈten.ʃən/', note: 'PA [n]+[s]+[io] → /ʃ/' },
      { word: 'pressure', ipa: '/ˈpre.ʃə/', note: '[ss]+[u] → /ʃ/' },
    ],
    tone: 'red',
  },
  {
    id: 's_zh',
    num: '2',
    sound: '/ʒ/',
    rule: 'Nguyên âm + [s] + [u, ia, io] → đọc rung là /ʒ/',
    examples: [
      { word: 'erosion', ipa: '/ɪˈrəʊ.ʒən/', note: 'NA [o]+[s]+[io] → /ʒ/' },
      { word: 'explosion', ipa: '/ɪkˈspləʊ.ʒən/', note: 'NA [o]+[s]+[io] → /ʒ/' },
    ],
    tone: 'amber',
  },
  {
    id: 's_z',
    num: '3',
    sound: '/z/',
    rule: '[s] đứng giữa 2 nguyên âm → đọc rung là /z/',
    examples: [
      { word: 'visible', ipa: '/ˈvɪ.zə.bəl/', note: '[i]+[s]+[i] → /z/' },
      { word: 'divisible', ipa: '/dɪˈvɪ.zə.bəl/', note: '[i]+[s]+[i] → /z/' },
    ],
    tone: 'emerald',
  },
  {
    id: 's_s',
    num: '4',
    sound: '/s/',
    rule: 'Trường hợp còn lại (kể cả [ss] ghép đôi lấy 1 âm) → giữ nguyên /s/',
    examples: [
      { word: 'possible', ipa: '/ˈpɒ.sɪ.bəl/', note: '[ss] đọc 1 âm /s/' },
      { word: 'responsible', ipa: '/rɪsˈpɒn.sɪ.bəl/', note: 'Cả 2 [s] đều /s/' },
    ],
    tone: 'purple',
  },
];

export const B84_MINDMAP: MindmapBranch274[] = [
  {
    index: '1',
    label: 'Trọng âm [le]',
    detail: 'Trước [le] có 1 PA → cách [le] 1 âm (possible, responsible); 2 PA → ngay trước [le] (trừ [able])',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o]',
    detail: '[o] không thuộc quy luật /əʊ/ → đọc /ɒ/ ([po]→/ˈpɒ/, [pon]→/ˈpɒn/)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [ble]',
    detail: 'Đuôi [ble] đọc gọn thành /bəl/ (hoặc /bl/)',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Âm [ss]',
    detail: '2 phụ âm giống nhau [ss] viết phiên âm chỉ lấy 1 âm /s/',
    tone: 'purple',
  },
];

export const B84_PRACTICE_WORDS: OPatternWord274[] = [
  // Bảng từ ① (Trang 292 · 32 từ đuôi [le])
  { word: 'apostle', ipa: '/əˈpɒ.səl/', oSound: 'o_short', table: 1, stressType: 'right_before', highlight: true, note: '2 PA [st] · [t] câm!' },
  { word: 'arable', ipa: '/ˈæ.rə.bəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [b] → cách 1 âm' },
  { word: 'astraddle', ipa: '/əˈstræ.dəl/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [dd] trước [le]' },
  { word: 'belittle', ipa: '/bɪˈlɪ.təl/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [tt] trước [le]' },
  { word: 'bicycle', ipa: '/ˈbaɪ.sɪ.kəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [c] → cách 1 âm' },
  { word: 'canticle', ipa: '/ˈkæn.tɪ.kəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [c] → cách 1 âm' },
  { word: 'clavicle', ipa: '/ˈklæ.vɪ.kəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [c] → cách 1 âm' },
  { word: 'collapsible', ipa: '/kəˈlæp.sə.bəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [b] → cách 1 âm' },
  { word: 'coracle', ipa: '/ˈkɒ.rə.kəl/', oSound: 'o_short', table: 1, stressType: 'skip_1', note: '[o] → /ɒ/' },
  { word: 'dismantle', ipa: '/dɪsˈmæn.təl/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [nt] trước [le]' },
  { word: 'divisible', ipa: '/dɪˈvɪ.zə.bəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[s] giữa 2 NA → /z/' },
  { word: 'embattle', ipa: '/ɪmˈbæ.təl/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [tt] trước [le]' },
  { word: 'entangle', ipa: '/ɪnˈtæŋ.ɡəl/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [ng] · [n]+/ɡ/→/ŋ/' },
  { word: 'entitle', ipa: '/ɪnˈtaɪ.təl/', oSound: 'other', table: 1, stressType: 'right_before', highlight: true, note: 'Nhấn [ti] → /aɪ/' },
  { word: 'epistle', ipa: '/ɪˈpɪ.səl/', oSound: 'other', table: 1, stressType: 'right_before', highlight: true, note: '2 PA [st] · [t] câm!' },
  { word: 'example', ipa: '/ɪɡˈzæm.pəl/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [mp] · [x]→/ɡz/' },
  { word: 'follicle', ipa: '/ˈfɒ.lɪ.kəl/', oSound: 'o_short', table: 1, stressType: 'skip_1', note: '[o] → /ɒ/' },
  { word: 'horrible', ipa: '/ˈhɒ.rə.bəl/', oSound: 'o_short', table: 1, stressType: 'skip_1', note: '[o] → /ɒ/' },
  { word: 'immiscible', ipa: '/ɪˈmɪ.sɪ.bəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[sc]+i → /s/' },
  { word: 'intangible', ipa: '/ɪnˈtæn.dʒə.bl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[g]+i → /dʒ/' },
  { word: 'invisible', ipa: '/ɪnˈvɪ.zə.bəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[s] giữa 2 NA → /z/' },
  { word: 'miracle', ipa: '/ˈmɪ.rə.kəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '1 PA [c] → cách 1 âm' },
  { word: 'monocle', ipa: '/ˈmɒ.nə.kəl/', oSound: 'o_short', table: 1, stressType: 'skip_1', note: '[o] → /ɒ/' },
  { word: 'oracle', ipa: '/ˈɒ.rə.kəl/', oSound: 'o_short', table: 1, stressType: 'skip_1', note: '[o] → /ɒ/' },
  { word: 'permissible', ipa: '/pəˈmɪ.sə.bəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[ss] → /s/' },
  { word: 'possible', ipa: '/ˈpɒ.sə.bəl/', oSound: 'o_short', table: 1, stressType: 'skip_1', highlight: true, note: 'Từ mẫu Bài 84' },
  { word: 'preamble', ipa: '/priˈæm.bəl/', oSound: 'other', table: 1, stressType: 'right_before', note: '2 PA [mb] trước [le]' },
  { word: 'resistible', ipa: '/rɪˈzɪs.tə.bəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[s] giữa 2 NA → /z/' },
  { word: 'tangible', ipa: '/ˈtæn.dʒə.bəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[g]+i → /dʒ/' },
  { word: 'tricycle', ipa: '/ˈtraɪ.sɪ.kəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[i]+c+y → /aɪ/' },
  { word: 'visible', ipa: '/ˈvɪ.zə.bəl/', oSound: 'other', table: 1, stressType: 'skip_1', note: '[s] giữa 2 NA → /z/' },
  { word: 'voluble', ipa: '/ˈvɒ.ljʊ.bəl/', oSound: 'o_short', table: 1, stressType: 'skip_1', note: '[o] → /ɒ/' },

  // Bảng từ ② (Trang 292 · 8 từ ôn [o]+2 PA+[ing] → /ɒ/)
  { word: 'slogging', ipa: '/ˈslɒ.ɡɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [gg] → /ɒ/' },
  { word: 'sobbing', ipa: '/ˈsɒ.bɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [bb] → /ɒ/' },
  { word: 'slopping', ipa: '/ˈslɒ.pɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [pp] → /ɒ/' },
  { word: 'sloshing', ipa: '/ˈslɒ.ʃɪŋ/', oSound: 'o_short', table: 2, note: '[sh] → /ʃ/ · /ɒ/' },
  { word: 'solving', ipa: '/ˈsɒl.vɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [lv] → /ɒ/' },
  { word: 'sopping', ipa: '/ˈsɒ.pɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [pp] → /ɒ/' },
  { word: 'spotting', ipa: '/ˈspɒ.tɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [tt] → /ɒ/' },
  { word: 'stocking', ipa: '/ˈstɒ.kɪŋ/', oSound: 'o_short', table: 2, note: '2 PA [ck] → /ɒ/' },
];

// =========================================================================
// CHẶNG 8 · TRANG 293 – 294 · BÀI 85: confident – intelligent (Đuôi [ent] & [g])
// =========================================================================

export const B85_CONSONANT_G_BRANCHES: ConsonantBranch274[] = [
  {
    id: 'g_dz',
    num: '1',
    sound: '/dʒ/',
    rule: '[g] đứng trước [e, i, y] → đọc là /dʒ/',
    examples: [
      { word: 'intelligent', ipa: '/ɪnˈte.lɪ.dʒənt/', note: '[g]+e → /dʒ/' },
      { word: 'diligent', ipa: '/ˈdɪ.lɪ.dʒənt/', note: '[g]+e → /dʒ/' },
      { word: 'urgent', ipa: '/ˈɜː.dʒənt/', note: '[g]+e → /dʒ/' },
    ],
    tone: 'red',
  },
  {
    id: 'g_g',
    num: '2',
    sound: '/ɡ/',
    rule: 'Trường hợp còn lại (trước [a, o, u] hoặc phụ âm) → giữ nguyên /ɡ/',
    examples: [
      { word: 'arrogant', ipa: '/ˈæ.rə.ɡənt/', note: '[g]+a → /ɡ/' },
      { word: 'goat', ipa: '/ɡəʊt/', note: '[g]+o → /ɡ/' },
    ],
    tone: 'amber',
  },
  {
    id: 'g_exc',
    num: '3',
    sound: 'Ngoại lệ /ɡ/',
    rule: '3 từ ngoại lệ phổ biến trước [e, i] nhưng vẫn đọc /ɡ/: get, begin, forget',
    examples: [
      { word: 'get', ipa: '/ɡet/', note: 'Ngoại lệ → /ɡ/' },
      { word: 'begin', ipa: '/bɪˈɡɪn/', note: 'Ngoại lệ → /ɡ/' },
      { word: 'forget', ipa: '/fəˈɡet/', note: 'Ngoại lệ → /ɡ/' },
    ],
    tone: 'emerald',
  },
];

export const B85_MINDMAP: MindmapBranch274[] = [
  {
    index: '1',
    label: 'Trọng âm [ent]',
    detail: 'Trước [ent] có 1 PA hoặc NA → cách [ent] 1 âm (confident, intelligent); 2 PA → ngay trước [ent]',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o] / [e]',
    detail: 'confident: [o]→/ɒ/ (/ˈkɒn/); intelligent: [e]→/e/ (/ˈte/)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm giữa [fi] / [li]',
    detail: '[i] không nhấn trọng âm đọc gọn /ɪ/ (/ˈkɒn.fɪ.dənt/, /ɪnˈte.lɪ.dʒənt/)',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Đuôi [ent] & [g]',
    detail: '[ent] không nhấn đọc /ənt/; [g]+e trong intelligent đọc /dʒ/',
    tone: 'purple',
  },
];

export const B85_EXCEPTIONS: ExceptionWord274[] = [
  {
    word: 'component',
    ipa: '/kəmˈpəʊ.nənt/',
    meaning: 'thành phần, linh kiện',
    note: 'Nhấn ngay trước [ent] dù trước [ent] chỉ có 1 PA [n] · [o] → /əʊ/',
  },
  {
    word: 'deponent',
    ipa: '/dɪˈpəʊ.nənt/',
    meaning: 'người khai hữu thệ',
    note: 'Họ [-ponent] nhấn vào [po] → /ˈpəʊ.nənt/',
  },
  {
    word: 'exponent',
    ipa: '/ɪkˈspəʊ.nənt/',
    meaning: 'số mũ / người tiêu biểu',
    note: 'Họ [-ponent] nhấn vào [po] · [x] → /kˈs/',
  },
  {
    word: 'opponent',
    ipa: '/əˈpəʊ.nənt/',
    meaning: 'đối thủ',
    note: 'Họ [-ponent] nhấn vào [po] → /əˈpəʊ.nənt/',
  },
];

// =========================================================================
// BÀI KIỂM TRA NHANH 8 CÂU · TỔNG ÔN TRANG 274 – 294 (BÀI 78 → BÀI 85)
// =========================================================================

export const P274_294_RAPID_QUIZ: QuizItem274[] = [
  {
    word: 'Croatian',
    ipa: '/krəʊˈeɪ.ʃən/',
    prompt: 'Trọng âm của "Croatian" rơi vào âm nào?',
    options: ['Nhấn [a] (/ˈeɪ/) trước [ia]', 'Nhấn [oa] (/ˈkrəʊ/)'],
    correct: 'Nhấn [a] (/ˈeɪ/) trước [ia]',
    explain: 'Trang 274: Trong "Croatian" và "coalition", [o] và [a] tách thành 2 âm tiết riêng nên trọng âm theo luật [ia/io]!',
  },
  {
    word: 'Colombia',
    ipa: '/kəˈlɒm.bi.ə/',
    prompt: 'Tại sao [o] nhấn trong "Colombia" đọc /ɒ/ còn "Cambodia" đọc /əʊ/?',
    options: ['2 PA [mb] → /ɒ/ · 1 PA [d] → /əʊ/', 'Cả hai đều đọc /əʊ/'],
    correct: '2 PA [mb] → /ɒ/ · 1 PA [d] → /əʊ/',
    explain: 'Bài 79: Cambodia có [o]+1 PA [d]+[ia] → /əʊ/; Colombia có 2 PA [mb] trước [ia] → /ɒ/!',
  },
  {
    word: 'noxious',
    ipa: '/ˈnɒk.ʃəs/',
    prompt: 'Chữ [o] trong "noxious" đọc /ɒ/ hay /əʊ/?',
    options: ['/ɒ/ ([x] = 2 âm /kʃ/)', '/əʊ/ (1 chữ x)'],
    correct: '/ɒ/ ([x] = 2 âm /kʃ/)',
    explain: 'Bài 80 (Tr.280): [x] tách thành 2 phụ âm /kʃ/ trước [io] nên [o] đọc ngắn /ɒ/ (/ˈnɒk.ʃəs/).',
  },
  {
    word: 'strontium',
    ipa: '/ˈstrɒn.ti.əm/',
    prompt: 'Cụm [tiu] trong "strontium" đọc /ʃə/ hay /ti.ə/?',
    options: ['/ti.ə/ ([iu] LUÔN đọc /i.ə/)', '/ʃə/ (giống [t]+[io])'],
    correct: '/ti.ə/ ([iu] LUÔN đọc /i.ə/)',
    explain: 'Bài 81: Riêng [iu] KHÔNG biến phụ âm trước thành /ʃ/ — [iu] luôn đọc tách 2 nhịp /i.ə/!',
  },
  {
    word: 'chancellor',
    ipa: '/ˈtʃæn.sə.lə/',
    prompt: 'Từ in màu cam "chancellor" (Tr.286) nhấn âm nào?',
    options: ['Âm 1 [chan] (ngoại lệ)', 'Âm 2 [cel] (vì 2 chữ ll)'],
    correct: 'Âm 1 [chan] (ngoại lệ)',
    explain: 'Bài 82 (Tr.286): Dù viết [ll] trước [or], "chancellor" là từ ngoại lệ được sách tô đỏ nhấn âm 1 /ˈtʃæn.sə.lə/.',
  },
  {
    word: 'prophecy',
    ipa: '/ˈprɒ.fɪ.si/',
    prompt: 'Trọng âm và cách đọc đuôi [cy] trong "prophecy"?',
    options: ['Nhấn âm 1 · [cy] → /si/ (huyền)', 'Nhấn âm 2 · [cy] → /saɪ/'],
    correct: 'Nhấn âm 1 · [cy] → /si/ (huyền)',
    explain: 'Bài 83: Từ 3 âm tiết tận cùng [y] → nhấn âm 1 [pro] (/ɒ/); [c]+[y] đọc /si/ thêm dấu huyền.',
  },
  {
    word: 'apostle',
    ipa: '/əˈpɒ.səl/',
    prompt: 'Trọng âm của "apostle" và chữ [t] đọc thế nào?',
    options: ['Nhấn [po] (2 PA [st]) · [t] câm', 'Nhấn [a] · đọc rõ /t/'],
    correct: 'Nhấn [po] (2 PA [st]) · [t] câm',
    explain: 'Bài 84 (Tr.292): Trước [le] có 2 PA [st] nên nhấn ngay trước [le] là [po] (/ɒ/); cụm [stle] làm [t] bị câm!',
  },
  {
    word: 'opponent',
    ipa: '/əˈpəʊ.nənt/',
    prompt: 'Nhóm 4 ngoại lệ [-ponent] (Tr.294) nhấn âm nào & [o] đọc gì?',
    options: ['Nhấn [po] · [o] → /əʊ/', 'Nhấn [o] đầu · [o] → /ɒ/'],
    correct: 'Nhấn [po] · [o] → /əʊ/',
    explain: 'Bài 85 (Tr.294): Cả 4 từ component, deponent, exponent, opponent đều nhấn [po] và đọc /ˈpəʊ.nənt/!',
  },
];
