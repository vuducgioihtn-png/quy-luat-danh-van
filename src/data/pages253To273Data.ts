// Dữ liệu chi tiết từ Trang 253 đến Trang 273 sách "Quy luật Đánh vần Tiếng Anh"
// PHẦN V (hoàn tất): Bài 72 – 73 ([y] & [i, y] → /aɪ/)
// PHẦN VI (khởi động): Nguyên âm [o] — Bài 74 – 78 (/əʊ/ vs /ɒ/, [t], [c], [oa])

export interface MindmapBranch253 {
  index: string;
  label: string;
  detail: string;
  tone: 'red' | 'amber' | 'emerald' | 'purple';
}

export interface ConsonantBranch253 {
  id: string;
  num: string;
  sound: string;
  rule: string;
  examples: { word: string; ipa: string; note?: string }[];
  tone: 'red' | 'amber' | 'emerald' | 'purple';
}

export interface SimpleWord253 {
  word: string;
  ipa: string;
  table: 1 | 2 | 3;
  tag?: string;
  note?: string;
  highlight?: boolean;
}

export interface YAiWord253 {
  word: string;
  ipa: string;
  rule: 'fy' | 'y_1pa_eo' | 'y_vowel' | 'y_end' | 'y_cluster';
  table: 1 | 2 | 3 | 4;
  note?: string;
  highlight?: boolean;
}

export interface IYRuleWord253 {
  word: string;
  ipa: string;
  rule: 'iv' | 'i_1pa_v';
  toneMark: 'sac' | 'huyen';
  note?: string;
  highlight?: boolean;
}

export interface OContrastWord253 {
  word: string;
  ipa: string;
  oSound: 'ou' | 'o_short';
  table: 1 | 2 | 3;
  ateType?: 'verb' | 'adj_noun';
  note?: string;
  highlight?: boolean;
}

export interface QuizItem253 {
  word: string;
  ipa: string;
  prompt: string;
  options: [string, string];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 253 – 255 · BÀI 72: QUY LUẬT [y] ĐỌC LÀ /aɪ/
// =========================================================================

export const B72_MINDMAP: MindmapBranch253[] = [
  {
    index: '1',
    label: 'Đuôi [fy]',
    detail: "Trọng âm (') cách [fy] 1 âm tiết · [fy] đọc /faɪ/ thêm dấu huyền",
    tone: 'red',
  },
  {
    index: '2',
    label: '[y]+1 PA+[e,o]',
    detail: 'Giống [i]+1 PA+[e]: [y] đọc /aɪ/ (rhyme, nylon, python, hyphen, enzyme)',
    tone: 'amber',
  },
  {
    index: '3',
    label: '[y] + Nguyên âm',
    detail: '[y] đi liền nguyên âm → đọc /aɪ/ (lyon, cyan, hygiene, cyanide)',
    tone: 'emerald',
  },
  {
    index: '4',
    label: '[y] cuối có (\')',
    detail: 'Từ ngắn hoặc nhấn vào [y] cuối → đọc /aɪ/ (dry, apply, rely, supply)',
    tone: 'purple',
  },
];

export const B72_PRACTICE_WORDS: YAiWord253[] = [
  // QUY LUẬT 1 · Bảng từ ① (Trang 253 · 20 từ đuôi [fy])
  { word: 'specify', ipa: '/ˈspe.sɪ.faɪ/', rule: 'fy', table: 1, note: '[c]+i → /s/' },
  { word: 'amplify', ipa: '/ˈæm.plɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'crucify', ipa: '/ˈkruː.sɪ.faɪ/', rule: 'fy', table: 1, note: '[c]+i → /s/' },
  { word: 'glorify', ipa: '/ˈɡlɔː.rɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'certify', ipa: '/ˈsɜː.tɪ.faɪ/', rule: 'fy', table: 1, note: '[c]+e → /s/' },
  { word: 'clarify', ipa: '/ˈklæ.rɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'classify', ipa: '/ˈklæ.sɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'codify', ipa: '/ˈkɒ.dɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'dignify', ipa: '/ˈdɪɡ.nɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'horrify', ipa: '/ˈhɒ.rɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'edify', ipa: '/ˈe.dɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'satisfy', ipa: '/ˈsæ.tɪs.faɪ/', rule: 'fy', table: 1 },
  { word: 'justify', ipa: '/ˈdʒʌ.stɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'magnify', ipa: '/ˈmæɡ.nɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'simplify', ipa: '/ˈsɪm.plɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'modify', ipa: '/ˈmɒ.dɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'mortify', ipa: '/ˈmɔː.tɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'mummify', ipa: '/ˈmʌ.mɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'terrify', ipa: '/ˈte.rɪ.faɪ/', rule: 'fy', table: 1 },
  { word: 'notify', ipa: '/ˈnəʊ.tɪ.faɪ/', rule: 'fy', table: 1 },

  // QUY LUẬT 1 · Bảng từ ② (Trang 254 · 20 từ đuôi [fy])
  { word: 'pacify', ipa: '/ˈpæ.sɪ.faɪ/', rule: 'fy', table: 2, note: '[c]+i → /s/' },
  { word: 'scarify', ipa: '/ˈskeə.rɪ.faɪ/', rule: 'fy', table: 2, highlight: true, note: '[a]+r → /eə/' },
  { word: 'signify', ipa: '/ˈsɪɡ.nɪ.faɪ/', rule: 'fy', table: 2, note: '[g] vẫn đọc /ɡ/!' },
  { word: 'unify', ipa: '/ˈjuː.nɪ.faɪ/', rule: 'fy', table: 2 },
  { word: 'verify', ipa: '/ˈve.rɪ.faɪ/', rule: 'fy', table: 2 },
  { word: 'purify', ipa: '/ˈpjʊə.rɪ.faɪ/', rule: 'fy', table: 2, highlight: true, note: '[u]+r → /jʊə/' },
  { word: 'testify', ipa: '/ˈte.stɪ.faɪ/', rule: 'fy', table: 2 },
  { word: 'quantify', ipa: '/ˈkwɒn.tɪ.faɪ/', rule: 'fy', table: 2, note: '[qu]+a → /kwɒ/' },
  { word: 'typify', ipa: '/ˈtɪ.pɪ.faɪ/', rule: 'fy', table: 2 },
  { word: 'vilify', ipa: '/ˈvɪ.lɪ.faɪ/', rule: 'fy', table: 2 },
  { word: 'stultify', ipa: '/ˈstʌl.tɪ.faɪ/', rule: 'fy', table: 2 },
  { word: 'sanctify', ipa: '/ˈsæŋk.tɪ.faɪ/', rule: 'fy', table: 2, note: '[n]+/k/ → /ŋ/' },
  { word: 'qualify', ipa: '/ˈkwɒ.lɪ.faɪ/', rule: 'fy', table: 2, note: '[qu]+a → /kwɒ/' },
  { word: 'acidify', ipa: '/əˈsɪ.dɪ.faɪ/', rule: 'fy', table: 2, note: 'Nhấn âm 2 [ci]' },
  { word: 'intensify', ipa: '/ɪnˈten.sɪ.faɪ/', rule: 'fy', table: 2, note: 'Nhấn âm 2 [ten]' },
  { word: 'identify', ipa: '/aɪˈden.tɪ.faɪ/', rule: 'fy', table: 2, highlight: true, note: '2 âm /aɪ/: ai-đén-tì-fài' },
  { word: 'personify', ipa: '/pɜːˈsɒ.nɪ.faɪ/', rule: 'fy', table: 2, note: 'Nhấn âm 2 [so]' },
  { word: 'solidify', ipa: '/səˈlɪ.dɪ.faɪ/', rule: 'fy', table: 2, note: 'Nhấn âm 2 [li]' },
  { word: 'diversify', ipa: '/daɪˈvɜː.sɪ.faɪ/', rule: 'fy', table: 2, highlight: true, note: '2 âm /aɪ/: đai-vớ-sì-fài' },
  { word: 'exemplify', ipa: '/ɪɡˈzem.plɪ.faɪ/', rule: 'fy', table: 2, highlight: true, note: '[x] giữa 2 NA → /ɡz/' },

  // QUY LUẬT 2 · Bảng từ ① (Trang 254 · 20 từ)
  { word: 'dry', ipa: '/draɪ/', rule: 'y_end', table: 3 },
  { word: 'fry', ipa: '/fraɪ/', rule: 'y_end', table: 3 },
  { word: 'rhyme', ipa: '/raɪm/', rule: 'y_1pa_eo', table: 3, note: '[h] câm · [y]+m+e' },
  { word: 'rely', ipa: '/rɪˈlaɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [ly]' },
  { word: 'apply', ipa: '/əˈplaɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [ply]' },
  { word: 'comply', ipa: '/kəmˈplaɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [ply]' },
  { word: 'decry', ipa: '/dɪˈkraɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [cry]' },
  { word: 'defy', ipa: '/dɪˈfaɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [fy]' },
  { word: 'deny', ipa: '/dɪˈnaɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [ny]' },
  { word: 'supply', ipa: '/səˈplaɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [ply]' },
  { word: 'espy', ipa: '/ɪˈspaɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [spy]' },
  { word: 'imply', ipa: '/ɪmˈplaɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [ply]' },
  { word: 'reply', ipa: '/rɪˈplaɪ/', rule: 'y_end', table: 3, note: 'Nhấn âm 2 [ply]' },
  { word: 'nylon', ipa: '/ˈnaɪ.lən/', rule: 'y_1pa_eo', table: 3, note: '[y]+l+o' },
  { word: 'syphon', ipa: '/ˈsaɪ.fən/', rule: 'y_1pa_eo', table: 3, note: '[y]+ph+o' },
  { word: 'lyon', ipa: '/ˈlaɪ.ən/', rule: 'y_vowel', table: 3, note: '[y]+o' },
  { word: 'pylon', ipa: '/ˈpaɪ.lən/', rule: 'y_1pa_eo', table: 3, note: '[y]+l+o' },
  { word: 'python', ipa: '/ˈpaɪ.θən/', rule: 'y_1pa_eo', table: 3, note: '[y]+th+o' },
  { word: 'hyphen', ipa: '/ˈhaɪ.fən/', rule: 'y_1pa_eo', table: 3, note: '[y]+ph+e' },
  { word: 'gyro', ipa: '/ˈdʒaɪə.rəʊ/', rule: 'y_1pa_eo', table: 3, note: '[g]+y → /dʒ/' },

  // QUY LUẬT 2 · Bảng từ ② (Trang 255 · 20 từ)
  { word: 'cyan', ipa: '/ˈsaɪ.ən/', rule: 'y_vowel', table: 4, note: '[c]+y → /s/ · [y]+a' },
  { word: 'cycle', ipa: '/ˈsaɪ.kl/', rule: 'y_cluster', table: 4, note: '[y]+[cl] → /aɪ/' },
  { word: 'cyclic', ipa: '/ˈsaɪ.klɪk/', rule: 'y_cluster', table: 4, note: '[y]+[cl] → /aɪ/' },
  { word: 'cyclist', ipa: '/ˈsaɪ.klɪst/', rule: 'y_cluster', table: 4, note: '[y]+[cl] → /aɪ/' },
  { word: 'cypher', ipa: '/ˈsaɪ.fə/', rule: 'y_1pa_eo', table: 4, note: '[y]+ph+e' },
  { word: 'enzyme', ipa: '/ˈen.zaɪm/', rule: 'y_1pa_eo', table: 4, note: '[y]+m+e (dấu huyền)' },
  { word: 'hygiene', ipa: '/ˈhaɪ.dʒiːn/', rule: 'y_cluster', table: 4, note: '[g]+i → /dʒ/' },
  { word: 'gyrate', ipa: '/ˈdʒaɪə.rət/', rule: 'y_1pa_eo', table: 4, note: '[g]+y → /dʒ/' },
  { word: 'dynamite', ipa: '/ˈdaɪ.nə.maɪt/', rule: 'y_cluster', table: 4, highlight: true, note: '2 âm /aɪ/' },
  { word: 'dynamic', ipa: '/daɪˈnæ.mɪk/', rule: 'y_cluster', table: 4, note: 'Nhấn [na], [dy] dấu huyền' },
  { word: 'hydrology', ipa: '/haɪˈdrɒ.lə.dʒi/', rule: 'y_cluster', table: 4, note: '[ydr] không nhấn → huyền' },
  { word: 'hydroxide', ipa: '/haɪˈdrɒk.saɪd/', rule: 'y_cluster', table: 4, highlight: true, note: '2 âm /aɪ/ · [x]→/ks/' },
  { word: 'espying', ipa: '/ɪˈspaɪ.ɪŋ/', rule: 'y_vowel', table: 4, note: '[y]+i' },
  { word: 'implying', ipa: '/ɪmˈplaɪ.ɪŋ/', rule: 'y_vowel', table: 4, note: '[y]+i' },
  { word: 'decrying', ipa: '/dɪˈkraɪ.ɪŋ/', rule: 'y_vowel', table: 4, note: '[y]+i' },
  { word: 'supplying', ipa: '/səˈplaɪ.ɪŋ/', rule: 'y_vowel', table: 4, note: '[y]+i' },
  { word: 'applying', ipa: '/əˈplaɪ.ɪŋ/', rule: 'y_vowel', table: 4, note: '[y]+i' },
  { word: 'belying', ipa: '/bɪˈlaɪ.ɪŋ/', rule: 'y_vowel', table: 4, note: '[y]+i' },
  { word: 'cyanide', ipa: '/ˈsaɪ.ə.naɪd/', rule: 'y_vowel', table: 4, highlight: true, note: '2 âm /aɪ/ · [y]+a' },
  { word: 'cyanogen', ipa: '/saɪˈæ.nə.dʒɪn/', rule: 'y_vowel', table: 4, note: '[y]+a không nhấn → huyền' },
];

// =========================================================================
// CHẶNG 2 · TRANG 256 – 258 · BÀI 73: QUY LUẬT [i, y] ĐỌC LÀ /aɪ/
// =========================================================================

export const B73_MINDMAP: MindmapBranch253[] = [
  {
    index: '1',
    label: 'Quy luật 1',
    detail: '[i, y] + nguyên âm ⇒ [i, y] đọc /aɪ/ (society, priority, biology, trial)',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Quy luật 2',
    detail: '[i, y] + 1 phụ âm + [a, e, o, y] ⇒ đọc /aɪ/ (minor, minority, tiny, China)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Có trọng âm',
    detail: 'Thêm DẤU SẮC vào /aɪ/ (society → sái, minor → mái, diary → đái)',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Không nhấn',
    detail: 'Thêm DẤU HUYỀN vào /aɪ/ (priority → prài, minority → mài, biology → bài)',
    tone: 'purple',
  },
];

export const B73_PRACTICE_WORDS: IYRuleWord253[] = [
  // Bảng từ ① (Trang 257 · 24 từ [i] đi với nguyên âm)
  { word: 'fiery', ipa: '/ˈfaɪ.ə.ri/', rule: 'iv', toneMark: 'sac', note: '[i]+e' },
  { word: 'diary', ipa: '/ˈdaɪ.ə.ri/', rule: 'iv', toneMark: 'sac', note: '[i]+a' },
  { word: 'dietary', ipa: '/ˈdaɪ.ə.tə.ri/', rule: 'iv', toneMark: 'sac', note: '[i]+e' },
  { word: 'biopsy', ipa: '/ˈbaɪ.ɒp.si/', rule: 'iv', toneMark: 'sac', note: '[i]+o' },
  { word: 'impiety', ipa: '/ɪmˈpaɪ.ə.ti/', rule: 'iv', toneMark: 'sac', note: 'Cách [ty] 1 âm → [pi]' },
  { word: 'society', ipa: '/səˈsaɪ.ə.ti/', rule: 'iv', toneMark: 'sac', highlight: true, note: 'Từ mẫu Quy luật 1' },
  { word: 'sobriety', ipa: '/səʊˈbraɪ.ə.ti/', rule: 'iv', toneMark: 'sac', note: 'Cách [ty] 1 âm → [bri]' },
  { word: 'priory', ipa: '/ˈpraɪ.ə.ri/', rule: 'iv', toneMark: 'sac', note: '[i]+o' },
  { word: 'piety', ipa: '/ˈpaɪ.ə.ti/', rule: 'iv', toneMark: 'sac', note: '[i]+e' },
  { word: 'friary', ipa: '/ˈfraɪ.ə.ri/', rule: 'iv', toneMark: 'sac', note: '[i]+a' },
  { word: 'trial', ipa: '/ˈtraɪ.əl/', rule: 'iv', toneMark: 'sac', note: '[i]+a' },
  { word: 'giant', ipa: '/ˈdʒaɪ.ənt/', rule: 'iv', toneMark: 'sac', note: '[g]+i → /dʒ/' },
  { word: 'anxiety', ipa: '/æŋˈzaɪ.ə.ti/', rule: 'iv', toneMark: 'sac', note: '[x] → /ɡz/ hoặc /ŋz/' },
  { word: 'dialysis', ipa: '/daɪˈæ.lɪ.sɪs/', rule: 'iv', toneMark: 'huyen', note: 'Không nhấn → đài' },
  { word: 'variety', ipa: '/vəˈraɪ.ə.ti/', rule: 'iv', toneMark: 'sac', note: 'Cách [ty] 1 âm → [ri]' },
  { word: 'propriety', ipa: '/prəˈpraɪ.ə.ti/', rule: 'iv', toneMark: 'sac', note: 'Cách [ty] 1 âm → [pri]' },
  { word: 'biology', ipa: '/baɪˈɒ.lə.dʒi/', rule: 'iv', toneMark: 'huyen', note: 'Không nhấn → bài' },
  { word: 'biometry', ipa: '/baɪˈɒ.mɪ.tri/', rule: 'iv', toneMark: 'huyen', note: 'Không nhấn → bài' },
  { word: 'biography', ipa: '/baɪˈɒ.ɡrə.fi/', rule: 'iv', toneMark: 'huyen', note: 'Không nhấn → bài' },
  { word: 'priority', ipa: '/praɪˈɒ.rɪ.ti/', rule: 'iv', toneMark: 'huyen', highlight: true, note: 'Từ mẫu dấu huyền (p.256: /ɔː/)' },
  { word: 'diagram', ipa: '/ˈdaɪ.ə.ɡræm/', rule: 'iv', toneMark: 'sac', note: '[i]+a' },
  { word: 'diagnose', ipa: '/ˈdaɪ.əɡ.nəʊz/', rule: 'iv', toneMark: 'sac', note: '[i]+a' },
  { word: 'triathlon', ipa: '/traɪˈæθ.lɒn/', rule: 'iv', toneMark: 'huyen', note: 'Không nhấn → trài' },
  { word: 'triangle', ipa: '/ˈtraɪ.æŋ.ɡl/', rule: 'iv', toneMark: 'sac', note: '[n]+/ɡ/ → /ŋ/' },

  // Bảng từ ② (Trang 258 · 24 từ [i] + 1 phụ âm + nguyên âm)
  { word: 'tiny', ipa: '/ˈtaɪ.ni/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+n+y' },
  { word: 'lino', ipa: '/ˈlaɪ.nəʊ/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+n+o' },
  { word: 'minor', ipa: '/ˈmaɪ.nə/', rule: 'i_1pa_v', toneMark: 'sac', highlight: true, note: 'Từ mẫu Quy luật 2' },
  { word: 'rhino', ipa: '/ˈraɪ.nəʊ/', rule: 'i_1pa_v', toneMark: 'sac', note: '[h] câm · [i]+n+o' },
  { word: 'Friday', ipa: '/ˈfraɪ.deɪ/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+d+a' },
  { word: 'primate', ipa: '/ˈpraɪ.mət/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+m+a' },
  { word: 'primal', ipa: '/ˈpraɪ.məl/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+m+a' },
  { word: 'tidy', ipa: '/ˈtaɪ.di/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+d+y' },
  { word: 'primacy', ipa: '/ˈpraɪ.mə.si/', rule: 'i_1pa_v', toneMark: 'sac', note: '[c]+y → /s/' },
  { word: 'primary', ipa: '/ˈpraɪ.mə.ri/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+m+a' },
  { word: 'briny', ipa: '/ˈbraɪ.ni/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+n+y' },
  { word: 'China', ipa: '/ˈtʃaɪ.nə/', rule: 'i_1pa_v', toneMark: 'sac', note: '[ch] → /tʃ/ · [i]+n+a' },
  { word: 'ivory', ipa: '/ˈaɪ.və.ri/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+v+o' },
  { word: 'liberia', ipa: '/laɪˈbɪə.rɪ.ə/', rule: 'i_1pa_v', toneMark: 'huyen', note: 'Không nhấn → lài' },
  { word: 'horizon', ipa: '/həˈraɪ.zn/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+z+o' },
  { word: 'bicycle', ipa: '/ˈbaɪ.sɪ.kl/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+c+y' },
  { word: 'tricycle', ipa: '/ˈtraɪ.sɪ.kl/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+c+y' },
  { word: 'binary', ipa: '/ˈbaɪ.nə.ri/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+n+a' },
  { word: 'bribery', ipa: '/ˈbraɪ.bə.ri/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+b+e' },
  { word: 'finery', ipa: '/ˈfaɪ.nə.ri/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+n+e' },
  { word: 'dinosaur', ipa: '/ˈdaɪ.nəʊ.sɔː/', rule: 'i_1pa_v', toneMark: 'sac', note: '[i]+n+o' },
  { word: 'rhinoceros', ipa: '/raɪˈnɒ.sə.rəs/', rule: 'i_1pa_v', toneMark: 'huyen', note: 'Không nhấn → rài' },
  { word: 'criteria', ipa: '/kraɪˈtɪə.rɪ.ə/', rule: 'i_1pa_v', toneMark: 'huyen', note: 'Không nhấn → crài' },
  { word: 'minority', ipa: '/maɪˈnɒ.rɪ.ti/', rule: 'i_1pa_v', toneMark: 'huyen', highlight: true, note: 'Từ mẫu dấu huyền (p.257: /ɔː/)' },
];

// =========================================================================
// CHẶNG 3 · TRANG 259 – 262 · PHẦN VI · BÀI 74: note – not & Phụ âm [t]
// =========================================================================

export const B74_CONSONANT_T_BRANCHES: ConsonantBranch253[] = [
  {
    id: 't_sh',
    num: 'Bước 1',
    sound: '/ʃ/',
    rule: '[t] đứng ngay trước [ia, ie, io] → [t] biến thành /ʃ/',
    examples: [
      { word: 'negotiate', ipa: '/nəˈɡəʊ.ʃi.eɪt/', note: '[t] + [ia] → /ʃ/' },
      { word: 'patient', ipa: '/ˈpeɪ.ʃənt/', note: '[t] + [ie] → /ʃ/' },
      { word: 'nation', ipa: '/ˈneɪ.ʃən/', note: '[t] + [io] → /ʃ/' },
    ],
    tone: 'red',
  },
  {
    id: 't_ch',
    num: 'Bước 2',
    sound: '/tʃ/',
    rule: '[t] + [u] thuộc âm KHÔNG NHẤN trọng âm → [t] đọc /tʃ/',
    examples: [
      { word: 'nature', ipa: '/ˈneɪ.tʃə/', note: '[tu] không nhấn → /tʃ/' },
      { word: 'actual', ipa: '/ˈæk.tʃu.əl/', note: '[tu] không nhấn → /tʃ/' },
      { word: 'century', ipa: '/ˈsen.tʃə.ri/', note: '[tu] không nhấn → /tʃ/' },
    ],
    tone: 'amber',
  },
  {
    id: 't_t',
    num: 'Bước 3',
    sound: '/t/',
    rule: 'Không rơi vào Bước 1 & Bước 2 → [t] giữ nguyên là /t/',
    examples: [
      { word: 'note', ipa: '/nəʊt/', note: '[t] giữ nguyên /t/' },
      { word: 'not', ipa: '/nɒt/', note: '[t] giữ nguyên /t/' },
      { word: 'vote', ipa: '/vəʊt/', note: '[t] giữ nguyên /t/' },
    ],
    tone: 'emerald',
  },
];

export const B74_MINDMAP: MindmapBranch253[] = [
  {
    index: '1',
    label: 'Trọng âm',
    detail: 'Từ 1 âm tiết nên không cần xác định vị trí trọng âm',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o]',
    detail: '[o] + 1 phụ âm (trừ R) + [e] ⇒ [o] đọc là /əʊ/ (còn lại đọc /ɒ/)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [n] & [t]',
    detail: '[n] không đọc /ŋ/ → giữ /n/; [t] không trước [ia,ie,io,u] → giữ /t/',
    tone: 'emerald',
  },
];

export const B74_PRACTICE_WORDS: SimpleWord253[] = [
  // Bảng từ ① (Trang 262 · 20 từ [o]+1 PA+[e] → /əʊ/)
  { word: 'bode', ipa: '/bəʊd/', table: 1 },
  { word: 'bole', ipa: '/bəʊl/', table: 1 },
  { word: 'bone', ipa: '/bəʊn/', table: 1 },
  { word: 'code', ipa: '/kəʊd/', table: 1, note: '[c]+o → /k/' },
  { word: 'Coke', ipa: '/kəʊk/', table: 1, note: '[c]+o → /k/' },
  { word: 'cole', ipa: '/kəʊl/', table: 1 },
  { word: 'cone', ipa: '/kəʊn/', table: 1 },
  { word: 'cope', ipa: '/kəʊp/', table: 1 },
  { word: 'cote', ipa: '/kəʊt/', table: 1 },
  { word: 'cove', ipa: '/kəʊv/', table: 1, highlight: true, note: '[ove] đọc /əʊv/ (không phải /ʌ/)' },
  { word: 'doge', ipa: '/dəʊdʒ/', table: 1, highlight: true, note: '[g]+e → /dʒ/' },
  { word: 'dole', ipa: '/dəʊl/', table: 1 },
  { word: 'dome', ipa: '/dəʊm/', table: 1 },
  { word: 'dope', ipa: '/dəʊp/', table: 1 },
  { word: 'dose', ipa: '/dəʊs/', table: 1, note: '[s] đọc /s/' },
  { word: 'dote', ipa: '/dəʊt/', table: 1 },
  { word: 'doze', ipa: '/dəʊz/', table: 1, note: '[z] đọc /z/' },
  { word: 'hole', ipa: '/həʊl/', table: 1 },
  { word: 'home', ipa: '/həʊm/', table: 1 },
  { word: 'hone', ipa: '/həʊn/', table: 1 },

  // Bảng từ ② (Trang 262 · 20 từ [o]+1 PA+[e] → /əʊ/)
  { word: 'Rome', ipa: '/rəʊm/', table: 2 },
  { word: 'pose', ipa: '/pəʊz/', table: 2, note: '[s] giữa 2 NA → /z/' },
  { word: 'lode', ipa: '/ləʊd/', table: 2 },
  { word: 'vote', ipa: '/vəʊt/', table: 2 },
  { word: 'mote', ipa: '/məʊt/', table: 2 },
  { word: 'note', ipa: '/nəʊt/', table: 2, highlight: true, note: 'Từ mẫu Bài 74' },
  { word: 'moke', ipa: '/məʊk/', table: 2 },
  { word: 'zone', ipa: '/zəʊn/', table: 2 },
  { word: 'tope', ipa: '/təʊp/', table: 2 },
  { word: 'sole', ipa: '/səʊl/', table: 2 },
  { word: 'node', ipa: '/nəʊd/', table: 2 },
  { word: 'choke', ipa: '/tʃəʊk/', table: 2, highlight: true, note: '[ch] → /tʃ/' },
  { word: 'woke', ipa: '/wəʊk/', table: 2 },
  { word: 'tote', ipa: '/təʊt/', table: 2 },
  { word: 'poke', ipa: '/pəʊk/', table: 2 },
  { word: 'clove', ipa: '/kləʊv/', table: 2, note: '[ove] đọc /əʊv/' },
  { word: 'tome', ipa: '/təʊm/', table: 2 },
  { word: 'tone', ipa: '/təʊn/', table: 2 },
  { word: 'robe', ipa: '/rəʊb/', table: 2 },
  { word: 'drove', ipa: '/drəʊv/', table: 2, note: '[ove] đọc /əʊv/' },
];

// =========================================================================
// CHẶNG 4 · TRANG 263 – 265 · BÀI 75: coding – nodding ([o] + [ing])
// =========================================================================

export const B75_MINDMAP: MindmapBranch253[] = [
  {
    index: '1',
    label: 'Trọng âm',
    detail: 'Từ 2 âm tiết có [ing] ở cuối → trọng âm rơi ngay vào âm đầu tiên (1)',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o]',
    detail: '[o]+1 PA (trừ R)+[ing] → /əʊ/ (coding); 2 PA trở lên → /ɒ/ (nodding)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [c]',
    detail: '[c] đứng trước [o] → đọc là /k/',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Âm [ng]',
    detail: 'Hậu tố [ing] luôn đọc /ɪŋ/ (đọc thêm dấu huyền thành "ình")',
    tone: 'purple',
  },
];

export const B75_PRACTICE_WORDS: OContrastWord253[] = [
  // Bảng từ ① (Trang 265 · 20 từ [o]+1 PA+[ing] → /əʊ/)
  { word: 'boding', ipa: '/ˈbəʊ.dɪŋ/', oSound: 'ou', table: 1 },
  { word: 'broking', ipa: '/ˈbrəʊ.kɪŋ/', oSound: 'ou', table: 1 },
  { word: 'choking', ipa: '/ˈtʃəʊ.kɪŋ/', oSound: 'ou', table: 1, note: '[ch] → /tʃ/' },
  { word: 'closing', ipa: '/ˈkləʊ.zɪŋ/', oSound: 'ou', table: 1, note: '[s] → /z/' },
  { word: 'cloning', ipa: '/ˈkləʊ.nɪŋ/', oSound: 'ou', table: 1 },
  { word: 'clothing', ipa: '/ˈkləʊ.ðɪŋ/', oSound: 'ou', table: 1, highlight: true, note: '[th] là 1 âm /ð/ → /əʊ/' },
  { word: 'coding', ipa: '/ˈkəʊ.dɪŋ/', oSound: 'ou', table: 1, highlight: true, note: 'Từ mẫu /əʊ/' },
  { word: 'coping', ipa: '/ˈkəʊ.pɪŋ/', oSound: 'ou', table: 1 },
  { word: 'doling', ipa: '/ˈdəʊ.lɪŋ/', oSound: 'ou', table: 1 },
  { word: 'doping', ipa: '/ˈdəʊ.pɪŋ/', oSound: 'ou', table: 1 },
  { word: 'dosing', ipa: '/ˈdəʊ.sɪŋ/', oSound: 'ou', table: 1, note: '[s] → /s/' },
  { word: 'doting', ipa: '/ˈdəʊ.tɪŋ/', oSound: 'ou', table: 1 },
  { word: 'dozing', ipa: '/ˈdəʊ.zɪŋ/', oSound: 'ou', table: 1 },
  { word: 'droning', ipa: '/ˈdrəʊ.nɪŋ/', oSound: 'ou', table: 1 },
  { word: 'droving', ipa: '/ˈdrəʊ.vɪŋ/', oSound: 'ou', table: 1 },
  { word: 'groping', ipa: '/ˈɡrəʊ.pɪŋ/', oSound: 'ou', table: 1 },
  { word: 'holing', ipa: '/ˈhəʊ.lɪŋ/', oSound: 'ou', table: 1 },
  { word: 'homing', ipa: '/ˈhəʊ.mɪŋ/', oSound: 'ou', table: 1 },
  { word: 'honing', ipa: '/ˈhəʊ.nɪŋ/', oSound: 'ou', table: 1 },
  { word: 'hoping', ipa: '/ˈhəʊ.pɪŋ/', oSound: 'ou', table: 1 },

  // Bảng từ ② (Trang 265 · 20 từ [o]+2 PA+[ing] → /ɒ/)
  { word: 'blocking', ipa: '/ˈblɒ.kɪŋ/', oSound: 'o_short', table: 2, note: '[ck] = 2 chữ PA' },
  { word: 'blotting', ipa: '/ˈblɒ.tɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'bobbing', ipa: '/ˈbɒ.bɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'bogging', ipa: '/ˈbɒ.ɡɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'bombing', ipa: '/ˈbɒ.mɪŋ/', oSound: 'o_short', table: 2, highlight: true, note: '[mb] → [b] thứ 2 câm' },
  { word: 'bonding', ipa: '/ˈbɒn.dɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'bossing', ipa: '/ˈbɒ.sɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'boxing', ipa: '/ˈbɒk.sɪŋ/', oSound: 'o_short', table: 2, highlight: true, note: '[x] = 2 âm /ks/ → /ɒ/' },
  { word: 'chopping', ipa: '/ˈtʃɒ.pɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'clocking', ipa: '/ˈklɒ.kɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'clogging', ipa: '/ˈklɒ.ɡɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'clotting', ipa: '/ˈklɒ.tɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'cocking', ipa: '/ˈkɒ.kɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'costing', ipa: '/ˈkɒs.tɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'coxing', ipa: '/ˈkɒk.sɪŋ/', oSound: 'o_short', table: 2, note: '[x] → /ks/' },
  { word: 'cropping', ipa: '/ˈkrɒ.pɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'crofting', ipa: '/ˈkrɒf.tɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'crossing', ipa: '/ˈkrɒ.sɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'docking', ipa: '/ˈdɒ.kɪŋ/', oSound: 'o_short', table: 2 },
  { word: 'dodging', ipa: '/ˈdɒ.dʒɪŋ/', oSound: 'o_short', table: 2, highlight: true, note: '[dg]+i → /dʒ/' },
];

// =========================================================================
// CHẶNG 5 · TRANG 266 – 268 · BÀI 76: negotiate – accommodate ([ate])
// =========================================================================

export const B76_MINDMAP: MindmapBranch253[] = [
  {
    index: '1',
    label: 'Trọng âm',
    detail: 'Quy luật dấu hiệu [ate] → trọng âm cách [ate] 1 âm tiết ([go] / [co])',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o]',
    detail: '[o]+1 PA (trừ R)+[ia] → /əʊ/ (negotiate); còn lại → /ɒ/ (accommodate)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [t]',
    detail: '[t] đứng trước [ia] → đọc là /ʃ/; các [t] còn lại giữ nguyên /t/',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Âm [ate]',
    detail: 'Động từ đọc /eɪt/ (negotiate); Tính từ / Danh từ đọc /ət/ (moderate)',
    tone: 'purple',
  },
];

export const B76_PRACTICE_WORDS: OContrastWord253[] = [
  // Bảng từ ① (Trang 268 · 20 từ)
  { word: 'abominate', ipa: '/əˈbɒ.mɪ.neɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'complicate', ipa: '/ˈkɒm.plɪ.keɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'chocolate', ipa: '/ˈtʃɒ.kə.lət/', oSound: 'o_short', table: 1, ateType: 'adj_noun', note: 'Danh từ → /ət/' },
  { word: 'nominate', ipa: '/ˈnɒ.mɪ.neɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'consecrate', ipa: '/ˈkɒn.sɪ.kreɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'conjugate', ipa: '/ˈkɒn.dʒʊ.ɡət/', oSound: 'o_short', table: 1, ateType: 'adj_noun', note: 'Tính từ → /ət/' },
  { word: 'congregate', ipa: '/ˈkɒŋ.ɡrɪ.ɡeɪt/', oSound: 'o_short', table: 1, ateType: 'verb', note: '[n]+/ɡ/ → /ŋ/' },
  { word: 'obligate', ipa: '/ˈɒb.lɪ.ɡeɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'corroborate', ipa: '/kəˈrɒ.bə.reɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'copulate', ipa: '/ˈkɒ.pjʊ.leɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'consulate', ipa: '/ˈkɒn.sjʊ.lət/', oSound: 'o_short', table: 1, ateType: 'adj_noun', note: 'Danh từ → /ət/' },
  { word: 'operate', ipa: '/ˈɒ.pə.reɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'immoderate', ipa: '/ɪˈmɒ.də.rət/', oSound: 'o_short', table: 1, ateType: 'adj_noun', note: 'Tính từ → /ət/' },
  { word: 'doctorate', ipa: '/ˈdɒk.tə.rət/', oSound: 'o_short', table: 1, ateType: 'adj_noun', note: 'Danh từ → /ət/' },
  { word: 'correlate', ipa: '/ˈkɒ.rɪ.leɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'obfuscate', ipa: '/ˈɒb.fəs.keɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'modulate', ipa: '/ˈmɒ.djʊ.leɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'moderate', ipa: '/ˈmɒ.də.rət/', oSound: 'o_short', table: 1, ateType: 'adj_noun', note: 'Tính từ → /ət/' },
  { word: 'dominate', ipa: '/ˈdɒ.mɪ.neɪt/', oSound: 'o_short', table: 1, ateType: 'verb' },
  { word: 'obstinate', ipa: '/ˈɒb.stɪ.nət/', oSound: 'o_short', table: 1, ateType: 'adj_noun', note: 'Tính từ → /ət/' },

  // Bảng từ ② (Trang 268 · 12 từ — Nổi bật associate & appropriate đọc /əʊ/!)
  { word: 'populate', ipa: '/ˈpɒ.pjʊ.leɪt/', oSound: 'o_short', table: 2, ateType: 'verb' },
  { word: 'obviate', ipa: '/ˈɒb.vi.eɪt/', oSound: 'o_short', table: 2, ateType: 'verb', note: '2 PA [bv]+[ia] → /ɒ/' },
  { word: 'obdurate', ipa: '/ˈɒb.djʊ.rət/', oSound: 'o_short', table: 2, ateType: 'adj_noun', note: 'Tính từ → /ət/' },
  { word: 'pollinate', ipa: '/ˈpɒ.lɪ.neɪt/', oSound: 'o_short', table: 2, ateType: 'verb' },
  { word: 'propagate', ipa: '/ˈprɒ.pə.ɡeɪt/', oSound: 'o_short', table: 2, ateType: 'verb' },
  { word: 'proximate', ipa: '/ˈprɒk.sɪ.mət/', oSound: 'o_short', table: 2, ateType: 'adj_noun', note: '[x]→/ks/ · Tính từ → /ət/' },
  { word: 'tolerate', ipa: '/ˈtɒ.lə.reɪt/', oSound: 'o_short', table: 2, ateType: 'verb' },
  { word: 'profligate', ipa: '/ˈprɒ.flɪ.ɡət/', oSound: 'o_short', table: 2, ateType: 'adj_noun', note: 'Tính từ → /ət/' },
  { word: 'cogitate', ipa: '/ˈkɒ.dʒɪ.teɪt/', oSound: 'o_short', table: 2, ateType: 'verb', note: '[g]+i → /dʒ/' },
  { word: 'associate', ipa: '/əˈsəʊ.ʃi.ət/', oSound: 'ou', table: 2, ateType: 'adj_noun', highlight: true, note: '[o]+1 PA [c]+[ia] → /əʊ/ · [c]→/ʃ/' },
  { word: 'appropriate', ipa: '/əˈprəʊ.pri.ət/', oSound: 'ou', table: 2, ateType: 'adj_noun', highlight: true, note: '[o]+[pr]+[ia] → /əʊ/ · Tính từ → /ət/' },
  { word: 'oscillate', ipa: '/ˈɒ.sɪ.leɪt/', oSound: 'o_short', table: 2, ateType: 'verb', note: '[sc]+i → /s/' },

  // Bảng mở rộng ③ (Trang 268 · 6 từ phía dưới)
  { word: 'consolidate', ipa: '/kənˈsɒ.lɪ.deɪt/', oSound: 'o_short', table: 3, ateType: 'verb' },
  { word: 'promulgate', ipa: '/ˈprɒ.məl.ɡeɪt/', oSound: 'o_short', table: 3, ateType: 'verb' },
  { word: 'concentrate', ipa: '/ˈkɒn.sən.treɪt/', oSound: 'o_short', table: 3, ateType: 'verb', note: '[c]+e → /s/' },
  { word: 'conglomerate', ipa: '/kənˈɡlɒ.mə.rət/', oSound: 'o_short', table: 3, ateType: 'adj_noun', note: 'Danh/Tính từ → /ət/' },
  { word: 'approximate', ipa: '/əˈprɒk.sɪ.mət/', oSound: 'o_short', table: 3, ateType: 'adj_noun', note: '[x] → /ks/' },
  { word: 'compensate', ipa: '/ˈkɒm.pən.seɪt/', oSound: 'o_short', table: 3, ateType: 'verb' },
];

// =========================================================================
// CHẶNG 6 · TRANG 269 – 271 · BÀI 77: comma – cola & Sơ đồ Phụ âm [c]
// =========================================================================

export const B77_CONSONANT_C_BRANCHES: ConsonantBranch253[] = [
  {
    id: 'c_sh',
    num: '1',
    sound: '/ʃ/',
    rule: '[c] + [ia, ie, io] → đọc là /ʃ/',
    examples: [
      { word: 'associate', ipa: '/əˈsəʊ.ʃi.ət/', note: '[c]+[ia] → /ʃ/' },
      { word: 'social', ipa: '/ˈsəʊ.ʃəl/', note: '[c]+[ia] → /ʃ/' },
      { word: 'ancient', ipa: '/ˈeɪn.ʃənt/', note: '[c]+[ie] → /ʃ/' },
    ],
    tone: 'red',
  },
  {
    id: 'c_s',
    num: '2',
    sound: '/s/',
    rule: '[c] + [e, i, y] → đọc là /s/',
    examples: [
      { word: 'concentrate', ipa: '/ˈkɒn.sən.treɪt/', note: '[c]+e → /s/' },
      { word: 'society', ipa: '/səˈsaɪ.ə.ti/', note: '[c]+i → /s/' },
      { word: 'cycle', ipa: '/ˈsaɪ.kl/', note: '[c]+y → /s/' },
    ],
    tone: 'amber',
  },
  {
    id: 'c_k',
    num: '3',
    sound: '/k/',
    rule: 'Trường hợp còn lại (trước [a, o, u] hoặc phụ âm) → đọc là /k/',
    examples: [
      { word: 'comma', ipa: '/ˈkɒ.mə/', note: '[c]+o → /k/' },
      { word: 'cola', ipa: '/ˈkəʊ.lə/', note: '[c]+o → /k/' },
      { word: 'coca', ipa: '/ˈkəʊ.kə/', note: 'cả hai [c] → /k/' },
    ],
    tone: 'emerald',
  },
  {
    id: 'c_ch',
    num: '4',
    sound: '/tʃ/',
    rule: 'Một số từ gốc Ý (cello, concerto, cappuccino...) → đọc là /tʃ/',
    examples: [
      { word: 'cello', ipa: '/ˈtʃe.ləʊ/', note: 'Từ gốc Ý' },
      { word: 'cappuccino', ipa: '/ˌkæ.pʊˈtʃiː.nəʊ/', note: '[cc]+i → /tʃ/' },
    ],
    tone: 'purple',
  },
];

export const B77_MINDMAP: MindmapBranch253[] = [
  {
    index: '1',
    label: 'Trọng âm',
    detail: 'Từ 2 âm tiết tận cùng [a] → trọng âm rơi ngay vào âm đầu tiên (1)',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [o]',
    detail: '[o]+1 PA (trừ R)+[a] → /əʊ/ (cola); 2 PA giữa [o] & [a] → /ɒ/ (comma)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [a]',
    detail: '[a] không nhấn trọng âm cuối từ → đọc nhẹ thành /ə/',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Âm [c]',
    detail: '[c] đứng trước [o] thuộc trường hợp (3) → đọc là /k/',
    tone: 'purple',
  },
];

export const B77_PRACTICE_WORDS: OContrastWord253[] = [
  // Bảng từ ① (Trang 271 · 28 từ tận cùng [a])
  { word: 'chroma', ipa: '/ˈkrəʊ.mə/', oSound: 'ou', table: 1, note: '[ch] → /k/ · 1 PA [m]' },
  { word: 'coca', ipa: '/ˈkəʊ.kə/', oSound: 'ou', table: 1 },
  { word: 'coda', ipa: '/ˈkəʊ.də/', oSound: 'ou', table: 1 },
  { word: 'cola', ipa: '/ˈkəʊ.lə/', oSound: 'ou', table: 1, highlight: true, note: 'Từ mẫu /əʊ/' },
  { word: 'coma', ipa: '/ˈkəʊ.mə/', oSound: 'ou', table: 1 },
  { word: 'Doha', ipa: '/ˈdəʊ.hɑː/', oSound: 'ou', table: 1, note: 'Tên thủ đô → /hɑː/' },
  { word: 'dona', ipa: '/ˈdəʊ.nə/', oSound: 'ou', table: 1 },
  { word: 'dopa', ipa: '/ˈdəʊ.pə/', oSound: 'ou', table: 1 },
  { word: 'kola', ipa: '/ˈkəʊ.lə/', oSound: 'ou', table: 1 },
  { word: 'quota', ipa: '/ˈkwəʊ.tə/', oSound: 'ou', table: 1, note: '[qu] → /kw/' },
  { word: 'mona', ipa: '/ˈməʊ.nə/', oSound: 'ou', table: 1 },
  { word: 'rota', ipa: '/ˈrəʊ.tə/', oSound: 'ou', table: 1 },
  { word: 'nova', ipa: '/ˈnəʊ.və/', oSound: 'ou', table: 1 },
  { word: 'sofa', ipa: '/ˈsəʊ.fə/', oSound: 'ou', table: 1 },
  { word: 'Roma', ipa: '/ˈrəʊ.mə/', oSound: 'ou', table: 1 },
  { word: 'comma', ipa: '/ˈkɒ.mə/', oSound: 'o_short', table: 1, highlight: true, note: 'Từ mẫu /ɒ/ (2 PA [mm])' },
  { word: 'soda', ipa: '/ˈsəʊ.də/', oSound: 'ou', table: 1 },
  { word: 'yoga', ipa: '/ˈjəʊ.ɡə/', oSound: 'ou', table: 1 },
  { word: 'sola', ipa: '/ˈsəʊ.lə/', oSound: 'ou', table: 1 },
  { word: 'donna', ipa: '/ˈdɒ.nə/', oSound: 'o_short', table: 1, note: '2 PA [nn] → /ɒ/' },
  { word: 'toga', ipa: '/ˈtəʊ.ɡə/', oSound: 'ou', table: 1 },
  { word: 'lotta', ipa: '/ˈlɒ.tə/', oSound: 'o_short', table: 1, note: '2 PA [tt] → /ɒ/' },
  { word: 'cobra', ipa: '/ˈkəʊ.brə/', oSound: 'ou', table: 1, highlight: true, note: 'Cụm [br] vẫn đọc /əʊ/!' },
  { word: 'gonna', ipa: '/ˈɡɒ.nə/', oSound: 'o_short', table: 1, note: '2 PA [nn] → /ɒ/' },
  { word: 'poppa', ipa: '/ˈpɒ.pə/', oSound: 'o_short', table: 1, note: '2 PA [pp] → /ɒ/' },
  { word: 'vodka', ipa: '/ˈvɒd.kə/', oSound: 'o_short', table: 1, note: '2 PA [dk] → /ɒ/' },
  { word: 'dogma', ipa: '/ˈdɒɡ.mə/', oSound: 'o_short', table: 1, note: '2 PA [gm] → /ɒ/' },
  { word: 'gotta', ipa: '/ˈɡɒ.tə/', oSound: 'o_short', table: 1, note: '2 PA [tt] → /ɒ/' },

  // Bảng từ ② (Trang 271 · 12 từ ôn tập [o]+1 PA+[ing] → /əʊ/)
  { word: 'noting', ipa: '/ˈnəʊ.tɪŋ/', oSound: 'ou', table: 2 },
  { word: 'phoning', ipa: '/ˈfəʊ.nɪŋ/', oSound: 'ou', table: 2, note: '[ph] → /f/' },
  { word: 'poking', ipa: '/ˈpəʊ.kɪŋ/', oSound: 'ou', table: 2 },
  { word: 'posing', ipa: '/ˈpəʊ.zɪŋ/', oSound: 'ou', table: 2, note: '[s] → /z/' },
  { word: 'probing', ipa: '/ˈprəʊ.bɪŋ/', oSound: 'ou', table: 2 },
  { word: 'quoting', ipa: '/ˈkwəʊ.tɪŋ/', oSound: 'ou', table: 2, note: '[qu] → /kw/' },
  { word: 'roping', ipa: '/ˈrəʊ.pɪŋ/', oSound: 'ou', table: 2 },
  { word: 'roving', ipa: '/ˈrəʊ.vɪŋ/', oSound: 'ou', table: 2 },
  { word: 'sloping', ipa: '/ˈsləʊ.pɪŋ/', oSound: 'ou', table: 2 },
  { word: 'smoking', ipa: '/ˈsməʊ.kɪŋ/', oSound: 'ou', table: 2 },
  { word: 'stoking', ipa: '/ˈstəʊ.kɪŋ/', oSound: 'ou', table: 2 },
  { word: 'stroking', ipa: '/ˈstrəʊ.kɪŋ/', oSound: 'ou', table: 2 },
];

// =========================================================================
// CHẶNG 7 · TRANG 272 – 273 · BÀI 78: approach – encroaching ([oa] → /əʊ/)
// =========================================================================

export const B78_MINDMAP: MindmapBranch253[] = [
  {
    index: '1',
    label: 'Trọng âm',
    detail: 'Từ có [oa] → trọng âm rơi ngay vào [oa] (approach, encroaching)',
    tone: 'red',
  },
  {
    index: '2',
    label: 'Âm [oa]',
    detail: '[oa] + phụ âm (trừ R) ⇒ [oa] đọc là /əʊ/ ([proa]→/ˈprəʊ/, [croa]→/ˈkrəʊ/)',
    tone: 'amber',
  },
  {
    index: '3',
    label: 'Âm [ch]',
    detail: '[ch] ở cuối âm tiết đọc là /tʃ/ (approach, encroach)',
    tone: 'emerald',
  },
  {
    index: '4',
    label: 'Âm không nhấn',
    detail: '[a] không nhấn → /ə/; [en] không nhấn → /ɪn/; [ing] → /ɪŋ/ (dấu huyền)',
    tone: 'purple',
  },
];

export const B78_OA_DRILL_WORDS: SimpleWord253[] = [
  { word: 'approach', ipa: '/əˈprəʊtʃ/', table: 1, tag: 'Từ mẫu Tr.272', highlight: true, note: '[a] đầu không nhấn → /ə/' },
  { word: 'encroaching', ipa: '/ɪnˈkrəʊ.tʃɪŋ/', table: 1, tag: 'Từ mẫu Tr.272', highlight: true, note: '[en]→/ɪn/ · [ing]→/ɪŋ/' },
  { word: 'encroach', ipa: '/ɪnˈkrəʊtʃ/', table: 1, tag: '[en] + [oa]', note: 'Trọng âm ngay tại [oa]' },
  { word: 'reproach', ipa: '/rɪˈprəʊtʃ/', table: 1, tag: '[re] + [oa]', note: '[re] không nhấn → /rɪ/' },
  { word: 'coaching', ipa: '/ˈkəʊ.tʃɪŋ/', table: 1, tag: '[oa] + [ing]', note: '[ch] → /tʃ/' },
  { word: 'floating', ipa: '/ˈfləʊ.tɪŋ/', table: 1, tag: '[oa] + [ing]', note: 'Nhấn [floa]' },
  { word: 'loading', ipa: '/ˈləʊ.dɪŋ/', table: 1, tag: '[oa] + [ing]', note: 'Nhấn [loa]' },
  { word: 'roasting', ipa: '/ˈrəʊs.tɪŋ/', table: 1, tag: '[oa] + [ing]', note: 'Nhấn [roa]' },
  { word: 'afloat', ipa: '/əˈfləʊt/', table: 1, tag: '[a] đầu + [oa]', note: '[a] không nhấn → /ə/' },
  { word: 'upload', ipa: '/ʌpˈləʊd/', table: 1, tag: 'Động từ [oa]', note: 'Trọng âm tại [oa]' },
  { word: 'boasting', ipa: '/ˈbəʊs.tɪŋ/', table: 1, tag: '[oa] + [ing]', note: 'Nhấn [boa]' },
  { word: 'unloading', ipa: '/ʌnˈləʊ.dɪŋ/', table: 1, tag: '[un] + [oa]', note: 'Trọng âm tại [oa]' },
];

// =========================================================================
// BÀI KIỂM TRA NHANH 8 CÂU · TỔNG ÔN TRANG 253 – 273 (BÀI 72 → BÀI 78)
// =========================================================================

export const P253_273_RAPID_QUIZ: QuizItem253[] = [
  {
    word: 'specify',
    ipa: '/ˈspe.sɪ.faɪ/',
    prompt: 'Trọng âm rơi âm nào & đuôi [fy] đọc ra sao?',
    options: ['Nhấn [spe] · /faɪ/ (huyền)', 'Nhấn [ci] · /fi/ (huyền)'],
    correct: 'Nhấn [spe] · /faɪ/ (huyền)',
    explain: 'Bài 72: Trọng âm cách [fy] 1 âm → rơi vào [spe]; đuôi [fy] luôn đọc /faɪ/ thêm dấu huyền.',
  },
  {
    word: 'priority',
    ipa: '/praɪˈɒ.rɪ.ti/',
    prompt: 'Âm [pri] trong "priority" thêm dấu gì?',
    options: ['/praɪ/ · Dấu huyền', '/ˈpraɪ/ · Dấu sắc'],
    correct: '/praɪ/ · Dấu huyền',
    explain: 'Bài 73: Trọng âm cách [ty] 1 âm rơi vào [o]. [pri] có [i]+NA nên đọc /aɪ/, nhưng KHÔNG nhấn nên thêm DẤU HUYỀN.',
  },
  {
    word: 'minority',
    ipa: '/maɪˈnɒ.rɪ.ti/',
    prompt: 'Tại sao [mi] trong "minority" đọc /maɪ/ (dấu huyền)?',
    options: ['[i]+1 PA+[o] & không nhấn', '[i]+2 PA nên đọc /mɪ/'],
    correct: '[i]+1 PA+[o] & không nhấn',
    explain: 'Bài 73 (Quy luật 2): [i]+1 PA [n]+[o] → /aɪ/. Trọng âm rơi vào [no] nên [mi] thêm dấu huyền ("mài-nó-rì-tì").',
  },
  {
    word: 'clothing',
    ipa: '/ˈkləʊ.ðɪŋ/',
    prompt: 'Chữ [o] trong "clothing" đọc /əʊ/ hay /ɒ/?',
    options: ['/əʊ/ ([th] là 1 âm)', '/ɒ/ (vì thấy 2 chữ t-h)'],
    correct: '/əʊ/ ([th] là 1 âm)',
    explain: 'Bài 75: [th] ghép thành 1 phụ âm /ð/ trước [ing], nên [o] theo luật [o]+1 PA+[ing] đọc là /əʊ/!',
  },
  {
    word: 'boxing',
    ipa: '/ˈbɒk.sɪŋ/',
    prompt: 'Chữ [o] trong "boxing" đọc /əʊ/ hay /ɒ/?',
    options: ['/ɒ/ ([x] = 2 âm /ks/)', '/əʊ/ (vì 1 chữ x)'],
    correct: '/ɒ/ ([x] = 2 âm /ks/)',
    explain: 'Bài 75: Dù viết 1 chữ [x], phiên âm [x] gồm 2 phụ âm /ks/ nên "boxing" thuộc nhóm đọc /ɒ/!',
  },
  {
    word: 'associate',
    ipa: '/əˈsəʊ.ʃi.ət/',
    prompt: 'Chữ [o] và chữ [c] trong "associate" đọc thế nào?',
    options: ['[o]→/əʊ/ · [c]→/ʃ/', '[o]→/ɒ/ · [c]→/s/'],
    correct: '[o]→/əʊ/ · [c]→/ʃ/',
    explain: 'Bài 76: [o]+1 PA [c]+[ia] → [o] đọc /əʊ/, đồng thời [c]+[ia] đọc /ʃ/ (/əˈsəʊ.ʃi.ət/).',
  },
  {
    word: 'coma vs comma',
    ipa: '/ˈkəʊ.mə/ vs /ˈkɒ.mə/',
    prompt: 'Cặp "coma" (1 [m]) và "comma" (2 [mm]) khác nhau thế nào?',
    options: ['coma /əʊ/ · comma /ɒ/', 'Cả hai đều đọc /ɒ/'],
    correct: 'coma /əʊ/ · comma /ɒ/',
    explain: 'Bài 77: "coma" có [o]+1 PA [m]+[a] → /ˈkəʊ.mə/; "comma" có 2 PA [mm] → /ˈkɒ.mə/.',
  },
  {
    word: 'encroaching',
    ipa: '/ɪnˈkrəʊ.tʃɪŋ/',
    prompt: 'Trọng âm và cách đọc [oa] trong "encroaching"?',
    options: ['Nhấn [oa] → /əʊ/', 'Nhấn [en] → /ɒ/'],
    correct: 'Nhấn [oa] → /əʊ/',
    explain: 'Bài 78: Từ có [oa] → nhấn ngay vào [oa] và đọc /əʊ/ ([oa]+PA trừ R); [en] không nhấn → /ɪn/.',
  },
];
