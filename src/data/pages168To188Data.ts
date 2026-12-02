export interface MindmapBranch168 {
  step: string;
  label: string;
  rule: string;
  tone: 'red' | 'amber' | 'emerald' | 'blue';
}

export interface SimpleWord168 {
  word: string;
  ipa: string;
  cue: string;
  table?: 1 | 2;
}

export interface VowelEReflexWord168 {
  word: string;
  ipa: string;
  sound: '/iː/' | '/e/';
  cue: string;
  table: 1 | 2;
}

export interface MixedDeIngWord168 {
  word: string;
  ipa: string;
  vowel: 'a' | 'e';
  sound: '/eɪ/' | '/æ/' | '/iː/' | '/e/';
  cue: string;
}

export interface StressRuleWord168 {
  word: string;
  ipa: string;
  pattern: '1_pa' | '2_pa';
  stressLabel: string;
  cue: string;
  table: 1 | 2;
}

// =========================================================================
// SƠ ĐỒ CHUNG TRANG 169 · 172 · 187: NHẬN DẠNG CỤM [ia, ie, io, iu]
// =========================================================================

export const IA_IE_IO_IU_BRANCHES = [
  {
    id: 'sgct',
    title: '1. Âm /ə/',
    condition: 'Sau 4 phụ âm [s, g, c, t] + [ia, ie, io]',
    rule: '[ia, ie, io] gộp gọn thành 1 âm nhẹ /ə/ (và [s, g, c, t] biến âm sang /ʃ, ʒ, dʒ, tʃ/).',
    examples: [
      { word: 'deletion', ipa: '/dɪˈliː.ʃən/' },
      { word: 'potential', ipa: '/pəˈten.ʃəl/' },
      { word: 'sentient', ipa: '/ˈsen.ʃənt/' },
      { word: 'region', ipa: '/ˈriː.dʒən/' },
    ],
  },
  {
    id: 'other',
    title: '2. Âm /i.ə/',
    condition: 'Phụ âm khác (không phải s, g, c, t) + [ia, ie, io]',
    rule: '[ia, ie, io] tách rõ thành 2 âm nhẹ /i.ə/ (thêm dấu huyền vào /i/ khi đọc).',
    examples: [
      { word: 'comedian', ipa: '/kəˈmiː.di.ən/' },
      { word: 'ingredient', ipa: '/ɪnˈɡriː.di.ənt/' },
      { word: 'convenience', ipa: '/kənˈviː.ni.əns/' },
      { word: 'previous', ipa: '/ˈpriː.vi.əs/' },
    ],
  },
  {
    id: 'iu',
    title: '3. Âm /i.ə/ (Mọi từ [iu])',
    condition: 'Tổ hợp [iu] LUÔN đọc là /i.ə/',
    rule: 'Với [iu], hầu như luôn tách thành /i.ə/ (trừ số ít từ sau [g] như Belgium /ˈbel.dʒəm/).',
    examples: [
      { word: 'medium', ipa: '/ˈmiː.di.əm/' },
      { word: 'millennium', ipa: '/mɪˈle.ni.əm/' },
      { word: 'genius', ipa: '/ˈdʒiː.ni.əs/' },
      { word: 'premium', ipa: '/ˈpriː.mi.əm/' },
    ],
  },
] as const;

// =========================================================================
// CHẶNG 1 · TRANG 168 – 170 · BÀI 44: deletion – detection ([io])
// =========================================================================

export const B44_MINDMAP: MindmapBranch168[] = [
  { step: '1. Trọng âm', label: 'Ngay trước [io]', rule: 'Từ có [ia, io] → trọng âm (\') rơi vào nguyên âm ngay trước [ia, io]', tone: 'red' },
  { step: '2. Âm [e]', label: '/iː/ vs /e/', rule: '[e] + 1 phụ âm (trừ R) + [ia, io] → /iː/ (deletion); 2 PA trở lên → /e/ (detection)', tone: 'amber' },
  { step: '3. Âm [t]', label: '/ʃ/', rule: '[t] đứng trước [io] → biến âm thành /ʃ/ (tion = /ʃən/)', tone: 'emerald' },
  { step: '4. Âm [io]', label: '/ə/ vs /i.ə/', rule: '[io] đứng sau [s, g, c, t] → /ə/; sau phụ âm khác → /i.ə/', tone: 'blue' },
];

export const B44_PRACTICE_WORDS: VowelEReflexWord168[] = [
  // Bảng 1 (Trang 170) — 16 từ /iː/ & 4 từ /e/
  { word: 'lesion', ipa: '/ˈliː.ʒən/', sound: '/iː/', cue: 'e + s (1 PA) + io → /iː/, [s]→/ʒ/', table: 1 },
  { word: 'previous', ipa: '/ˈpriː.vi.əs/', sound: '/iː/', cue: 'e + v (1 PA) + io → /iː/, [io]→/i.ə/', table: 1 },
  { word: 'previously', ipa: '/ˈpriː.vi.əs.li/', sound: '/iː/', cue: 'e + v (1 PA) + io → /iː/', table: 1 },
  { word: 'region', ipa: '/ˈriː.dʒən/', sound: '/iː/', cue: 'e + g (1 PA) + io → /iː/, [g]→/dʒ/', table: 1 },
  { word: 'cohesion', ipa: '/kəʊˈhiː.ʒən/', sound: '/iː/', cue: 'e + s (1 PA) + io → /iː/', table: 1 },
  { word: 'completion', ipa: '/kəmˈpliː.ʃən/', sound: '/iː/', cue: 'e + t (1 PA) + io → /iː/', table: 1 },
  { word: 'deletion', ipa: '/dɪˈliː.ʃən/', sound: '/iː/', cue: 'e + t (1 PA) + io → /iː/', table: 1 },
  { word: 'depletion', ipa: '/dɪˈpliː.ʃən/', sound: '/iː/', cue: 'e + t (1 PA) + io → /iː/', table: 1 },
  { word: 'devious', ipa: '/ˈdiː.vi.əs/', sound: '/iː/', cue: 'e + v (1 PA) + io → /iː/, [io]→/i.ə/', table: 1 },
  { word: 'egregious', ipa: '/ɪˈɡriː.dʒəs/', sound: '/iː/', cue: 'e + g (1 PA) + io → /iː/', table: 1 },
  { word: 'facetious', ipa: '/fəˈsiː.ʃəs/', sound: '/iː/', cue: 'e + t (1 PA) + io → /iː/', table: 1 },
  { word: 'legion', ipa: '/ˈliː.dʒən/', sound: '/iː/', cue: 'e + g (1 PA) + io → /iː/', table: 1 },
  { word: 'accretion', ipa: '/əˈkriː.ʃən/', sound: '/iː/', cue: 'e + t (1 PA) + io → /iː/', table: 1 },
  { word: 'adhesion', ipa: '/ədˈhiː.ʒən/', sound: '/iː/', cue: 'e + s (1 PA) + io → /iː/', table: 1 },
  { word: 'ameliorate', ipa: '/əˈmiː.li.ə.reɪt/', sound: '/iː/', cue: 'e + l (1 PA) + io → /iː/, [io]→/i.ə/', table: 1 },
  { word: 'aphelion', ipa: '/əˈfiː.li.ən/', sound: '/iː/', cue: '[ph]=/f/, e + l + io → /iː/', table: 1 },
  { word: 'inspection', ipa: '/ɪnˈspek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 1 },
  { word: 'intention', ipa: '/ɪnˈten.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) + io → /e/', table: 1 },
  { word: 'invention', ipa: '/ɪnˈven.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) + io → /e/', table: 1 },
  { word: 'mention', ipa: '/ˈmen.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) + io → /e/', table: 1 },
  // Bảng 2 (Trang 170) — 20 từ /e/
  { word: 'deception', ipa: '/dɪˈsep.ʃən/', sound: '/e/', cue: 'e + pt (2 PA) + io → /e/', table: 2 },
  { word: 'declension', ipa: '/dɪˈklen.ʃən/', sound: '/e/', cue: 'e + ns (2 PA) + io → /e/', table: 2 },
  { word: 'defection', ipa: '/dɪˈfek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'dejection', ipa: '/dɪˈdʒek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'depression', ipa: '/dɪˈpre.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) + io → /e/', table: 2 },
  { word: 'detection', ipa: '/dɪˈtek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'detention', ipa: '/dɪˈten.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) + io → /e/', table: 2 },
  { word: 'digestion', ipa: '/dɪˈdʒes.tʃən/', sound: '/e/', cue: 'e + st (2 PA), [stion]→/stʃən/', table: 2 },
  { word: 'digression', ipa: '/daɪˈɡre.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) + io → /e/', table: 2 },
  { word: 'dimension', ipa: '/dɪˈmen.ʃən/', sound: '/e/', cue: 'e + ns (2 PA) + io → /e/', table: 2 },
  { word: 'direction', ipa: '/dɪˈrek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'directional', ipa: '/dɪˈrek.ʃə.nl/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'dissection', ipa: '/dɪˈsek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'dissension', ipa: '/dɪˈsen.ʃən/', sound: '/e/', cue: 'e + ns (2 PA) + io → /e/', table: 2 },
  { word: 'distension', ipa: '/dɪˈsten.ʃən/', sound: '/e/', cue: 'e + ns (2 PA) + io → /e/', table: 2 },
  { word: 'ejection', ipa: '/iˈdʒek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'election', ipa: '/ɪˈlek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'erection', ipa: '/ɪˈrek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'exception', ipa: '/ɪkˈsep.ʃən/', sound: '/e/', cue: 'e + pt (2 PA) + io → /e/', table: 2 },
  { word: 'exemption', ipa: '/ɪɡˈzemp.ʃən/', sound: '/e/', cue: 'e + mpt (3 PA) + io → /e/', table: 2 },
];

// =========================================================================
// CHẶNG 2 · TRANG 171 – 173 · BÀI 45: medium – millennium ([iu])
// =========================================================================

export const B45_MINDMAP: MindmapBranch168[] = [
  { step: '1. Trọng âm', label: 'Ngay trước [iu]', rule: 'Từ có [ia, io, iu] → trọng âm (\') ở nguyên âm ngay trước [iu]', tone: 'red' },
  { step: '2. Âm [e]', label: '/iː/ vs /e/', rule: '[e] + 1 phụ âm (trừ R) + [iu] → /iː/ (medium); 2 PA trở lên → /e/ (millennium)', tone: 'amber' },
  { step: '3. Âm [iu]', label: '/i.ə/', rule: '[iu] luôn đọc là /i.ə/ (thêm dấu huyền vào âm /i/ khi đọc)', tone: 'emerald' },
  { step: '4. Âm [m, d, l]', label: 'Giữ nguyên', rule: 'Các phụ âm [m, d, l, n] giữ nguyên (medium: /ˈmiː.di.əm/)', tone: 'blue' },
];

export const B45_TABLE1_IU: VowelEReflexWord168[] = [
  { word: 'genius', ipa: '/ˈdʒiː.ni.əs/', sound: '/iː/', cue: 'e + n (1 PA) + iu → /iː/, [g]+e=/dʒ/', table: 1 },
  { word: 'geniuses', ipa: '/ˈdʒiː.ni.ə.sɪz/', sound: '/iː/', cue: 'e + n (1 PA) + iu → /iː/', table: 1 },
  { word: 'helium', ipa: '/ˈhiː.li.əm/', sound: '/iː/', cue: 'e + l (1 PA) + iu → /iː/', table: 1 },
  { word: 'epithelium', ipa: '/ˌe.pɪˈθiː.li.əm/', sound: '/iː/', cue: 'e + l (1 PA) + iu → /iː/', table: 1 },
  { word: 'magnesium', ipa: '/mæɡˈniː.zi.əm/', sound: '/iː/', cue: 'e + s (1 PA) + iu → /iː/', table: 1 },
  { word: 'premium', ipa: '/ˈpriː.mi.əm/', sound: '/iː/', cue: 'e + m (1 PA) + iu → /iː/', table: 1 },
  { word: 'proscenium', ipa: '/prəˈsiː.ni.əm/', sound: '/iː/', cue: 'e + n (1 PA) + iu → /iː/', table: 1 },
  { word: 'selenium', ipa: '/səˈliː.ni.əm/', sound: '/iː/', cue: 'e + n (1 PA) + iu → /iː/', table: 1 },
  { word: 'tedium', ipa: '/ˈtiː.di.əm/', sound: '/iː/', cue: 'e + d (1 PA) + iu → /iː/', table: 1 },
  { word: 'celsius', ipa: '/ˈsel.si.əs/', sound: '/e/', cue: 'e + ls (2 PA) + iu → /e/', table: 1 },
  { word: 'medium', ipa: '/ˈmiː.di.əm/', sound: '/iː/', cue: 'e + d (1 PA) + iu → /iː/', table: 1 },
  { word: 'Belgium', ipa: '/ˈbel.dʒəm/', sound: '/e/', cue: 'e + lg (2 PA) + iu → /e/, [g]→/dʒ/', table: 1 },
  { word: 'compendium', ipa: '/kəmˈpen.dɪ.əm/', sound: '/e/', cue: 'e + nd (2 PA) + iu → /e/', table: 1 },
  { word: 'millennium', ipa: '/mɪˈle.nɪ.əm/', sound: '/e/', cue: 'e + nn (2 PA) + iu → /e/', table: 1 },
];

export const B45_TABLE2_IO_REVIEW: VowelEReflexWord168[] = [
  { word: 'secession', ipa: '/sɪˈse.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) + io → /e/', table: 2 },
  { word: 'section', ipa: '/ˈsek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'sectional', ipa: '/ˈsek.ʃə.nəl/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'selection', ipa: '/sɪˈlek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'session', ipa: '/ˈse.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) + io → /e/', table: 2 },
  { word: 'subsection', ipa: '/səbˈsek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'subjection', ipa: '/səbˈdʒek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 2 },
  { word: 'subvention', ipa: '/səbˈven.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) + io → /e/', table: 2 },
  { word: 'succession', ipa: '/səkˈse.ʃən/', sound: '/e/', cue: '[cc]=/ks/, e + ss → /e/', table: 2 },
  { word: 'suggestion', ipa: '/səˈdʒes.tʃən/', sound: '/e/', cue: 'e + st (2 PA) → /e/', table: 2 },
  { word: 'suppression', ipa: '/səˈpre.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) + io → /e/', table: 2 },
  { word: 'suspension', ipa: '/səˈspen.ʃən/', sound: '/e/', cue: 'e + ns (2 PA) + io → /e/', table: 2 },
  { word: 'tension', ipa: '/ˈten.ʃən/', sound: '/e/', cue: 'e + ns (2 PA) + io → /e/', table: 2 },
  { word: 'transgression', ipa: '/trænsˈɡre.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) + io → /e/', table: 2 },
  { word: 'tedious', ipa: '/ˈtiː.di.əs/', sound: '/iː/', cue: 'Săn trúng! e + d (1 PA) + io → /iː/', table: 2 },
  { word: 'regional', ipa: '/ˈriː.dʒə.nl/', sound: '/iː/', cue: 'Săn trúng! e + g (1 PA) + io → /iː/', table: 2 },
  { word: 'inception', ipa: '/ɪnˈsep.ʃən/', sound: '/e/', cue: 'e + pt (2 PA) + io → /e/', table: 2 },
  { word: 'secretion', ipa: '/sɪˈkriː.ʃən/', sound: '/iː/', cue: 'Săn trúng! e + t (1 PA) + io → /iː/', table: 2 },
  { word: 'senior', ipa: '/ˈsiː.ni.ə/', sound: '/iː/', cue: 'Săn trúng! e + n (1 PA) + io → /iː/', table: 2 },
  { word: 'specious', ipa: '/ˈspiː.ʃəs/', sound: '/iː/', cue: 'Săn trúng! e + c (1 PA) + io → /iː/', table: 2 },
];

// =========================================================================
// CHẶNG 3 · TRANG 174 – 176 · BÀI 46: convenience – ingredient ([ien, ie])
// =========================================================================

export const B46_MINDMAP: MindmapBranch168[] = [
  { step: '1. Trọng âm', label: 'Ngay trước [ien]', rule: 'Từ có [ia, ien, io, iu] → trọng âm (\') ở nguyên âm ngay trước nó', tone: 'red' },
  { step: '2. Âm [e]', label: '/iː/ vs /e/', rule: '[e] + 1 phụ âm (trừ R) + [ia, ie, io, iu] → /iː/; 2 PA trở lên → /e/', tone: 'amber' },
  { step: '3. Âm [ie]', label: '/ə/ vs /i.ə/', rule: 'Sau [s, g, c, t] → /ə/ (sentient); phụ âm khác → /i.ə/ (ingredient, convenience)', tone: 'emerald' },
  { step: '4. Tiền tố [in/con]', label: '/ɪn/ · /kən/', rule: '[in] không nhấn đọc /ɪn/; [con] không nhấn đọc nhẹ /kən/', tone: 'blue' },
];

export const B46_PRACTICE_WORDS: VowelEReflexWord168[] = [
  // Bảng 1 (Trang 176) — 7 từ /iː/ & 13 từ /e/
  { word: 'convenient', ipa: '/kənˈviː.ni.ənt/', sound: '/iː/', cue: 'e + n (1 PA) + ien → /iː/, [ie]→/i.ə/', table: 1 },
  { word: 'expedience', ipa: '/ɪkˈspiː.di.əns/', sound: '/iː/', cue: 'e + d (1 PA) + ien → /iː/', table: 1 },
  { word: 'expedient', ipa: '/ɪkˈspiː.di.ənt/', sound: '/iː/', cue: 'e + d (1 PA) + ien → /iː/', table: 1 },
  { word: 'lenient', ipa: '/ˈliː.ni.ənt/', sound: '/iː/', cue: 'e + n (1 PA) + ien → /iː/', table: 1 },
  { word: 'insentient', ipa: '/ɪnˈsen.ʃənt/', sound: '/e/', cue: 'e + nt (2 PA) + ien → /e/, [t]+ie→/ʃə/', table: 1 },
  { word: 'leniency', ipa: '/ˈliː.ni.ən.si/', sound: '/iː/', cue: 'e + n (1 PA) + ien → /iː/', table: 1 },
  { word: 'obedience', ipa: '/əˈbiː.di.əns/', sound: '/iː/', cue: 'e + d (1 PA) + ien → /iː/', table: 1 },
  { word: 'obedient', ipa: '/əˈbiː.di.ənt/', sound: '/iː/', cue: 'e + d (1 PA) + ien → /iː/', table: 1 },
  { word: 'sentience', ipa: '/ˈsen.ʃəns/', sound: '/e/', cue: 'e + nt (2 PA) + ien → /e/, [ie]→/ə/', table: 1 },
  { word: 'sentient', ipa: '/ˈsen.ʃənt/', sound: '/e/', cue: 'e + nt (2 PA) + ien → /e/, [ie]→/ə/', table: 1 },
  { word: 'dissentient', ipa: '/dɪˈsen.ʃənt/', sound: '/e/', cue: 'e + nt (2 PA) + ien → /e/', table: 1 },
  { word: 'reception', ipa: '/rɪˈsep.ʃən/', sound: '/e/', cue: 'e + pt (2 PA) + io → /e/', table: 1 },
  { word: 'pretension', ipa: '/prɪˈten.ʃən/', sound: '/e/', cue: 'e + ns (2 PA) + io → /e/', table: 1 },
  { word: 'prevention', ipa: '/prɪˈven.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) + io → /e/', table: 1 },
  { word: 'procession', ipa: '/prəˈse.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) + io → /e/', table: 1 },
  { word: 'profession', ipa: '/prəˈfe.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) + io → /e/', table: 1 },
  { word: 'professional', ipa: '/prəˈfe.ʃə.nl/', sound: '/e/', cue: 'e + ss (2 PA) + io → /e/', table: 1 },
  { word: 'projection', ipa: '/prəˈdʒek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 1 },
  { word: 'protection', ipa: '/prəˈtek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) + io → /e/', table: 1 },
  { word: 'question', ipa: '/ˈkwes.tʃən/', sound: '/e/', cue: '[qu]=/kw/, e + st → /e/', table: 1 },
  // Bảng 2 (Trang 176) — 20 từ /e/
  { word: 'accession', ipa: '/ækˈse.ʃən/', sound: '/e/', cue: '[cc]=/ks/, e + ss → /e/', table: 2 },
  { word: 'abstention', ipa: '/əbˈsten.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) → /e/', table: 2 },
  { word: 'affection', ipa: '/əˈfek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) → /e/', table: 2 },
  { word: 'aggression', ipa: '/əˈɡre.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) → /e/', table: 2 },
  { word: 'ascension', ipa: '/əˈsen.ʃən/', sound: '/e/', cue: 'e + ns (2 PA) → /e/', table: 2 },
  { word: 'attention', ipa: '/əˈten.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) → /e/', table: 2 },
  { word: 'collection', ipa: '/kəˈlek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) → /e/', table: 2 },
  { word: 'complexion', ipa: '/kəmˈplek.ʃən/', sound: '/e/', cue: 'e + x (/ks/) → /e/', table: 2 },
  { word: 'compression', ipa: '/kəmˈpre.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) → /e/', table: 2 },
  { word: 'conception', ipa: '/kənˈsep.ʃən/', sound: '/e/', cue: 'e + pt (2 PA) → /e/', table: 2 },
  { word: 'concession', ipa: '/kənˈse.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) → /e/', table: 2 },
  { word: 'confection', ipa: '/kənˈfek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) → /e/', table: 2 },
  { word: 'confession', ipa: '/kənˈfe.ʃən/', sound: '/e/', cue: 'e + ss (2 PA) → /e/', table: 2 },
  { word: 'connection', ipa: '/kəˈnek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) → /e/', table: 2 },
  { word: 'congestion', ipa: '/kənˈdʒes.tʃən/', sound: '/e/', cue: 'e + st (2 PA) → /e/', table: 2 },
  { word: 'connexion', ipa: '/kəˈnek.ʃən/', sound: '/e/', cue: 'e + x → /e/', table: 2 },
  { word: 'contention', ipa: '/kənˈten.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) → /e/', table: 2 },
  { word: 'convection', ipa: '/kənˈvek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) → /e/', table: 2 },
  { word: 'convention', ipa: '/kənˈven.ʃən/', sound: '/e/', cue: 'e + nt (2 PA) → /e/', table: 2 },
  { word: 'correction', ipa: '/kəˈrek.ʃən/', sound: '/e/', cue: 'e + ct (2 PA) → /e/', table: 2 },
];

// =========================================================================
// CHẶNG 4 · TRANG 177 – 179 · BÀI 47: defaming – demanding ([de]+NA+[ing])
// =========================================================================

export const B47_MINDMAP: MindmapBranch168[] = [
  { step: '1. Trọng âm', label: 'Âm tiết (2)', rule: 'Từ 3 âm tiết có [de] + nguyên âm + [ing] → trọng âm (\') ở âm tiết thứ hai', tone: 'red' },
  { step: '2. Âm [a] & [e]', label: '+ 1 PA + [ing]', rule: '+ 1 PA (trừ R) + [ing]: [a]→/eɪ/, [e]→/iː/. Có 2 PA trở lên: [a]→/æ/, [e]→/e/', tone: 'amber' },
  { step: '3. Âm [f, m]', label: 'Giữ nguyên', rule: 'Các phụ âm [f, m] giữ nguyên cách đọc (/f/, /m/)', tone: 'emerald' },
  { step: '4. Tiền tố [de]', label: '/dɪ/ (Huyền)', rule: '[e] không nhấn trọng âm đọc /ɪ/ ⇒ [de] = /dɪ/ (thêm dấu huyền); [ing] = /ɪŋ/', tone: 'blue' },
];

export const B47_TABLE1_DE_ING: MixedDeIngWord168[] = [
  { word: 'debasing', ipa: '/dɪˈbeɪ.sɪŋ/', vowel: 'a', sound: '/eɪ/', cue: 'a + s (1 PA) + ing → /eɪ/' },
  { word: 'debating', ipa: '/dɪˈbeɪ.tɪŋ/', vowel: 'a', sound: '/eɪ/', cue: 'a + t (1 PA) + ing → /eɪ/' },
  { word: 'decamping', ipa: '/dɪˈkæm.pɪŋ/', vowel: 'a', sound: '/æ/', cue: 'a + mp (2 PA) + ing → /æ/' },
  { word: 'decanting', ipa: '/dɪˈkæn.tɪŋ/', vowel: 'a', sound: '/æ/', cue: 'a + nt (2 PA) + ing → /æ/' },
  { word: 'declassing', ipa: '/dɪˈklæ.sɪŋ/', vowel: 'a', sound: '/æ/', cue: 'a + ss (2 PA) + ing → /æ/' },
  { word: 'deflating', ipa: '/dɪˈfleɪ.tɪŋ/', vowel: 'a', sound: '/eɪ/', cue: 'a + t (1 PA) + ing → /eɪ/' },
  { word: 'defacing', ipa: '/dɪˈfeɪ.sɪŋ/', vowel: 'a', sound: '/eɪ/', cue: 'a + c (1 PA) + ing → /eɪ/, [c]+i=/s/' },
  { word: 'detesting', ipa: '/dɪˈtes.tɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + st (2 PA) + ing → /e/' },
  { word: 'deplaning', ipa: '/dɪˈpleɪ.nɪŋ/', vowel: 'a', sound: '/eɪ/', cue: 'a + n (1 PA) + ing → /eɪ/' },
  { word: 'depraving', ipa: '/dɪˈpreɪ.vɪŋ/', vowel: 'a', sound: '/eɪ/', cue: 'a + v (1 PA) + ing → /eɪ/' },
  { word: 'derating', ipa: '/dɪˈreɪ.tɪŋ/', vowel: 'a', sound: '/eɪ/', cue: 'a + t (1 PA) + ing → /eɪ/' },
  { word: 'descaling', ipa: '/dɪˈskeɪ.lɪŋ/', vowel: 'a', sound: '/eɪ/', cue: 'a + l (1 PA) + ing → /eɪ/' },
  { word: 'descanting', ipa: '/dɪˈskæn.tɪŋ/', vowel: 'a', sound: '/æ/', cue: 'a + nt (2 PA) + ing → /æ/' },
  { word: 'despatching', ipa: '/dɪˈspæ.tʃɪŋ/', vowel: 'a', sound: '/æ/', cue: 'a + tch (nhiều PA) → /æ/' },
  { word: 'detaching', ipa: '/dɪˈtæ.tʃɪŋ/', vowel: 'a', sound: '/æ/', cue: 'a + ch → /æ/' },
  { word: 'detracting', ipa: '/dɪˈtræk.tɪŋ/', vowel: 'a', sound: '/æ/', cue: 'a + ct (2 PA) + ing → /æ/' },
  { word: 'depressing', ipa: '/dɪˈpre.sɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + ss (2 PA) + ing → /e/' },
  { word: 'defecting', ipa: '/dɪˈfek.tɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + ct (2 PA) + ing → /e/' },
  { word: 'defending', ipa: '/dɪˈfen.dɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + nd (2 PA) + ing → /e/' },
  { word: 'deflecting', ipa: '/dɪˈflek.tɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + ct (2 PA) + ing → /e/' },
  { word: 'dejecting', ipa: '/dɪˈdʒek.tɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + ct (2 PA) + ing → /e/' },
  { word: 'deleting', ipa: '/dɪˈliː.tɪŋ/', vowel: 'e', sound: '/iː/', cue: 'Săn trúng! e + t (1 PA) + ing → /iː/' },
  { word: 'dementing', ipa: '/dɪˈmen.tɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + nt (2 PA) + ing → /e/' },
  { word: 'depending', ipa: '/dɪˈpen.dɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + nd (2 PA) + ing → /e/' },
  { word: 'depleting', ipa: '/dɪˈpliː.tɪŋ/', vowel: 'e', sound: '/iː/', cue: 'Săn trúng! e + t (1 PA) + ing → /iː/' },
  { word: 'descending', ipa: '/dɪˈsen.dɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + nd (2 PA) + ing → /e/' },
  { word: 'desexing', ipa: '/dɪˈsek.sɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + x (/ks/) → /e/' },
  { word: 'detecting', ipa: '/dɪˈtek.tɪŋ/', vowel: 'e', sound: '/e/', cue: 'e + ct (2 PA) + ing → /e/' },
];

export const B47_TABLE2_ATE_REVIEW: SimpleWord168[] = [
  { word: 'accentuate', ipa: '/ækˈsen.tjʊ.eɪt/', cue: '[cc]=/ks/, cách [ate] 1 âm → /e/' },
  { word: 'expectorate', ipa: '/ɪkˈspek.tə.reɪt/', cue: 'cách [ate] 1 âm → nhấn [pec]' },
  { word: 'premeditate', ipa: '/priˈme.dɪ.teɪt/', cue: 'cách [ate] 1 âm → nhấn [me]' },
  { word: 'protectorate', ipa: '/prəˈtek.tə.rət/', cue: 'Danh từ [ate] → /ət/' },
  { word: 'demonstrate', ipa: '/ˈde.mən.streɪt/', cue: 'cách [ate] 1 âm → nhấn [de]' },
  { word: 'commemorate', ipa: '/kəˈme.mə.reɪt/', cue: 'cách [ate] 1 âm → nhấn [me]' },
  { word: 'directorate', ipa: '/dɪˈrek.tə.rət/', cue: 'Danh từ [ate] → /ət/' },
  { word: 'disseminate', ipa: '/dɪˈse.mɪ.neɪt/', cue: 'cách [ate] 1 âm → nhấn [se]' },
  { word: 'confederate', ipa: '/kənˈfe.də.rət/', cue: 'Danh/Tính từ [ate] → /ət/' },
];

// =========================================================================
// CHẶNG 5 · TRANG 180 – 182 · BÀI 48: negative – affective (Đuôi [ive])
// =========================================================================

export const B48_MINDMAP: MindmapBranch168[] = [
  { step: '1. Trọng âm', label: 'Dấu hiệu [ive]', rule: 'Trước [ive] có 1 PA → cách [ive] 1 âm; có 2 PA → ngay trước [ive] (trừ đuôi [sive])', tone: 'red' },
  { step: '2. Âm [e]', label: '/e/', rule: 'Bước 1: Không thuộc quy luật /iː/ → Bước 2: đọc gọn là /e/', tone: 'amber' },
  { step: '3. Âm [g]', label: '/ɡ/', rule: '[g] đứng trước [a] trong negative giữ nguyên đọc /ɡ/', tone: 'emerald' },
  { step: '4. Đuôi [ive]', label: '/ɪv/ (Huyền)', rule: '[ive] là âm không nhấn trọng âm → luôn đọc /ɪv/ (thêm dấu huyền)', tone: 'blue' },
];

export const B48_EXCEPTIONS = [
  { word: 'accretive', ipa: '/əˈkriː.tɪv/', note: 'Trước [ive] chỉ có 1 PA [t] nhưng vẫn nhấn ngay [cre] (/iː/)', meaning: 'tích tụ, bồi đắp' },
  { word: 'depletive', ipa: '/dɪˈpliː.tɪv/', note: 'Nhấn ngay [ple] (/iː/) theo từ gốc deplete', meaning: 'làm cạn kiệt' },
  { word: 'agentive', ipa: '/ˈeɪ.dʒən.tɪv/', note: 'Trước [ive] có 2 PA [nt] nhưng vẫn nhấn âm 1 (/ˈeɪ/)', meaning: 'thuộc tác nhân' },
  { word: 'secretive', ipa: '/sɪˈkriː.tɪv/', note: 'Nhấn ngay [cre] (/iː/) dù trước [ive] chỉ có 1 PA [t]', meaning: 'kín đáo, giấu giếm' },
];

export const B48_PRACTICE_WORDS: StressRuleWord168[] = [
  // Bảng 1 (Trang 182)
  { word: 'attentive', ipa: '/əˈten.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'nt (2 PA) trước [ive] → nhấn [ten]', table: 1 },
  { word: 'sensitive', ipa: '/ˈsen.sɪ.tɪv/', pattern: '1_pa', stressLabel: 'Cách [ive] 1 âm', cue: 't (1 PA) trước [ive] → nhấn [sen]', table: 1 },
  { word: 'relative', ipa: '/ˈre.lə.tɪv/', pattern: '1_pa', stressLabel: 'Cách [ive] 1 âm', cue: 't (1 PA) trước [ive] → nhấn [re]', table: 1 },
  { word: 'collective', ipa: '/kəˈlek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [lec]', table: 1 },
  { word: 'negative', ipa: '/ˈne.ɡə.tɪv/', pattern: '1_pa', stressLabel: 'Cách [ive] 1 âm', cue: 't (1 PA) trước [ive] → nhấn [ne]', table: 1 },
  { word: 'connective', ipa: '/kəˈnek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [nec]', table: 1 },
  { word: 'corrective', ipa: '/kəˈrek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [rec]', table: 1 },
  { word: 'deceptive', ipa: '/dɪˈsep.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'pt (2 PA) trước [ive] → nhấn [cep]', table: 1 },
  { word: 'defective', ipa: '/dɪˈfek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [fec]', table: 1 },
  { word: 'detective', ipa: '/dɪˈtek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [tec]', table: 1 },
  { word: 'digestive', ipa: '/dɪˈdʒes.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'st (2 PA) trước [ive] → nhấn [ges]', table: 1 },
  { word: 'directive', ipa: '/dɪˈrek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [rec]', table: 1 },
  { word: 'effective', ipa: '/ɪˈfek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [fec]', table: 1 },
  { word: 'elective', ipa: '/ɪˈlek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [lec]', table: 1 },
  { word: 'genitive', ipa: '/ˈdʒe.nɪ.tɪv/', pattern: '1_pa', stressLabel: 'Cách [ive] 1 âm', cue: 't (1 PA) trước [ive] → nhấn [ge]', table: 1 },
  { word: 'incentive', ipa: '/ɪnˈsen.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'nt (2 PA) trước [ive] → nhấn [cen]', table: 1 },
  { word: 'infective', ipa: '/ɪnˈfek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [fec]', table: 1 },
  { word: 'invective', ipa: '/ɪnˈvek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [vec]', table: 1 },
  { word: 'inventive', ipa: '/ɪnˈven.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'nt (2 PA) trước [ive] → nhấn [ven]', table: 1 },
  { word: 'inventively', ipa: '/ɪnˈven.tɪv.li/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'nt (2 PA) trước [ive] → nhấn [ven]', table: 1 },
  // Bảng 2 (Trang 182)
  { word: 'perspective', ipa: '/pəˈspek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [spec]', table: 2 },
  { word: 'negatively', ipa: '/ˈne.ɡə.tɪv.li/', pattern: '1_pa', stressLabel: 'Cách [ive] 1 âm', cue: 't (1 PA) trước [ive] → nhấn [ne]', table: 2 },
  { word: 'objective', ipa: '/əbˈdʒek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [jec]', table: 2 },
  { word: 'perceptive', ipa: '/pəˈsep.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'pt (2 PA) trước [ive] → nhấn [cep]', table: 2 },
  { word: 'receptive', ipa: '/rɪˈsep.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'pt (2 PA) trước [ive] → nhấn [cep]', table: 2 },
  { word: 'preventive', ipa: '/prɪˈven.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'nt (2 PA) trước [ive] → nhấn [ven]', table: 2 },
  { word: 'prospective', ipa: '/prəˈspek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [spec]', table: 2 },
  { word: 'protective', ipa: '/prəˈtek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [tec]', table: 2 },
  { word: 'relatively', ipa: '/ˈre.lə.tɪv.li/', pattern: '1_pa', stressLabel: 'Cách [ive] 1 âm', cue: 't (1 PA) trước [ive] → nhấn [re]', table: 2 },
  { word: 'reflective', ipa: '/rɪˈflek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [flec]', table: 2 },
  { word: 'reflectively', ipa: '/rɪˈflek.tɪv.li/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [flec]', table: 2 },
  { word: 'sedative', ipa: '/ˈse.də.tɪv/', pattern: '1_pa', stressLabel: 'Cách [ive] 1 âm', cue: 't (1 PA) trước [ive] → nhấn [se]', table: 2 },
  { word: 'respective', ipa: '/rɪˈspek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [spec]', table: 2 },
  { word: 'respectively', ipa: '/rɪˈspek.tɪv.li/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [spec]', table: 2 },
  { word: 'retentive', ipa: '/rɪˈten.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'nt (2 PA) trước [ive] → nhấn [ten]', table: 2 },
  { word: 'selective', ipa: '/sɪˈlek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [lec]', table: 2 },
  { word: 'subjective', ipa: '/səbˈdʒek.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'ct (2 PA) trước [ive] → nhấn [jec]', table: 2 },
  { word: 'suggestive', ipa: '/səˈdʒes.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'st (2 PA) trước [ive] → nhấn [ges]', table: 2 },
  { word: 'adventive', ipa: '/ədˈven.tɪv/', pattern: '2_pa', stressLabel: 'Ngay trước [ive]', cue: 'nt (2 PA) trước [ive] → nhấn [ven]', table: 2 },
  { word: 'tentative', ipa: '/ˈten.tə.tɪv/', pattern: '1_pa', stressLabel: 'Cách [ive] 1 âm', cue: 't (1 PA) trước [ive] → nhấn [ten]', table: 2 },
];

// =========================================================================
// CHẶNG 6 · TRANG 183 – 185 · BÀI 49: elephant – appellant (Đuôi [ant])
// =========================================================================

export const B49_MINDMAP: MindmapBranch168[] = [
  { step: '1. Trọng âm', label: 'Dấu hiệu [ant]', rule: 'Trước [ant] có 1 PA/NA → cách [ant] 1 âm (elephant); có 2 PA → ngay trước [ant] (appellant)', tone: 'red' },
  { step: '2. Âm [e]', label: '/e/', rule: '[e] không thuộc quy luật đọc /iː/ → đọc gọn là /e/', tone: 'amber' },
  { step: '3. Cụm [ph, br...]', label: 'Coi là 1 PA!', rule: '[ph] luôn đọc /f/. Các cụm [ph, br, cr, dr, gr, tr] tính là MỘT phụ âm!', tone: 'emerald' },
  { step: '4. Đuôi [ant]', label: '/ənt/ (Huyền)', rule: '[a] trong [ant] không nhấn đọc nhẹ /ə/ ⇒ [phant] = /fənt/, [lant] = /lənt/', tone: 'blue' },
];

export const B49_SINGLE_CONSONANT_CLUSTERS = [
  { cluster: 'ph', sound: '/f/', example: 'elephant', ipa: '/ˈe.lɪ.fənt/' },
  { cluster: 'br', sound: '/br/', example: 'celebrant', ipa: '/ˈse.lɪ.brənt/' },
  { cluster: 'cr', sound: '/kr/', example: 'sacrament', ipa: '/ˈsæ.krə.mənt/' },
  { cluster: 'dr', sound: '/dr/', example: 'quadrant', ipa: '/ˈkwɒ.drənt/' },
  { cluster: 'gr', sound: '/ɡr/', example: 'emigrant', ipa: '/ˈe.mɪ.ɡrənt/' },
  { cluster: 'tr', sound: '/tr/', example: 'restaurant', ipa: '/ˈre.strənt/' },
];

export const B49_TABLE1_ANT: StressRuleWord168[] = [
  { word: 'aberrant', ipa: '/æˈbe.rənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'rr (2 PA) trước [ant] → nhấn [be]', table: 1 },
  { word: 'ascendant', ipa: '/əˈsen.dənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'nd (2 PA) trước [ant] → nhấn [cen]', table: 1 },
  { word: 'attendant', ipa: '/əˈten.dənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'nd (2 PA) trước [ant] → nhấn [ten]', table: 1 },
  { word: 'celebrant', ipa: '/ˈse.lɪ.brənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: '[br] coi là 1 PA → cách [ant] 1 âm!', table: 1 },
  { word: 'contestant', ipa: '/kənˈtes.tənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'st (2 PA) trước [ant] → nhấn [tes]', table: 1 },
  { word: 'propellant', ipa: '/prəˈpe.lənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'll (2 PA) trước [ant] → nhấn [pe]', table: 1 },
  { word: 'defendant', ipa: '/dɪˈfen.dənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'nd (2 PA) trước [ant] → nhấn [fen]', table: 1 },
  { word: 'dependant', ipa: '/dɪˈpen.dənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'nd (2 PA) trước [ant] → nhấn [pen]', table: 1 },
  { word: 'depressant', ipa: '/dɪˈpre.sənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'ss (2 PA) trước [ant] → nhấn [pre]', table: 1 },
  { word: 'descendant', ipa: '/dɪˈsen.dənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'nd (2 PA) trước [ant] → nhấn [cen]', table: 1 },
  { word: 'elegant', ipa: '/ˈe.lɪ.ɡənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: 'g (1 PA) trước [ant] → nhấn [e]', table: 1 },
  { word: 'petulant', ipa: '/ˈpe.tjʊ.lənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: 'l (1 PA) trước [ant] → nhấn [pe]', table: 1 },
  { word: 'elephant', ipa: '/ˈe.lɪ.fənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: '[ph] coi là 1 PA → nhấn [e]', table: 1 },
  { word: 'emigrant', ipa: '/ˈe.mɪ.ɡrənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: '[gr] coi là 1 PA → nhấn [e]', table: 1 },
  { word: 'expectant', ipa: '/ɪkˈspek.tənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'ct (2 PA) trước [ant] → nhấn [pec]', table: 1 },
  { word: 'hesitant', ipa: '/ˈhe.zɪ.tənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: 't (1 PA) trước [ant] → nhấn [he]', table: 1 },
  { word: 'mendicant', ipa: '/ˈmen.dɪ.kənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: 'c (1 PA) trước [ant] → nhấn [men]', table: 1 },
  { word: 'incessant', ipa: '/ɪnˈse.sənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'ss (2 PA) trước [ant] → nhấn [ce]', table: 1 },
  { word: 'accelerant', ipa: '/əkˈse.lə.rənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: 'r (1 PA) trước [ant] → nhấn [ce]', table: 1 },
  { word: 'irrelevant', ipa: '/ɪˈre.lɪ.vənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: 'v (1 PA) trước [ant] → nhấn [re]', table: 1 },
  { word: 'repentant', ipa: '/rɪˈpen.tənt/', pattern: '2_pa', stressLabel: 'Ngay trước [ant]', cue: 'nt (2 PA) trước [ant] → nhấn [pen]', table: 1 },
  { word: 'resonant', ipa: '/ˈre.zə.nənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: 'n (1 PA) trước [ant] → nhấn [re]', table: 1 },
  { word: 'restaurant', ipa: '/ˈre.strənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: 'nhấn âm 1 [re] → /ˈre.strənt/', table: 1 },
  { word: 'relevant', ipa: '/ˈre.lɪ.vənt/', pattern: '1_pa', stressLabel: 'Cách [ant] 1 âm', cue: 'v (1 PA) trước [ant] → nhấn [re]', table: 1 },
];

export const B49_TABLE2_IC_REVIEW: SimpleWord168[] = [
  { word: 'monastic', ipa: '/məˈnæs.tɪk/', cue: 'trước [ic] → [a] luôn đọc /æ/' },
  { word: 'practical', ipa: '/ˈpræk.tɪ.kəl/', cue: 'trước [ical] → nhấn [prac] /æ/' },
  { word: 'sabbatical', ipa: '/səˈbæ.tɪ.kəl/', cue: 'trước [ical] → nhấn [ba] /æ/' },
  { word: 'pedantic', ipa: '/pɪˈdæn.tɪk/', cue: 'trước [ic] → nhấn [dan] /æ/' },
  { word: 'plastic', ipa: '/ˈplæs.tɪk/', cue: 'trước [ic] → /æ/' },
  { word: 'romantic', ipa: '/rəʊˈmæn.tɪk/', cue: 'trước [ic] → nhấn [man] /æ/' },
  { word: 'semantic', ipa: '/sɪˈmæn.tɪk/', cue: 'trước [ic] → nhấn [man] /æ/' },
  { word: 'satanic', ipa: '/səˈtæ.nɪk/', cue: 'trước [ic] → nhấn [ta] /æ/' },
  { word: 'radical', ipa: '/ˈræ.dɪ.kəl/', cue: 'trước [ical] → nhấn [ra] /æ/' },
  { word: 'scholastic', ipa: '/skəˈlæs.tɪk/', cue: '[ch]=/k/, trước [ic] → /æ/' },
  { word: 'sporadic', ipa: '/spəˈræ.dɪk/', cue: 'trước [ic] → nhấn [ra] /æ/' },
  { word: 'seraphic', ipa: '/seˈræ.fɪk/', cue: '[ph]=/f/, trước [ic] → /æ/' },
  { word: 'organic', ipa: '/ɔːˈɡæ.nɪk/', cue: 'trước [ic] → nhấn [ga] /æ/' },
  { word: 'volcanic', ipa: '/vɒlˈkæ.nɪk/', cue: 'trước [ic] → nhấn [ca] /æ/' },
  { word: 'syntactic', ipa: '/sɪnˈtæk.tɪk/', cue: 'trước [ic] → nhấn [tac] /æ/' },
  { word: 'titanic', ipa: '/taɪˈtæ.nɪk/', cue: 'trước [ic] → nhấn [ta] /æ/' },
];

// =========================================================================
// CHẶNG 7 · TRANG 186 – 188 · BÀI 50: comedian – potential ([ia])
// =========================================================================

export const B50_MINDMAP: MindmapBranch168[] = [
  { step: '1. Trọng âm', label: 'Ngay trước [ia]', rule: 'Từ có [ia, ien, io, iu] → trọng âm (\') rơi vào nguyên âm ngay trước nó', tone: 'red' },
  { step: '2. Âm [e]', label: '/iː/ vs /e/', rule: '[e] + 1 phụ âm (trừ R) + [ia, ie, io, iu] → /iː/ (comedian); 2 PA → /e/ (potential)', tone: 'amber' },
  { step: '3. Âm [ia]', label: '/i.ə/ vs /ə/', rule: 'Sau [s, g, c, t] → /ə/ (potential); phụ âm khác → /i.ə/ (comedian)', tone: 'emerald' },
  { step: '4. Âm [c]', label: '/k/', rule: '[c] đứng trước [o] thuộc TH còn lại → /k/ (comedian: /kəˈmiː.di.ən/)', tone: 'blue' },
];

export const B50_PRACTICE_WORDS: VowelEReflexWord168[] = [
  // Bảng 1 (Trang 188) — 18 từ /e/ & 2 từ /iː/ (tragedian, magnesia)
  { word: 'Belgian', ipa: '/ˈbel.dʒən/', sound: '/e/', cue: 'e + lg (2 PA) + ia → /e/, [g]+ia=/dʒə/', table: 1 },
  { word: 'dementia', ipa: '/dɪˈmen.ʃə/', sound: '/e/', cue: 'e + nt (2 PA) + ia → /e/, [t]+ia=/ʃə/', table: 1 },
  { word: 'biennial', ipa: '/baɪˈe.nɪ.əl/', sound: '/e/', cue: 'e + nn (2 PA) + ia → /e/', table: 1 },
  { word: 'millennial', ipa: '/mɪˈle.ni.əl/', sound: '/e/', cue: 'e + nn (2 PA) + ia → /e/', table: 1 },
  { word: 'centennial', ipa: '/senˈte.ni.əl/', sound: '/e/', cue: 'e + nn (2 PA) + ia → /e/', table: 1 },
  { word: 'compendia', ipa: '/kəmˈpen.dɪə/', sound: '/e/', cue: 'e + nd (2 PA) + ia → /e/', table: 1 },
  { word: 'lesbian', ipa: '/ˈlez.bɪ.ən/', sound: '/e/', cue: 'e + sb (2 PA) + ia → /e/', table: 1 },
  { word: 'enviable', ipa: '/ˈen.vɪ.ə.bl/', sound: '/e/', cue: 'e + nv (2 PA) + ia → /e/', table: 1 },
  { word: 'equestrian', ipa: '/ɪˈkwe.strɪ.ən/', sound: '/e/', cue: 'e + str (nhiều PA) + ia → /e/', table: 1 },
  { word: 'essential', ipa: '/ɪˈsen.ʃəl/', sound: '/e/', cue: 'e + nt (2 PA) + ia → /e/, [ia]→/ə/', table: 1 },
  { word: 'perennial', ipa: '/pəˈre.ni.əl/', sound: '/e/', cue: 'e + nn (2 PA) + ia → /e/', table: 1 },
  { word: 'millennia', ipa: '/mɪˈle.nɪ.ə/', sound: '/e/', cue: 'e + nn (2 PA) + ia → /e/', table: 1 },
  { word: 'potential', ipa: '/pəʊˈten.ʃəl/', sound: '/e/', cue: 'e + nt (2 PA) + ia → /e/, [t]+ia=/ʃə/', table: 1 },
  { word: 'pedestrian', ipa: '/pɪˈde.strɪ.ən/', sound: '/e/', cue: 'e + str + ia → /e/', table: 1 },
  { word: 'sequential', ipa: '/sɪˈkwen.ʃəl/', sound: '/e/', cue: 'e + nt (2 PA) + ia → /e/', table: 1 },
  { word: 'tragedian', ipa: '/trəˈdʒiː.di.ən/', sound: '/iː/', cue: 'Săn trúng! e + d (1 PA) + ia → /iː/', table: 1 },
  { word: 'potentially', ipa: '/pəʊˈten.ʃə.li/', sound: '/e/', cue: 'e + nt (2 PA) + ia → /e/', table: 1 },
  { word: 'prudential', ipa: '/pruˈden.ʃəl/', sound: '/e/', cue: 'e + nt (2 PA) + ia → /e/', table: 1 },
  { word: 'magnesia', ipa: '/mæɡˈniː.ʃə/', sound: '/iː/', cue: 'Săn trúng! e + s (1 PA) + ia → /iː/', table: 1 },
  { word: 'terrestrial', ipa: '/tɪˈres.trɪ.əl/', sound: '/e/', cue: 'e + str + ia → /e/', table: 1 },
  // Bảng 2 (Trang 188) — 3 từ /e/ & 17 từ /iː/
  { word: 'thespian', ipa: '/ˈθes.pɪ.ən/', sound: '/e/', cue: 'e + sp (2 PA) + ia → /e/', table: 2 },
  { word: 'torrential', ipa: '/təˈren.ʃəl/', sound: '/e/', cue: 'e + nt (2 PA) + ia → /e/', table: 2 },
  { word: 'triennial', ipa: '/traɪˈe.ni.əl/', sound: '/e/', cue: 'e + nn (2 PA) + ia → /e/', table: 2 },
  { word: 'Armenia', ipa: '/ɑːˈmiː.nɪ.ə/', sound: '/iː/', cue: 'e + n (1 PA) + ia → /iː/', table: 2 },
  { word: 'allegiance', ipa: '/əˈliː.dʒəns/', sound: '/iː/', cue: 'e + g (1 PA) + ia → /iː/, [g]+ia=/dʒə/', table: 2 },
  { word: 'alleviate', ipa: '/əˈliː.vɪ.eɪt/', sound: '/iː/', cue: 'e + v (1 PA) + ia → /iː/', table: 2 },
  { word: 'alleviating', ipa: '/əˈliː.vɪ.eɪ.tɪŋ/', sound: '/iː/', cue: 'e + v (1 PA) + ia → /iː/', table: 2 },
  { word: 'congenial', ipa: '/kənˈdʒiː.ni.əl/', sound: '/iː/', cue: 'e + n (1 PA) + ia → /iː/', table: 2 },
  { word: 'appreciable', ipa: '/əˈpriː.ʃə.bl/', sound: '/iː/', cue: 'e + c (1 PA) + ia → /iː/, [c]+ia=/ʃə/', table: 2 },
  { word: 'appreciating', ipa: '/əˈpriː.ʃɪ.eɪ.tɪŋ/', sound: '/iː/', cue: 'e + c (1 PA) + ia → /iː/', table: 2 },
  { word: 'appreciative', ipa: '/əˈpriː.ʃə.tɪv/', sound: '/iː/', cue: 'e + c (1 PA) + ia → /iː/', table: 2 },
  { word: 'genial', ipa: '/ˈdʒiː.ni.əl/', sound: '/iː/', cue: 'e + n (1 PA) + ia → /iː/', table: 2 },
  { word: 'bohemian', ipa: '/bəʊˈhiː.mi.ən/', sound: '/iː/', cue: 'e + m (1 PA) + ia → /iː/', table: 2 },
  { word: 'breviary', ipa: '/ˈbriː.vi.ə.ri/', sound: '/iː/', cue: 'e + v (1 PA) + ia → /iː/', table: 2 },
  { word: 'comedian', ipa: '/kəˈmiː.di.ən/', sound: '/iː/', cue: 'e + d (1 PA) + ia → /iː/', table: 2 },
  { word: 'media', ipa: '/ˈmiː.di.ə/', sound: '/iː/', cue: 'e + d (1 PA) + ia → /iː/', table: 2 },
  { word: 'deviance', ipa: '/ˈdiː.vɪ.əns/', sound: '/iː/', cue: 'e + v (1 PA) + ia → /iː/', table: 2 },
  { word: 'deviant', ipa: '/ˈdiː.vɪ.ənt/', sound: '/iː/', cue: 'e + v (1 PA) + ia → /iː/', table: 2 },
  { word: 'deviating', ipa: '/ˈdiː.vɪ.eɪ.tɪŋ/', sound: '/iː/', cue: 'e + v (1 PA) + ia → /iː/', table: 2 },
  { word: 'mediator', ipa: '/ˈmiː.dɪ.eɪ.tə/', sound: '/iː/', cue: 'e + d (1 PA) + ia → /iː/', table: 2 },
];
