// Dữ liệu chi tiết từ Trang 232 đến Trang 252 sách "Quy luật Đánh vần Tiếng Anh"
// PHẦN V (tiếp theo): Nguyên âm [i] — Bài học 65 → Bài học 71

export interface MindmapBranch232 {
  index: string;
  label: string;
  detail: string;
  tone: 'red' | 'amber' | 'emerald' | 'purple';
}

export interface ConsonantBranch232 {
  id: string;
  num: string;
  sound: string;
  rule: string;
  examples: { word: string; ipa: string; note?: string }[];
  tone: 'red' | 'amber' | 'emerald' | 'purple';
}

export interface SimpleWord232 {
  word: string;
  ipa: string;
  table: 1 | 2 | 3;
  tag?: string;
  note?: string;
  highlight?: boolean;
}

export interface OusWord232 {
  word: string;
  ipa: string;
  pattern: '1_pa_or_v' | '2_pa' | 'ing_i' | 'ing_ai';
  table: 1 | 2 | 3;
  note?: string;
}

export interface ExWord232 {
  word: string;
  ipa: string;
  xSound: 'gz' | 'ks';
  vowelRule: string;
  note?: string;
}

export interface ClusterAiWord232 {
  word: string;
  ipa: string;
  cluster: 'ibr' | 'ydr' | 'icr' | 'ypr';
  toneMark: 'sac' | 'huyen' | 'ngang';
  note?: string;
}

export interface ExceptionWord232 {
  word: string;
  ipa: string;
  meaning: string;
  note: string;
}

export interface QuizItem232 {
  word: string;
  ipa: string;
  prompt: string;
  options: [string, string];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 232 – 234 · BÀI 65: exercise – standardize ([ise/ize/yse])
// =========================================================================

export const B65_MINDMAP: MindmapBranch232[] = [
  { index: '1', label: 'Trọng âm', detail: 'Đuôi [ise, ize, yse] → trọng âm cách đuôi 1 âm tiết: [e]', tone: 'red' },
  { index: '2', label: 'Âm [e]', detail: '[e] nhấn trọng âm không thuộc luật /iː/ → đọc /e/', tone: 'amber' },
  { index: '3', label: 'Âm [x]', detail: '[x] đứng sau trọng âm → đọc là /ks/', tone: 'emerald' },
  { index: '4', label: 'Âm [ise]', detail: '[i]+1 PA+[e] ⇒ [ise, ize, yse] đọc /aɪz/ (thêm dấu huyền)', tone: 'purple' },
];

export const B65_PRACTICE_WORDS: SimpleWord232[] = [
  // Bảng từ ① (Trang 234 · 24 từ [ise/yse])
  { word: 'advertise', ipa: '/ˈæd.və.taɪz/', table: 1, tag: 'Cách [ise] 1 âm' },
  { word: 'actualise', ipa: '/ˈæk.tʃu.ə.laɪz/', table: 1, tag: 'Cách [ise] 1 âm' },
  { word: 'catalyse', ipa: '/ˈkæ.tə.laɪz/', table: 1, tag: 'Đuôi [yse] → /aɪz/' },
  { word: 'politicise', ipa: '/pəˈlɪ.tɪ.saɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[c]+i → /s/' },
  { word: 'capitalise', ipa: '/kəˈpɪ.tə.laɪz/', table: 1, tag: 'Theo phiên âm sách' },
  { word: 'criticise', ipa: '/ˈkrɪ.tɪ.saɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[c]+i → /s/' },
  { word: 'digitise', ipa: '/ˈdɪ.dʒɪ.taɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[g]+i → /dʒ/' },
  { word: 'vitalise', ipa: '/ˈvaɪ.tə.laɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: 'Từ gốc vital /ˈvaɪ/' },
  { word: 'emphasise', ipa: '/ˈem.fə.saɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[ph] → /f/' },
  { word: 'empathise', ipa: '/ˈem.pə.θaɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[th] → /θ/' },
  { word: 'energise', ipa: '/ˈe.nə.dʒaɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[g]+i → /dʒ/' },
  { word: 'recognise', ipa: '/ˈre.kəɡ.naɪz/', table: 1, tag: 'Cách [ise] 1 âm' },
  { word: 'mechanise', ipa: '/ˈme.kə.naɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[ch] → /k/' },
  { word: 'memorise', ipa: '/ˈme.mə.raɪz/', table: 1, tag: 'Cách [ise] 1 âm' },
  { word: 'maximise', ipa: '/ˈmæk.sɪ.maɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[x] sau (\') → /ks/' },
  { word: 'vandalise', ipa: '/ˈvæn.də.laɪz/', table: 1, tag: 'Cách [ise] 1 âm' },
  { word: 'paralyse', ipa: '/ˈpæ.rə.laɪz/', table: 1, tag: 'Đuôi [yse] → /aɪz/' },
  { word: 'paradise', ipa: '/ˈpæ.rə.daɪs/', table: 1, tag: 'Danh từ → /aɪs/', highlight: true, note: 'Đuôi /s/ không rung!' },
  { word: 'centralise', ipa: '/ˈsen.trə.laɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[c]+e → /s/' },
  { word: 'enterprise', ipa: '/ˈen.tə.praɪz/', table: 1, tag: 'Cách [ise] 1 âm' },
  { word: 'scandalise', ipa: '/ˈskæn.də.laɪz/', table: 1, tag: 'Cách [ise] 1 âm' },
  { word: 'specialise', ipa: '/ˈspe.ʃə.laɪz/', table: 1, tag: 'Cách [ise] 1 âm', note: '[c]+ia → /ʃə/' },
  { word: 'minimise', ipa: '/ˈmɪ.nɪ.maɪz/', table: 1, tag: 'Cách [ise] 1 âm' },
  { word: 'dramatise', ipa: '/ˈdræ.mə.taɪz/', table: 1, tag: 'Cách [ise] 1 âm' },

  // Bảng từ ② (Trang 234 · 16 từ ôn [or], [ate], [ic])
  { word: 'attractor', ipa: '/əˈtræk.tə/', table: 2, tag: '2 PA trước [or]' },
  { word: 'detractor', ipa: '/dɪˈtræk.tə/', table: 2, tag: '2 PA trước [or]' },
  { word: 'protractor', ipa: '/prəˈtræk.tə/', table: 2, tag: '2 PA trước [or]' },
  { word: 'apparitor', ipa: '/əˈpæ.rɪ.tə/', table: 2, tag: '1 PA trước [or]' },
  { word: 'capacitor', ipa: '/kəˈpæ.sɪ.tə/', table: 2, tag: '1 PA trước [or]', note: '[c]+i → /s/' },
  { word: 'janitor', ipa: '/ˈdʒæ.nɪ.tə/', table: 2, tag: '1 PA trước [or]' },
  { word: 'transistor', ipa: '/trænˈzɪs.tə/', table: 2, tag: '2 PA trước [or]' },
  { word: 'transactor', ipa: '/trænˈzæk.tə/', table: 2, tag: '2 PA trước [or]' },
  { word: 'matador', ipa: '/ˈmæ.tə.dɔː/', table: 2, tag: '1 PA trước [or]' },
  { word: 'anaphor', ipa: '/ˈæ.nɪ.fə/', table: 2, tag: '1 PA [ph] trước [or]' },
  { word: 'ambassador', ipa: '/æmˈbæ.sə.də/', table: 2, tag: '1 PA trước [or]' },
  { word: 'triangulate', ipa: '/traɪˈæŋ.ɡju.leɪt/', table: 2, tag: 'Cách [ate] 1 âm', note: '[n]+/ɡ/ → /ŋ/' },
  { word: 'Atlantic', ipa: '/ətˈlæn.tɪk/', table: 2, tag: 'Ngay trước [ic]' },
  { word: 'ceramic', ipa: '/sɪˈræ.mɪk/', table: 2, tag: 'Ngay trước [ic]', note: '[c]+e → /s/' },
  { word: 'dynamic', ipa: '/daɪˈnæ.mɪk/', table: 2, tag: 'Ngay trước [ic]' },
  { word: 'graphical', ipa: '/ˈɡræ.fɪ.kəl/', table: 2, tag: 'Ngay trước [ical]', note: '[ph] → /f/' },
];

// =========================================================================
// CHẶNG 2 · TRANG 235 – 238 · BÀI 66: continuous – ridiculous ([ous])
// =========================================================================

export const B66_MINDMAP: MindmapBranch232[] = [
  { index: '1', label: 'Trọng âm', detail: 'Trước [ous] có nguyên âm [u] → nhấn cách [ous] 1 âm là [ti]', tone: 'red' },
  { index: '2', label: 'Âm [i]', detail: '[i] thuộc TH(3) (không thuộc luật /aɪ/) → đọc gọn /ɪ/', tone: 'amber' },
  { index: '3', label: 'Âm [ous]', detail: 'Đuôi [ous] không nhấn trọng âm luôn đọc nhẹ /əs/', tone: 'emerald' },
  { index: '4', label: 'Âm [con]', detail: 'Tiền tố [con] không nhấn → [o] giảm về /ə/ (/kən/)', tone: 'purple' },
];

export const B66_PRACTICE_WORDS: OusWord232[] = [
  // Bảng từ ① (Trang 237 · 24 từ)
  { word: 'infamous', ipa: '/ˈɪn.fə.məs/', pattern: '1_pa_or_v', table: 1, note: '1 PA [m] → cách 1 âm' },
  { word: 'felicitous', ipa: '/fɪˈlɪ.sɪ.təs/', pattern: '1_pa_or_v', table: 1, note: '[c]+i → /s/' },
  { word: 'frivolous', ipa: '/ˈfrɪ.və.ləs/', pattern: '1_pa_or_v', table: 1 },
  { word: 'infelicitous', ipa: '/ˌɪn.fɪˈlɪ.sɪ.təs/', pattern: '1_pa_or_v', table: 1, note: 'Có trọng âm phụ (,)' },
  { word: 'iniquitous', ipa: '/ɪˈnɪ.kwɪ.təs/', pattern: '1_pa_or_v', table: 1, note: '[qu] → /kw/' },
  { word: 'libidinous', ipa: '/lɪˈbɪ.dɪ.nəs/', pattern: '1_pa_or_v', table: 1 },
  { word: 'meticulous', ipa: '/mɪˈtɪ.kju.ləs/', pattern: '1_pa_or_v', table: 1 },
  { word: 'mischievous', ipa: '/ˈmɪs.tʃɪ.vəs/', pattern: '1_pa_or_v', table: 1, note: '[ch] → /tʃ/' },
  { word: 'litigious', ipa: '/lɪˈtɪ.dʒəs/', pattern: '1_pa_or_v', table: 1, note: '[g]+io → /dʒə/' },
  { word: 'ridiculous', ipa: '/rɪˈdɪ.kju.ləs/', pattern: '1_pa_or_v', table: 1 },
  { word: 'rigorous', ipa: '/ˈrɪ.ɡə.rəs/', pattern: '1_pa_or_v', table: 1 },
  { word: 'solicitous', ipa: '/səˈlɪ.sɪ.təs/', pattern: '1_pa_or_v', table: 1, note: '[c]+i → /s/' },
  { word: 'synchronous', ipa: '/ˈsɪŋ.krə.nəs/', pattern: '1_pa_or_v', table: 1, note: '[n]+/k/ → /ŋ/' },
  { word: 'tyrannous', ipa: '/ˈtɪ.rə.nəs/', pattern: '1_pa_or_v', table: 1, note: '[y] đọc /ɪ/' },
  { word: 'vigorous', ipa: '/ˈvɪ.ɡə.rəs/', pattern: '1_pa_or_v', table: 1 },
  { word: 'villainous', ipa: '/ˈvɪ.lə.nəs/', pattern: '1_pa_or_v', table: 1 },
  { word: 'decorous', ipa: '/ˈde.kə.rəs/', pattern: '1_pa_or_v', table: 1 },
  { word: 'horrendous', ipa: '/həˈren.dəs/', pattern: '2_pa', table: 1, note: '2 PA [nd] → ngay trước' },
  { word: 'chivalrous', ipa: '/ˈʃɪ.vəl.rəs/', pattern: '1_pa_or_v', table: 1, note: '[ch] gốc Pháp → /ʃ/' },
  { word: 'indigenous', ipa: '/ɪnˈdɪ.dʒɪ.nəs/', pattern: '1_pa_or_v', table: 1, note: '[g]+e → /dʒ/' },
  { word: 'sensuous', ipa: '/ˈsen.sju.əs/', pattern: '1_pa_or_v', table: 1, note: 'NA [u] trước [ous]' },
  { word: 'lecherous', ipa: '/ˈle.tʃə.rəs/', pattern: '1_pa_or_v', table: 1 },
  { word: 'treacherous', ipa: '/ˈtre.tʃə.rəs/', pattern: '1_pa_or_v', table: 1, note: '[ea] → /e/' },
  { word: 'tenuous', ipa: '/ˈte.nju.əs/', pattern: '1_pa_or_v', table: 1, note: 'NA [u] trước [ous]' },

  // Bảng từ ② (Trang 237–238 · 21 từ)
  { word: 'adventurous', ipa: '/ədˈven.tʃə.rəs/', pattern: '1_pa_or_v', table: 2 },
  { word: 'ambidextrous', ipa: '/ˌæm.bɪˈdeks.trəs/', pattern: '2_pa', table: 2, note: '2 PA [str] + phụ (,)' },
  { word: 'contemptuous', ipa: '/kənˈtemp.tju.əs/', pattern: '1_pa_or_v', table: 2, note: 'NA [u] trước [ous]' },
  { word: 'impetuous', ipa: '/ɪmˈpe.tju.əs/', pattern: '1_pa_or_v', table: 2, note: 'NA [u] trước [ous]' },
  { word: 'dexterous', ipa: '/ˈdeks.tə.rəs/', pattern: '1_pa_or_v', table: 2 },
  { word: 'generous', ipa: '/ˈdʒe.nə.rəs/', pattern: '1_pa_or_v', table: 2, note: '[g]+e → /dʒ/' },
  { word: 'ingenuous', ipa: '/ɪnˈdʒe.nju.əs/', pattern: '1_pa_or_v', table: 2, note: '[g]+e → /dʒ/' },
  { word: 'incredulous', ipa: '/ɪnˈkre.dju.ləs/', pattern: '1_pa_or_v', table: 2 },
  { word: 'incestuous', ipa: '/ɪnˈses.tju.əs/', pattern: '1_pa_or_v', table: 2, note: '[c]+e → /s/' },
  { word: 'pendulous', ipa: '/ˈpen.dju.ləs/', pattern: '1_pa_or_v', table: 2 },
  { word: 'plenteous', ipa: '/ˈplen.ti.əs/', pattern: '1_pa_or_v', table: 2, note: 'NA [e] trước [ous]' },
  { word: 'momentous', ipa: '/məʊˈmen.təs/', pattern: '2_pa', table: 2, note: '2 PA [nt] → ngay trước' },
  { word: 'stupendous', ipa: '/stjuˈpen.dəs/', pattern: '2_pa', table: 2, note: '2 PA [nd] → ngay trước' },
  { word: 'strenuous', ipa: '/ˈstre.nju.əs/', pattern: '1_pa_or_v', table: 2, note: 'NA [u] trước [ous]' },
  { word: 'querulous', ipa: '/ˈkwe.ru.ləs/', pattern: '1_pa_or_v', table: 2, note: '[qu] → /kw/' },
  { word: 'venomous', ipa: '/ˈve.nə.məs/', pattern: '1_pa_or_v', table: 2 },
  { word: 'tremendous', ipa: '/trɪˈmen.dəs/', pattern: '2_pa', table: 2, note: '2 PA [nd] → ngay trước' },
  { word: 'indecorous', ipa: '/ɪnˈde.kə.rəs/', pattern: '1_pa_or_v', table: 2 },
  { word: 'credulous', ipa: '/ˈkre.dju.ləs/', pattern: '1_pa_or_v', table: 2 },
  { word: 'tempestuous', ipa: '/temˈpes.tju.əs/', pattern: '1_pa_or_v', table: 2, note: 'NA [u] trước [ous]' },
  { word: 'tremulous', ipa: '/ˈtre.mju.ləs/', pattern: '1_pa_or_v', table: 2 },

  // Bảng từ ③ (Trang 238 · 24 từ ôn [ing] /ɪ/ vs /aɪ/)
  { word: 'building', ipa: '/ˈbɪl.dɪŋ/', pattern: 'ing_i', table: 3, note: '[u] câm · 2 PA [ld]' },
  { word: 'chilling', ipa: '/ˈtʃɪ.lɪŋ/', pattern: 'ing_i', table: 3, note: '2 PA [ll] → /ɪ/' },
  { word: 'chinking', ipa: '/ˈtʃɪŋ.kɪŋ/', pattern: 'ing_i', table: 3, note: '[n]+k → /ŋ/' },
  { word: 'chipping', ipa: '/ˈtʃɪ.pɪŋ/', pattern: 'ing_i', table: 3, note: '2 PA [pp] → /ɪ/' },
  { word: 'clicking', ipa: '/ˈklɪ.kɪŋ/', pattern: 'ing_i', table: 3, note: '2 PA [ck] → /ɪ/' },
  { word: 'clinching', ipa: '/ˈklɪn.tʃɪŋ/', pattern: 'ing_i', table: 3 },
  { word: 'clipping', ipa: '/ˈklɪ.pɪŋ/', pattern: 'ing_i', table: 3, note: '2 PA [pp] → /ɪ/' },
  { word: 'clinging', ipa: '/ˈklɪ.ŋɪŋ/', pattern: 'ing_i', table: 3, note: '[ng] → /ŋ/' },
  { word: 'cribbing', ipa: '/ˈkrɪ.bɪŋ/', pattern: 'ing_i', table: 3, note: '2 PA [bb] → /ɪ/' },
  { word: 'crimping', ipa: '/ˈkrɪm.pɪŋ/', pattern: 'ing_i', table: 3 },
  { word: 'cringing', ipa: '/ˈkrɪn.dʒɪŋ/', pattern: 'ing_i', table: 3, note: '[g]+i → /dʒ/' },
  { word: 'crinkling', ipa: '/ˈkrɪŋ.klɪŋ/', pattern: 'ing_i', table: 3, note: '[n]+k → /ŋ/' },
  { word: 'liking', ipa: '/ˈlaɪ.kɪŋ/', pattern: 'ing_ai', table: 3, note: '1 PA [k] → /aɪ/' },
  { word: 'liming', ipa: '/ˈlaɪ.mɪŋ/', pattern: 'ing_ai', table: 3, note: '1 PA [m] → /aɪ/' },
  { word: 'lining', ipa: '/ˈlaɪ.nɪŋ/', pattern: 'ing_ai', table: 3, note: '1 PA [n] → /aɪ/' },
  { word: 'miming', ipa: '/ˈmaɪ.mɪŋ/', pattern: 'ing_ai', table: 3, note: '1 PA [m] → /aɪ/' },
  { word: 'kidding', ipa: '/ˈkɪ.dɪŋ/', pattern: 'ing_i', table: 3, note: '2 PA [dd] → /ɪ/' },
  { word: 'killing', ipa: '/ˈkɪ.lɪŋ/', pattern: 'ing_i', table: 3, note: '2 PA [ll] → /ɪ/' },
  { word: 'kissing', ipa: '/ˈkɪ.sɪŋ/', pattern: 'ing_i', table: 3, note: '2 PA [ss] → /ɪ/' },
  { word: 'knitting', ipa: '/ˈnɪ.tɪŋ/', pattern: 'ing_i', table: 3, note: '[kn]→/n/, [tt]→/ɪ/' },
  { word: 'wining', ipa: '/ˈwaɪ.nɪŋ/', pattern: 'ing_ai', table: 3, note: '1 PA [n] → /aɪ/' },
  { word: 'wiping', ipa: '/ˈwaɪ.pɪŋ/', pattern: 'ing_ai', table: 3, note: '1 PA [p] → /aɪ/' },
  { word: 'writhing', ipa: '/ˈraɪ.ðɪŋ/', pattern: 'ing_ai', table: 3, note: '[wr]→/r/, [th]→/ð/' },
  { word: 'writing', ipa: '/ˈraɪ.tɪŋ/', pattern: 'ing_ai', table: 3, note: '[wr]→/r/, 1 PA [t]' },
];

// =========================================================================
// CHẶNG 3 · TRANG 239 – 241 · BÀI 67: inessential – inquisition
// =========================================================================

export const B67_CONSONANT_S_BRANCHES: ConsonantBranch232[] = [
  {
    id: 's-sh',
    num: '1',
    sound: '/ʃ/',
    rule: 'Phụ âm + [s] + [u, ia, io] → đọc /ʃ/',
    examples: [
      { word: 'submission', ipa: '/səbˈmɪ.ʃən/', note: '[ss] + [io] → /ʃ/' },
      { word: 'insure', ipa: '/ɪnˈʃʊə/', note: 'PA [n] + [s] + [u] → /ʃ/' },
    ],
    tone: 'red',
  },
  {
    id: 's-zh',
    num: '2',
    sound: '/ʒ/',
    rule: 'Nguyên âm + [s] + [u, ia, io] → đọc rung êm /ʒ/',
    examples: [
      { word: 'provision', ipa: '/prəˈvɪ.ʒən/', note: 'NA [i] + [s] + [io] → /ʒ/' },
      { word: 'indecision', ipa: '/ˌɪn.dɪˈsɪ.ʒən/', note: 'NA [i] + [s] + [io] → /ʒ/' },
      { word: 'vision', ipa: '/ˈvɪ.ʒən/', note: 'NA [i] + [s] + [io] → /ʒ/' },
    ],
    tone: 'amber',
  },
  {
    id: 's-z',
    num: '3',
    sound: '/z/',
    rule: '[s] đứng giữa 2 nguyên âm (không kèm u, ia, io) → đọc /z/',
    examples: [
      { word: 'inquisition', ipa: '/ˌɪn.kwɪˈzɪ.ʃən/', note: '[s] giữa [i] và [i] → /z/' },
      { word: 'resign', ipa: '/rɪˈzaɪn/', note: '[s] giữa [e] và [i] → /z/' },
      { word: 'designing', ipa: '/dɪˈzaɪ.nɪŋ/', note: '[s] giữa [e] và [i] → /z/' },
    ],
    tone: 'emerald',
  },
  {
    id: 's-s',
    num: '4',
    sound: '/s/',
    rule: 'Trường hợp còn lại (đầu từ, [ss] đôi, cạnh phụ âm) → giữ nguyên /s/',
    examples: [
      { word: 'inessential', ipa: '/ˌɪ.nɪˈsen.ʃəl/', note: '[ss] giữ nguyên /s/' },
      { word: 'restriction', ipa: '/rɪˈstrɪk.ʃən/', note: '[s] + PA [t] → /s/' },
    ],
    tone: 'purple',
  },
];

export const B67_MINDMAP: MindmapBranch232[] = [
  { index: '1', label: 'Trọng âm', detail: 'Dấu hiệu [io] → chính (\') ở [si], phụ (,) cách 1 âm ở [in]', tone: 'red' },
  { index: '2', label: 'Âm [si]', detail: '[i] đứng trước [io] → đọc ngắn /ɪ/', tone: 'amber' },
  { index: '3', label: 'Âm [s]', detail: '[s] đứng giữa 2 nguyên âm [i] và [i] → đọc rung /z/', tone: 'emerald' },
  { index: '4', label: 'Âm [qu]', detail: '[qu] luôn đọc thành 2 phụ âm /kw/', tone: 'purple' },
];

export const B67_PRACTICE_WORDS: SimpleWord232[] = [
  // Bảng từ ① (Trang 241 · 18 từ có trọng âm phụ (,))
  { word: 'credibility', ipa: '/ˌkre.dɪˈbɪ.lɪ.ti/', table: 1, tag: '(,) ở [cre] · (\') ở [bi]', highlight: true },
  { word: 'disability', ipa: '/ˌdɪ.səˈbɪ.lɪ.ti/', table: 1, tag: '(,) ở [di] · (\') ở [bi]', highlight: true },
  { word: 'disposition', ipa: '/ˌdɪs.pəˈzɪ.ʃən/', table: 1, tag: '(,) ở [dis] · (\') ở [si]', note: '[s]→/z/', highlight: true },
  { word: 'disquisition', ipa: '/ˌdɪs.kwɪˈzɪ.ʃən/', table: 1, tag: '(,) ở [dis] · (\') ở [si]', note: '[qu]→/kw/', highlight: true },
  { word: 'inability', ipa: '/ˌɪ.nəˈbɪ.lɪ.ti/', table: 1, tag: '(,) ở [i] · (\') ở [bi]', highlight: true },
  { word: 'indivisible', ipa: '/ˌɪn.dɪˈvɪ.zə.bl/', table: 1, tag: '(,) ở [in] · (\') ở [vi]', note: '[s]→/z/', highlight: true },
  { word: 'indecision', ipa: '/ˌɪn.dɪˈsɪ.ʒən/', table: 1, tag: '(,) ở [in] · (\') ở [ci]', note: 'NA+[s]+io→/ʒ/', highlight: true },
  { word: 'indiscriminate', ipa: '/ˌɪn.dɪsˈkrɪ.mɪ.nət/', table: 1, tag: '(,) ở [in] · (\') ở [cri]', highlight: true },
  { word: 'inefficient', ipa: '/ˌɪ.nɪˈfɪ.ʃənt/', table: 1, tag: '(,) ở [i] · (\') ở [fi]', highlight: true },
  { word: 'inquisition', ipa: '/ˌɪn.kwɪˈzɪ.ʃən/', table: 1, tag: '(,) ở [in] · (\') ở [si]', note: '[s]→/z/', highlight: true },
  { word: 'insignificant', ipa: '/ˌɪn.sɪɡˈnɪ.fɪ.kənt/', table: 1, tag: '(,) ở [in] · (\') ở [ni]', highlight: true },
  { word: 'visibility', ipa: '/ˌvɪ.zɪˈbɪ.lɪ.ti/', table: 1, tag: '(,) ở [vi] · (\') ở [bi]', note: '[s]→/z/', highlight: true },
  { word: 'intuition', ipa: '/ˌɪn.tjuˈɪ.ʃən/', table: 1, tag: '(,) ở [in] · (\') ở [i]', highlight: true },
  { word: 'hypocritical', ipa: '/ˌhɪ.pəˈkrɪ.tɪ.kəl/', table: 1, tag: '(,) ở [hy] · (\') ở [cri]', highlight: true },
  { word: 'imposition', ipa: '/ˌɪm.pəˈzɪ.ʃən/', table: 1, tag: '(,) ở [im] · (\') ở [si]', note: '[s]→/z/', highlight: true },
  { word: 'accessibility', ipa: '/əkˌse.sɪˈbɪ.lɪ.ti/', table: 1, tag: '(,) ở [ce] · (\') ở [bi]', note: '[cc]→/ks/', highlight: true },
  { word: 'beneficial', ipa: '/ˌbe.nɪˈfɪ.ʃəl/', table: 1, tag: '(,) ở [be] · (\') ở [fi]', highlight: true },
  { word: 'definition', ipa: '/ˌde.fɪˈnɪ.ʃən/', table: 1, tag: '(,) ở [de] · (\') ở [ni]', highlight: true },

  // Bảng từ ② (Trang 241 · 16 từ [io])
  { word: 'provision', ipa: '/prəˈvɪ.ʒən/', table: 2, tag: 'NA+[s]+io → /ʒən/' },
  { word: 'religion', ipa: '/rɪˈlɪ.dʒən/', table: 2, tag: '[g]+io → /dʒən/' },
  { word: 'religious', ipa: '/rɪˈlɪ.dʒəs/', table: 2, tag: '[g]+io → /dʒəs/' },
  { word: 'restriction', ipa: '/rɪˈstrɪk.ʃən/', table: 2, tag: '[t]+io → /ʃən/' },
  { word: 'revision', ipa: '/rɪˈvɪ.ʒən/', table: 2, tag: 'NA+[s]+io → /ʒən/' },
  { word: 'seditious', ipa: '/sɪˈdɪ.ʃəs/', table: 2, tag: '[t]+io → /ʃəs/' },
  { word: 'sedition', ipa: '/sɪˈdɪ.ʃən/', table: 2, tag: '[t]+io → /ʃən/' },
  { word: 'submission', ipa: '/səbˈmɪ.ʃən/', table: 2, tag: '[ss]+io → /ʃən/' },
  { word: 'subscription', ipa: '/səbˈskrɪp.ʃən/', table: 2, tag: '[t]+io → /ʃən/' },
  { word: 'tradition', ipa: '/trəˈdɪ.ʃən/', table: 2, tag: '[t]+io → /ʃən/' },
  { word: 'traditional', ipa: '/trəˈdɪ.ʃə.nl/', table: 2, tag: '[t]+io → /ʃə/' },
  { word: 'vision', ipa: '/ˈvɪ.ʒən/', table: 2, tag: 'NA+[s]+io → /ʒən/' },
  { word: 'trillion', ipa: '/ˈtrɪ.li.ən/', table: 2, tag: 'PA [l]+io → /li.ən/' },
  { word: 'tuition', ipa: '/tjuˈɪ.ʃən/', table: 2, tag: '[t]+io → /ʃən/' },
  { word: 'prediction', ipa: '/prɪˈdɪk.ʃən/', table: 2, tag: '[t]+io → /ʃən/' },
  { word: 'prescription', ipa: '/prɪˈskrɪp.ʃən/', table: 2, tag: '[t]+io → /ʃən/' },
];

// =========================================================================
// CHẶNG 4 · TRANG 242 – 244 · BÀI 68: resign – designing ([ign] → /aɪn/)
// =========================================================================

export const B68_MINDMAP: MindmapBranch232[] = [
  { index: '1', label: 'Trọng âm', detail: '[de] + nguyên âm + [ing] (3 âm tiết) → nhấn âm (2): [si]', tone: 'red' },
  { index: '2', label: 'Âm [si]', detail: 'Chứa [ign] ở âm nhấn → [i] đọc /aɪ/, phụ âm [g] CÂM!', tone: 'amber' },
  { index: '3', label: 'Âm [s]', detail: '[s] đứng giữa 2 nguyên âm [e] và [i] → đọc rung /z/', tone: 'emerald' },
  { index: '4', label: 'Âm [de]', detail: 'Tiền tố [de] không nhấn trọng âm → đọc nhẹ /dɪ/', tone: 'purple' },
];

export const B68_EXCEPTIONS: ExceptionWord232[] = [
  {
    word: 'signal',
    ipa: '/ˈsɪɡ.nəl/',
    meaning: 'tín hiệu',
    note: 'Chữ [g] KHÔNG câm (đọc rõ /ɡ/), [i] đọc ngắn /ɪ/',
  },
  {
    word: 'signature',
    ipa: '/ˈsɪɡ.nə.tʃə/',
    meaning: 'chữ ký',
    note: 'Chữ [g] KHÔNG câm (đọc rõ /ɡ/), [i] đọc ngắn /ɪ/',
  },
];

export const B68_PRACTICE_WORDS: SimpleWord232[] = [
  // Bảng từ ① (Trang 244 · 20 từ [ign] → /aɪn/)
  { word: 'align', ipa: '/əˈlaɪn/', table: 1, tag: '[ign] → /aɪn/' },
  { word: 'aligning', ipa: '/əˈlaɪ.nɪŋ/', table: 1, tag: '[ign] → /aɪ.n/' },
  { word: 'alignment', ipa: '/əˈlaɪn.mənt/', table: 1, tag: '[ign] → /aɪn/' },
  { word: 'assign', ipa: '/əˈsaɪn/', table: 1, tag: '[ign] → /aɪn/', note: '[ss] → /s/' },
  { word: 'assignable', ipa: '/əˈsaɪ.nə.bl/', table: 1, tag: '[ign] → /aɪ.n/' },
  { word: 'assigning', ipa: '/əˈsaɪ.nɪŋ/', table: 1, tag: '[ign] → /aɪ.n/' },
  { word: 'benign', ipa: '/bɪˈnaɪn/', table: 1, tag: '[ign] → /aɪn/' },
  { word: 'consign', ipa: '/kənˈsaɪn/', table: 1, tag: '[ign] → /aɪn/' },
  { word: 'consigning', ipa: '/kənˈsaɪ.nɪŋ/', table: 1, tag: '[ign] → /aɪ.n/' },
  { word: 'design', ipa: '/dɪˈzaɪn/', table: 1, tag: '[ign] → /aɪn/', note: '[s] giữa 2 NA → /z/' },
  { word: 'designable', ipa: '/dɪˈzaɪ.nə.bl/', table: 1, tag: '[ign] → /aɪ.n/', note: '[s] → /z/' },
  { word: 'designer', ipa: '/dɪˈzaɪ.nə/', table: 1, tag: '[ign] → /aɪ.n/', note: '[s] → /z/' },
  { word: 'designing', ipa: '/dɪˈzaɪ.nɪŋ/', table: 1, tag: '[ign] → /aɪ.n/', note: '[s] → /z/' },
  { word: 'malign', ipa: '/məˈlaɪn/', table: 1, tag: '[ign] → /aɪn/' },
  { word: 'maligning', ipa: '/məˈlaɪ.nɪŋ/', table: 1, tag: '[ign] → /aɪ.n/' },
  { word: 'resign', ipa: '/rɪˈzaɪn/', table: 1, tag: '[ign] → /aɪn/', note: '[s] → /z/' },
  { word: 'resigning', ipa: '/rɪˈzaɪ.nɪŋ/', table: 1, tag: '[ign] → /aɪ.n/', note: '[s] → /z/' },
  { word: 'sign', ipa: '/saɪn/', table: 1, tag: '[ign] → /aɪn/' },
  { word: 'signing', ipa: '/ˈsaɪ.nɪŋ/', table: 1, tag: '[ign] → /aɪ.n/' },
  { word: 'condign', ipa: '/kənˈdaɪn/', table: 1, tag: '[ign] → /aɪn/' },

  // Bảng từ ② (Trang 244 · 20 từ ôn [i] + 2 PA + [ing] → /ɪ/)
  { word: 'dishing', ipa: '/ˈdɪ.ʃɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'ditching', ipa: '/ˈdɪ.tʃɪŋ/', table: 2, tag: '[i] → /ɪ/', note: '[tch] → /tʃ/' },
  { word: 'dribbling', ipa: '/ˈdrɪ.blɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'drifting', ipa: '/ˈdrɪf.tɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'crippling', ipa: '/ˈkrɪ.plɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'digging', ipa: '/ˈdɪ.ɡɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'dimming', ipa: '/ˈdɪ.mɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'dipping', ipa: '/ˈdɪ.pɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'linking', ipa: '/ˈlɪŋ.kɪŋ/', table: 2, tag: '[i] → /ɪ/', note: '[n]+k → /ŋ/' },
  { word: 'listing', ipa: '/ˈlɪs.tɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'milking', ipa: '/ˈmɪl.kɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'missing', ipa: '/ˈmɪ.sɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'fixing', ipa: '/ˈfɪk.sɪŋ/', table: 2, tag: '[i] → /ɪ/', note: '[x] sau (\') → /ks/' },
  { word: 'flicking', ipa: '/ˈflɪ.kɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'flinging', ipa: '/ˈflɪŋ.ɪŋ/', table: 2, tag: '[i] → /ɪ/', note: '[ng] → /ŋ/' },
  { word: 'flinching', ipa: '/ˈflɪn.tʃɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'flipping', ipa: '/ˈflɪ.pɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'flitting', ipa: '/ˈflɪ.tɪŋ/', table: 2, tag: '[i] → /ɪ/' },
  { word: 'fringing', ipa: '/ˈfrɪn.dʒɪŋ/', table: 2, tag: '[i] → /ɪ/', note: '[g]+i → /dʒ/' },
  { word: 'gifting', ipa: '/ˈɡɪf.tɪŋ/', table: 2, tag: '[i] → /ɪ/', note: 'Ngoại lệ [g]+i → /ɡ/' },
];

// =========================================================================
// CHẶNG 5 · TRANG 245 – 247 · BÀI 69: enlighten – endeavour ([igh] → /aɪ/)
// =========================================================================

export const B69_MINDMAP: MindmapBranch232[] = [
  { index: '1', label: 'Trọng âm', detail: 'Từ 3 âm tiết có tiền tố [en] ở đầu → nhấn âm (2): [ligh]', tone: 'red' },
  { index: '2', label: 'Âm [li]', detail: 'Cụm [igh] đọc /aɪ/, phụ âm [gh] hoàn toàn CÂM!', tone: 'amber' },
  { index: '3', label: 'Âm [en]', detail: 'Tiền tố [en] không nhấn đọc /ɪn/ (thêm dấu huyền)', tone: 'emerald' },
  { index: '4', label: 'Âm [t]', detail: 'Phụ âm [t] giữ nguyên · đuôi [en] cuối giảm thành /ən/', tone: 'purple' },
];

export const B69_PRACTICE_WORDS: SimpleWord232[] = [
  // Bảng từ ① (Trang 247 · 20 từ)
  { word: 'alight', ipa: '/əˈlaɪt/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'alright', ipa: '/ɔːlˈraɪt/', table: 1, tag: '[igh] → /aɪ/', note: '[al] → /ɔːl/' },
  { word: 'aright', ipa: '/əˈraɪt/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'blight', ipa: '/blaɪt/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'alighting', ipa: '/əˈlaɪ.tɪŋ/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'benighted', ipa: '/bɪˈnaɪ.tɪd/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'blighting', ipa: '/ˈblaɪ.tɪŋ/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'bright', ipa: '/braɪt/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'brightening', ipa: '/ˈbraɪt.nɪŋ/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'delight', ipa: '/dɪˈlaɪt/', table: 1, tag: '[de] đầu → nhấn âm 2' },
  { word: 'flight', ipa: '/flaɪt/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'mighty', ipa: '/ˈmaɪ.ti/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'fight', ipa: '/faɪt/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'fighter', ipa: '/ˈfaɪ.tə/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'delighted', ipa: '/dɪˈlaɪ.tɪd/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'fighting', ipa: '/ˈfaɪ.tɪŋ/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'delighting', ipa: '/dɪˈlaɪ.tɪŋ/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'fright', ipa: '/fraɪt/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'high', ipa: '/haɪ/', table: 1, tag: '[igh] → /aɪ/' },
  { word: 'highland', ipa: '/ˈhaɪ.lənd/', table: 1, tag: '[igh] → /aɪ/' },

  // Bảng từ ② (Trang 247 · 20 từ)
  { word: 'hight', ipa: '/haɪt/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'midnight', ipa: '/ˈmɪd.naɪt/', table: 2, tag: 'Từ ghép · nhấn âm 1' },
  { word: 'might', ipa: '/maɪt/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'wright', ipa: '/raɪt/', table: 2, tag: '[wr] → /r/ ([w] câm)' },
  { word: 'highway', ipa: '/ˈhaɪ.weɪ/', table: 2, tag: 'Từ ghép · nhấn âm 1' },
  { word: 'insight', ipa: '/ˈɪn.saɪt/', table: 2, tag: 'Chú ý nhấn âm 1!', highlight: true, note: 'Danh từ ghép in+sight' },
  { word: 'knight', ipa: '/naɪt/', table: 2, tag: '[kn] → /n/ ([k] câm)' },
  { word: 'light', ipa: '/laɪt/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'plight', ipa: '/plaɪt/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'right', ipa: '/raɪt/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'sigh', ipa: '/saɪ/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'sight', ipa: '/saɪt/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'slight', ipa: '/slaɪt/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'thigh', ipa: '/θaɪ/', table: 2, tag: '[th] → /θ/' },
  { word: 'tight', ipa: '/taɪt/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'tonight', ipa: '/təˈnaɪt/', table: 2, tag: '[igh] → /aɪ/' },
  { word: 'enlighten', ipa: '/ɪnˈlaɪ.tn/', table: 2, tag: '[en] đầu → nhấn âm 2' },
  { word: 'enlightening', ipa: '/ɪnˈlaɪ.tə.nɪŋ/', table: 2, tag: '[en] đầu → nhấn âm 2' },
  { word: 'highlight', ipa: '/ˈhaɪ.laɪt/', table: 2, tag: 'Từ ghép · nhấn âm 1' },
  { word: 'highlighting', ipa: '/ˈhaɪ.laɪ.tɪŋ/', table: 2, tag: 'Từ ghép · nhấn âm 1' },
];

// =========================================================================
// CHẶNG 6 · TRANG 248 – 250 · BÀI 70: excite – existing ([ex] & Phụ âm [x])
// =========================================================================

export const B70_CONSONANT_X_BRANCHES: ConsonantBranch232[] = [
  {
    id: 'x-gz',
    num: '1',
    sound: '/ɡˈz/',
    rule: '[x] đứng TRƯỚC trọng âm VÀ nằm giữa 2 nguyên âm → đọc rung /ɡˈz/',
    examples: [
      { word: 'existing', ipa: '/ɪɡˈzɪs.tɪŋ/', note: '[x] giữa [e] và [i] nhấn' },
      { word: 'exist', ipa: '/ɪɡˈzɪst/', note: '[x] giữa [e] và [i] nhấn' },
      { word: 'exempt', ipa: '/ɪɡˈzempt/', note: '[x] giữa [e] và [e] nhấn' },
    ],
    tone: 'red',
  },
  {
    id: 'x-ks-before',
    num: '2',
    sound: '/kˈs/',
    rule: '[x] đứng TRƯỚC trọng âm nhưng KHÔNG ở giữa 2 nguyên âm (sau [x] là phụ âm) → /kˈs/',
    examples: [
      { word: 'excite', ipa: '/ɪkˈsaɪt/', note: 'Sau [x] là PA [c] → /kˈs/' },
      { word: 'extend', ipa: '/ɪkˈstend/', note: 'Sau [x] là PA [t] → /kˈs/' },
      { word: 'express', ipa: '/ɪkˈspres/', note: 'Sau [x] là PA [p] → /kˈs/' },
    ],
    tone: 'amber',
  },
  {
    id: 'x-ks-after',
    num: '3',
    sound: '/ks/',
    rule: '[x] đứng SAU trọng âm (dù giữa 2 nguyên âm) → luôn đọc bật /ks/',
    examples: [
      { word: 'exercise', ipa: '/ˈek.sə.saɪz/', note: 'Trọng âm rơi trước [x]' },
      { word: 'exit', ipa: '/ˈek.sɪt/', note: 'Ngoại lệ nhấn âm 1 → /ks/' },
      { word: 'fixing', ipa: '/ˈfɪk.sɪŋ/', note: 'Trọng âm ở [fi] → /ks/' },
    ],
    tone: 'emerald',
  },
];

export const B70_EXCEPTIONS: ExceptionWord232[] = [
  {
    word: 'exit',
    ipa: '/ˈek.sɪt/',
    meaning: 'lối ra / thoát',
    note: 'Nhấn âm 1 (không nhấn âm 2) ⇒ [x] sau trọng âm đọc /ks/',
  },
  {
    word: 'expert',
    ipa: '/ˈek.spɜːt/',
    meaning: 'chuyên gia',
    note: 'Nhấn âm 1 (không nhấn âm 2) ⇒ [x] đọc /ks/',
  },
  {
    word: 'extra',
    ipa: '/ˈek.strə/',
    meaning: 'thêm / phụ trội',
    note: 'Nhấn âm 1 (không nhấn âm 2) ⇒ [x] đọc /ks/',
  },
];

export const B70_MINDMAP: MindmapBranch232[] = [
  { index: '1', label: 'Trọng âm', detail: 'Từ 2 âm tiết có [ex] ở đầu → trọng âm ở âm (2): [ci]', tone: 'red' },
  { index: '2', label: 'Âm [i]', detail: '[i] + 1 phụ âm [t] (trừ R) + [e] → đọc /aɪ/', tone: 'amber' },
  { index: '3', label: 'Âm [c]', detail: '[c] + [i] đọc /s/ (gộp chung /s/ của [x] → 1 âm /s/)', tone: 'emerald' },
  { index: '4', label: 'Âm [x]', detail: '[x] trước trọng âm, sau là phụ âm [c] → đọc /kˈs/', tone: 'purple' },
];

export const B70_PRACTICE_WORDS: ExWord232[] = [
  { word: 'excite', ipa: '/ɪkˈsaɪt/', xSound: 'ks', vowelRule: '[i]+t+[e] → /aɪ/' },
  { word: 'extend', ipa: '/ɪkˈstend/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'exist', ipa: '/ɪɡˈzɪst/', xSound: 'gz', vowelRule: '[i] còn lại → /ɪ/', note: '[x] giữa [e]–[i]' },
  { word: 'extinct', ipa: '/ɪkˈstɪŋkt/', xSound: 'ks', vowelRule: '[i] còn lại → /ɪ/', note: '[n]+/k/ → /ŋ/' },
  { word: 'excise', ipa: '/ekˈsaɪz/', xSound: 'ks', vowelRule: '[i]+s+[e] → /aɪ/' },
  { word: 'extent', ipa: '/ɪkˈstent/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'exceed', ipa: '/ɪkˈsiːd/', xSound: 'ks', vowelRule: '[ee] → /iː/' },
  { word: 'expel', ipa: '/ɪkˈspel/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'excrete', ipa: '/ekˈskriːt/', xSound: 'ks', vowelRule: '[e]+t+[e] → /iː/' },
  { word: 'extreme', ipa: '/ɪkˈstriːm/', xSound: 'ks', vowelRule: '[e]+m+[e] → /iː/' },
  { word: 'excel', ipa: '/ɪkˈsel/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'except', ipa: '/ɪkˈsept/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'expense', ipa: '/ɪkˈspens/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'express', ipa: '/ɪkˈspres/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'excess', ipa: '/ɪkˈses/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'exempt', ipa: '/ɪɡˈzempt/', xSound: 'gz', vowelRule: '[e] còn lại → /e/', note: '[x] giữa [e]–[e]' },
  { word: 'expend', ipa: '/ɪkˈspend/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'exciting', ipa: '/ɪkˈsaɪ.tɪŋ/', xSound: 'ks', vowelRule: '[i]+t+[ing] → /aɪ/' },
  { word: 'exceeding', ipa: '/ɪkˈsiː.dɪŋ/', xSound: 'ks', vowelRule: '[ee] → /iː/' },
  { word: 'excising', ipa: '/ekˈsaɪ.zɪŋ/', xSound: 'ks', vowelRule: '[i]+s+[ing] → /aɪ/' },
  { word: 'exempting', ipa: '/ɪɡˈzemp.tɪŋ/', xSound: 'gz', vowelRule: '[e] còn lại → /e/', note: '[x] giữa [e]–[e]' },
  { word: 'expecting', ipa: '/ɪkˈspek.tɪŋ/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'expelling', ipa: '/ɪkˈspe.lɪŋ/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'expending', ipa: '/ɪkˈspen.dɪŋ/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'expressing', ipa: '/ɪkˈspre.sɪŋ/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'excelling', ipa: '/ɪkˈse.lɪŋ/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'excepting', ipa: '/ɪkˈsep.tɪŋ/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
  { word: 'extending', ipa: '/ɪkˈsten.dɪŋ/', xSound: 'ks', vowelRule: '[e] còn lại → /e/' },
];

// =========================================================================
// CHẶNG 7 · TRANG 251 – 252 · BÀI 71: [i, y] + [br, dr, cr, pr] → /aɪ/
// =========================================================================

export const B71_MINDMAP: MindmapBranch232[] = [
  { index: '1', label: 'Trọng âm', detail: 'Từ 3 âm tiết có [y] ở cuối → trọng âm rơi âm (1): [li]', tone: 'red' },
  { index: '2', label: 'Âm [i]', detail: 'Cụm [ibr] → [i] đọc /aɪ/, nhấn trọng âm nên thêm DẤU SẮC', tone: 'amber' },
  { index: '3', label: 'Âm [a]', detail: '[a] không nhấn trọng âm → giảm nhẹ thành /ə/', tone: 'emerald' },
  { index: '4', label: 'Âm [y]', detail: '[y] cuối từ không nhấn → đọc nhẹ /i/ (dấu huyền)', tone: 'purple' },
];

export const B71_PRACTICE_WORDS: ClusterAiWord232[] = [
  { word: 'fibre', ipa: '/ˈfaɪ.bə/', cluster: 'ibr', toneMark: 'sac', note: 'Nhấn [fi] → fái' },
  { word: 'fibrous', ipa: '/ˈfaɪ.brəs/', cluster: 'ibr', toneMark: 'sac', note: 'Nhấn [fi] → fái' },
  { word: 'vibrant', ipa: '/ˈvaɪ.brənt/', cluster: 'ibr', toneMark: 'sac', note: 'Nhấn [vi] → vái' },
  { word: 'vibrate', ipa: '/vaɪˈbreɪt/', cluster: 'ibr', toneMark: 'huyen', note: 'Không nhấn → vài-brết' },
  { word: 'micro', ipa: '/ˈmaɪ.krəʊ/', cluster: 'icr', toneMark: 'sac', note: 'Trước [o] cuối → mái' },
  { word: 'hydra', ipa: '/ˈhaɪ.drə/', cluster: 'ydr', toneMark: 'sac', note: 'Nhấn [hy] → hái' },
  { word: 'hydrant', ipa: '/ˈhaɪ.drənt/', cluster: 'ydr', toneMark: 'sac', note: 'Nhấn [hy] → hái' },
  { word: 'hydrate', ipa: '/ˈhaɪ.dreɪt/', cluster: 'ydr', toneMark: 'sac', note: 'Nhấn [hy] → hái' },
  { word: 'library', ipa: '/ˈlaɪ.brə.ri/', cluster: 'ibr', toneMark: 'sac', note: '3 âm [y] cuối → lái' },
  { word: 'vibrancy', ipa: '/ˈvaɪ.brən.si/', cluster: 'ibr', toneMark: 'sac', note: '[c]+y → /s/' },
  { word: 'hybrid', ipa: '/ˈhaɪ.brɪd/', cluster: 'ibr', toneMark: 'sac', note: '[ybr] → hái' },
  { word: 'hydro', ipa: '/ˈhaɪ.drəʊ/', cluster: 'ydr', toneMark: 'sac', note: 'Trước [o] cuối → hái' },
  { word: 'fibrosis', ipa: '/faɪˈbrəʊ.sɪs/', cluster: 'ibr', toneMark: 'huyen', note: 'Không nhấn → fài-brấu' },
  { word: 'librarian', ipa: '/laɪˈbreə.ri.ən/', cluster: 'ibr', toneMark: 'huyen', note: 'Nhấn trước [ia] → lài' },
  { word: 'cyprus', ipa: '/ˈsaɪ.prəs/', cluster: 'ypr', toneMark: 'sac', note: '[c]+y → /s/, [ypr] → sái' },
  { word: 'hydrous', ipa: '/ˈhaɪ.drəs/', cluster: 'ydr', toneMark: 'sac', note: 'Nhấn [hy] → hái' },
  { word: 'fibrillation', ipa: '/ˌfaɪ.brɪˈleɪ.ʃən/', cluster: 'ibr', toneMark: 'ngang', note: 'Trọng âm phụ (,) → đọc ngang' },
  { word: 'vibratory', ipa: '/ˈvaɪ.brə.tə.ri/', cluster: 'ibr', toneMark: 'sac', note: 'Nhấn [vi] → vái' },
  { word: 'vibrator', ipa: '/vaɪˈbreɪ.tə/', cluster: 'ibr', toneMark: 'huyen', note: 'Không nhấn → vài-brế-tờ' },
  { word: 'hydrogen', ipa: '/ˈhaɪ.drə.dʒən/', cluster: 'ydr', toneMark: 'sac', note: '[g]+e → /dʒ/' },
];

export const P232_252_RAPID_QUIZ: QuizItem232[] = [
  {
    word: 'exercise',
    ipa: '/ˈek.sə.saɪz/',
    prompt: 'Đuôi [ise] trong "exercise" đọc như thế nào?',
    options: ['/aɪz/ (dấu huyền)', '/ɪs/'],
    correct: '/aɪz/ (dấu huyền)',
    explain: 'Đuôi [ise, ize, yse] có cấu trúc [i]+1 PA+[e] → đọc /aɪz/, không nhấn nên thêm dấu huyền (Bài 65).',
  },
  {
    word: 'horrendous',
    ipa: '/həˈren.dəs/',
    prompt: 'Trọng âm (\') của "horrendous" rơi ở đâu?',
    options: ['[ren] (ngay trước [ous])', '[ho] (cách [ous] 1 âm)'],
    correct: '[ren] (ngay trước [ous])',
    explain: 'Trước [ous] có 2 phụ âm [nd] → trọng âm rơi ngay trước [ous] là [ren] (Bài 66).',
  },
  {
    word: 'inquisition',
    ipa: '/ˌɪn.kwɪˈzɪ.ʃən/',
    prompt: 'Chữ [s] trong "inquisition" đọc thành âm gì?',
    options: ['/z/', '/s/'],
    correct: '/z/',
    explain: '[s] đứng giữa 2 nguyên âm [i] và [i] (không kèm u, ia, io) → đọc rung /z/ (Bài 67).',
  },
  {
    word: 'resign',
    ipa: '/rɪˈzaɪn/',
    prompt: 'Cụm [ign] trong "resign" đọc như thế nào?',
    options: ['/aɪn/ ([g] câm)', '/ɪɡn/'],
    correct: '/aɪn/ ([g] câm)',
    explain: '[ign] ở âm nhấn trọng âm → [i] đọc /aɪ/ và [g] là âm câm ⇒ /aɪn/ (Bài 68).',
  },
  {
    word: 'signature',
    ipa: '/ˈsɪɡ.nə.tʃə/',
    prompt: 'Cẩn thận bẫy ngoại lệ! [g] trong "signature" có câm không?',
    options: ['Không câm (/ˈsɪɡ/)', 'Câm (/ˈsaɪ/)'],
    correct: 'Không câm (/ˈsɪɡ/)',
    explain: 'Ngoại lệ Trang 242 cùng với "signal": chữ [g] đọc rõ /ɡ/ và [i] đọc ngắn /ɪ/!',
  },
  {
    word: 'enlighten',
    ipa: '/ɪnˈlaɪ.tən/',
    prompt: 'Cụm [igh] trong "enlighten" đọc ra sao?',
    options: ['/aɪ/ ([gh] câm)', '/ɪɡ/'],
    correct: '/aɪ/ ([gh] câm)',
    explain: 'Tiền tố [en] 3 âm tiết nhấn âm 2 [ligh], và [igh] luôn đọc /aɪ/ với [gh] câm (Bài 69).',
  },
  {
    word: 'exempt',
    ipa: '/ɪɡˈzempt/',
    prompt: 'Phụ âm [x] trong "exempt" đọc /ɡˈz/ hay /kˈs/?',
    options: ['/ɡˈz/', '/kˈs/'],
    correct: '/ɡˈz/',
    explain: '[x] đứng trước trọng âm và nằm giữa 2 nguyên âm [e] – [e] → đọc rung /ɡˈz/ (Bài 70).',
  },
  {
    word: 'librarian',
    ipa: '/laɪˈbreə.ri.ən/',
    prompt: 'Âm [li] trong "librarian" đọc /aɪ/ thêm dấu gì?',
    options: ['Dấu huyền (không nhấn)', 'Dấu sắc (nhấn trọng âm)'],
    correct: 'Dấu huyền (không nhấn)',
    explain: 'Trọng âm rơi ngay trước [ia] là [ra] ⇒ [li] không nhấn nhưng có [ibr] vẫn đọc /aɪ/ thêm dấu huyền (Bài 71).',
  },
];
