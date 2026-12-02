export interface MindmapBranch295 {
  id: string;
  label: string;
  rule: string;
  detail: string;
}

export interface BranchRule295 {
  id: string;
  sound: string;
  condition: string;
  examples: { word: string; ipa: string; highlight: string }[];
  note?: string;
}

export interface WordItem295 {
  word: string;
  ipa: string;
  table: 1 | 2 | 3;
  category: string;
  categoryLabel: string;
  note?: string;
  highlight?: boolean;
}

export interface RapidQuiz295 {
  word: string;
  ipa: string;
  prompt: string;
  options: string[];
  correct: string;
  explanation: string;
}

// =========================================================================
// CHẶNG 1 (Trang 295): THỰC HÀNH BÀI 85 — ĐUÔI [ent] (24 từ)
// =========================================================================

export const B85_PRACTICE_WORDS: WordItem295[] = [
  // Bảng từ 1 (15 từ)
  { word: 'abhorrent', ipa: '/əbˈhɒ.rənt/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ent]', note: 'rr (2 PA) trước [ent] → nhấn [ho] /ɒ/' },
  { word: 'competent', ipa: '/ˈkɒm.pɪ.tənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 't (1 PA) → nhấn cách 1 âm ở [com] /ɒ/' },
  { word: 'insolvent', ipa: '/ɪnˈsɒl.vənt/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ent]', note: 'lv (2 PA) → nhấn ngay trước [ent] ở [sol]' },
  { word: 'confluent', ipa: '/ˈkɒn.flʊ.ənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'NA [u] trước [ent] → nhấn cách 1 âm ở [con]' },
  { word: 'congruent', ipa: '/ˈkɒŋ.grʊ.ənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: '[n] trước [g] đọc /ŋ/; NA [u] → nhấn [con]' },
  { word: 'consequent', ipa: '/ˈkɒn.sɪ.kwənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: '[qu] + [ent] → nhấn cách 1 âm ở [con]' },
  { word: 'occident', ipa: '/ˈɒk.sɪ.dənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'd (1 PA) → nhấn [oc]; [cc]+i đọc /k.s/' },
  { word: 'opulent', ipa: '/ˈɒ.pjʊ.lənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'l (1 PA) → nhấn [o] /ɒ/' },
  { word: 'monument', ipa: '/ˈmɒ.njʊ.mənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'm (1 PA) → nhấn [mo] /ɒ/' },
  { word: 'provident', ipa: '/ˈprɒ.vɪ.dənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'd (1 PA) → nhấn [pro] /ɒ/' },
  { word: 'resolvent', ipa: '/rɪˈzɒl.vənt/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ent]', note: 'lv (2 PA) → nhấn [sol]; [s] giữa 2 NA → /z/' },
  { word: 'prominent', ipa: '/ˈprɒ.mɪ.nənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'n (1 PA) → nhấn [pro] /ɒ/' },
  { word: 'continent', ipa: '/ˈkɒn.tɪ.nənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'n (1 PA) → nhấn [con] /ɒ/' },
  { word: 'respondent', ipa: '/rɪˈspɒn.dənt/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ent]', note: 'nd (2 PA) → nhấn ngay trước [ent] ở [spon]' },
  { word: 'coincident', ipa: '/kəʊˈɪn.sɪ.dənt/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'd (1 PA) → nhấn [in]; tách [o.i] đọc /kəʊ/', highlight: true },

  // Bảng từ 2 (9 từ)
  { word: 'complement', ipa: '/ˈkɒm.plɪ.mənt/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'm (1 PA) → nhấn [com] /ɒ/' },
  { word: 'phosphorescent', ipa: '/ˌfɒs.fəˈre.sənt/', table: 2, category: 'two-c', categoryLabel: '2 PA → ngay trước [ent]', note: 'sc (2 PA) → nhấn [re], trọng âm phụ (,fɒs)', highlight: true },
  { word: 'compliment', ipa: '/ˈkɒm.plɪ.mənt/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'm (1 PA) → đồng âm với complement' },
  { word: 'document', ipa: '/ˈdɒ.kjʊ.mənt/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'm (1 PA) → nhấn [do] /ɒ/' },
  { word: 'despondent', ipa: '/dɪˈspɒn.dənt/', table: 2, category: 'two-c', categoryLabel: '2 PA → ngay trước [ent]', note: 'nd (2 PA) → nhấn [spon] /ɒ/' },
  { word: 'emolument', ipa: '/ɪˈmɒ.ljʊ.mənt/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'm (1 PA) → nhấn cách 1 âm ở [mo] /ɒ/' },
  { word: 'improvident', ipa: '/ɪmˈprɒ.vɪ.dənt/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'd (1 PA) → nhấn cách 1 âm ở [pro]' },
  { word: 'incompetent', ipa: '/ɪnˈkɒm.pɪ.tənt/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 't (1 PA) → nhấn cách 1 âm ở [com]' },
  { word: 'incontinent', ipa: '/ɪnˈkɒn.tɪ.nənt/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [ent] 1 âm', note: 'n (1 PA) → nhấn cách 1 âm ở [con]' },
];

// =========================================================================
// CHẶNG 2 (Trang 296–298): BÀI 86 — responsive · explosive ([sive])
// =========================================================================

export const B86_MINDMAP: MindmapBranch295[] = [
  { id: '1', label: '1. Trọng âm', rule: 'Quy luật dấu hiệu [sive]', detail: "Từ có [sive] ở cuối → trọng âm (') nằm NGAY TRƯỚC [sive] (khác với [ive] ở Bài 88)." },
  { id: '2', label: '2. Âm [o]', rule: '[o] + 1 phụ âm (trừ R) + [sive]', detail: 'explosive có [o] + 1 PA [s] + [ive] → [o] đọc /əʊ/. (Ngược lại responsive có 2 PA [ns] → /ɒ/).' },
  { id: '3', label: '3. Âm [x]', rule: "[x] đọc là /k's/", detail: '[x] đứng trước phụ âm [p] và sau trọng âm → tách thành /ɪkˈspləʊ.sɪv/.' },
  { id: '4', label: '4. Âm [sive]', rule: '[sive] đọc là /sɪv/', detail: 'Ngoại lệ vàng: dù [s] ở giữa 2 nguyên âm nhưng hậu tố [sive] vẫn giữ nguyên /sɪv/.' },
];

export const B86_PRACTICE_WORDS: WordItem295[] = [
  // Bảng từ 1 (27 từ chuẩn — sách in trùng excessive 2 lần)
  { word: 'adessive', ipa: '/əˈde.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'adhesive', ipa: '/ədˈhiː.sɪv/', table: 1, category: 'long', categoryLabel: '1 PA → /iː/ hoặc /əʊ/', note: '[e] + 1 PA [s] + [ive] → /iː/', highlight: true },
  { word: 'aggressive', ipa: '/əˈgre.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'suspensive', ipa: '/səˈspen.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'cohesive', ipa: '/kəʊˈhiː.sɪv/', table: 1, category: 'long', categoryLabel: '1 PA → /iː/ hoặc /əʊ/', note: '[e] + 1 PA [s] + [ive] → /iː/', highlight: true },
  { word: 'defensive', ipa: '/dɪˈfen.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'regressive', ipa: '/rɪˈgre.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'concessive', ipa: '/kənˈse.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'corrosive', ipa: '/kəˈrəʊ.sɪv/', table: 1, category: 'long', categoryLabel: '1 PA → /iː/ hoặc /əʊ/', note: '[o] + 1 PA [s] + [ive] → /əʊ/', highlight: true },
  { word: 'egressive', ipa: '/ɪˈgre.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'erosive', ipa: '/iˈrəʊ.sɪv/', table: 1, category: 'long', categoryLabel: '1 PA → /iː/ hoặc /əʊ/', note: '[o] + 1 PA [s] + [ive] → /əʊ/', highlight: true },
  { word: 'depressive', ipa: '/dɪˈpre.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'digressive', ipa: '/daɪˈgre.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'expensive', ipa: '/ɪkˈspen.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'explosive', ipa: '/ɪkˈspləʊ.sɪv/', table: 1, category: 'long', categoryLabel: '1 PA → /iː/ hoặc /əʊ/', note: '[o] + 1 PA [s] + [ive] → /əʊ/', highlight: true },
  { word: 'excessive', ipa: '/ɪkˈse.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'implosive', ipa: '/ɪmˈpləʊ.sɪv/', table: 1, category: 'long', categoryLabel: '1 PA → /iː/ hoặc /əʊ/', note: '[o] + 1 PA [s] + [ive] → /əʊ/', highlight: true },
  { word: 'impressive', ipa: '/ɪmˈpre.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'expressive', ipa: '/ɪkˈspre.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'extensive', ipa: '/ɪksˈten.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'intensive', ipa: '/ɪnˈten.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'repressive', ipa: '/rɪˈpre.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'recessive', ipa: '/rɪˈse.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'obsessive', ipa: '/əbˈse.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'offensive', ipa: '/əˈfen.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'oppressive', ipa: '/əˈpre.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'pensive', ipa: '/ˈpen.sɪv/', table: 1, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },

  // Bảng từ 2 (9 từ)
  { word: 'apprehensive', ipa: '/ˌæ.prɪˈhen.sɪv/', table: 2, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/', note: 'Có trọng âm phụ (,æ)' },
  { word: 'irresponsive', ipa: '/ˌɪ.rɪˈspɒn.sɪv/', table: 2, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/', note: '[o] + ns (2 PA) → /ɒ/' },
  { word: 'inexpensive', ipa: '/ˌɪ.nɪkˈspen.sɪv/', table: 2, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/', note: 'Có trọng âm phụ (,ɪ)' },
  { word: 'comprehensive', ipa: '/ˌkɒm.prɪˈhen.sɪv/', table: 2, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/', note: 'Trọng âm phụ (,kɒm), chính (ˈhen)' },
  { word: 'progressive', ipa: '/prəʊˈgre.sɪv/', table: 2, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'compressive', ipa: '/kəmˈpre.sɪv/', table: 2, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/' },
  { word: 'possessive', ipa: '/pəˈze.sɪv/', table: 2, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/', note: '[ss] giữa đọc /z/, nhưng đuôi [sive] vẫn /sɪv/', highlight: true },
  { word: 'responsive', ipa: '/rɪsˈpɒn.sɪv/', table: 2, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/', note: '[o] + ns (2 PA) → /ɒ/' },
  { word: 'successive', ipa: '/səkˈse.sɪv/', table: 2, category: 'short', categoryLabel: '2 PA → /e/ hoặc /ɒ/', note: '[cc] + e → /k.s/' },
];

// =========================================================================
// CHẶNG 3 (Trang 299–301): BÀI 87 — hospital · colossal ([al])
// =========================================================================

export const B87_MINDMAP: MindmapBranch295[] = [
  { id: '1', label: '1. Trọng âm', rule: 'Quy luật dấu hiệu [al]', detail: 'Trước [al] có 1 PA hoặc NA → cách [al] 1 âm (hospital); có 2 PA → ngay trước [al] (colossal). Trừ đuôi [val].' },
  { id: '2', label: '2. Âm [o]', rule: '[o] không ở quy luật đọc là /əʊ/', detail: 'Nhấn trọng âm ở [ho] / [lo] và không thuộc nhóm /əʊ/ → đọc /ɒ/.' },
  { id: '3', label: '3. Âm [i]', rule: '[i] không nhấn, đọc là /i/', detail: 'Âm [pi] không nhấn trọng âm → đọc /pi/ và thêm dấu huyền khi nối.' },
  { id: '4', label: '4. Âm [al]', rule: '[a] không nhấn, đọc là /ə/', detail: 'Đuôi [al] không nhấn trọng âm → đọc /əl/ (hoặc /l/ nhẹ).' },
];

export const B87_PRACTICE_WORDS: WordItem295[] = [
  // Bảng từ 1 (24 từ)
  { word: 'abyssal', ipa: '/əˈbɪ.səl/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [al]', note: 'ss (2 PA) → nhấn [bys]' },
  { word: 'abysmal', ipa: '/əˈbɪz.məl/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [al]', note: 'sm (2 PA) → nhấn [bys]' },
  { word: 'nominal', ipa: '/ˈnɒ.mɪ.nl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'n (1 PA) → nhấn [no] /ɒ/' },
  { word: 'biannual', ipa: '/baɪˈæ.njʊ.əl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'NA [u] trước [al] → nhấn [an]' },
  { word: 'acquittal', ipa: '/əˈkwɪ.tl/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [al]', note: 'tt (2 PA) → nhấn [quit]' },
  { word: 'actual', ipa: '/ˈæk.tʃʊ.əl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'NA [u] → nhấn [ac]; [t]+u → /tʃ/' },
  { word: 'baptismal', ipa: '/bæpˈtɪz.məl/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [al]', note: 'sm (2 PA) → nhấn [tis]' },
  { word: 'tactual', ipa: '/ˈtæk.tjʊ.əl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'NA [u] → nhấn [tac]' },
  { word: 'ancestral', ipa: '/ænˈses.trəl/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [al]', note: 'str (3 PA) → nhấn [ces]' },
  { word: 'animal', ipa: '/ˈæ.nɪ.məl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'm (1 PA) → nhấn [a]' },
  { word: 'annual', ipa: '/ˈæ.njʊ.əl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'NA [u] → nhấn [an]' },
  { word: 'equivocal', ipa: '/ɪˈkwɪ.və.kəl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'c (1 PA) → nhấn [qui]' },
  { word: 'bilateral', ipa: '/baɪˈlæ.tə.rəl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'r (1 PA) → nhấn [la]' },
  { word: 'coronal', ipa: '/ˈkɒ.rə.nl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'n (1 PA) → nhấn [co] /ɒ/' },
  { word: 'episcopal', ipa: '/ɪˈpɪs.kə.pəl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'p (1 PA) → nhấn [pis]' },
  { word: 'gradual', ipa: '/ˈgræ.djʊ.əl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'NA [u] → nhấn [gra]' },
  { word: 'collateral', ipa: '/kɒˈlæ.tə.rəl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'r (1 PA) → nhấn [la]' },
  { word: 'marital', ipa: '/ˈmæ.rɪ.tl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 't (1 PA) → nhấn [ma]' },
  { word: 'factual', ipa: '/ˈfæk.tʃʊ.əl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'NA [u] → nhấn [fac]' },
  { word: 'natural', ipa: '/ˈnæ.tʃə.rəl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'r (1 PA) → nhấn [na]' },
  { word: 'manual', ipa: '/ˈmæ.njʊ.əl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'NA [u] → nhấn [ma]' },
  { word: 'paginal', ipa: '/ˈpæ.dʒɪ.nl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'n (1 PA) → nhấn [pa]; [g]+i → /dʒ/' },
  { word: 'maximal', ipa: '/ˈmæk.sɪ.məl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'm (1 PA) → nhấn [max]' },
  { word: 'palatal', ipa: '/ˈpæ.lə.tl/', table: 1, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 't (1 PA) → nhấn [pa]' },

  // Bảng từ 2 (12 từ)
  { word: 'aboriginal', ipa: '/ˌæ.bəˈrɪ.dʒə.nl/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'n (1 PA) → nhấn [ri], trọng âm phụ (,æ)', highlight: true },
  { word: 'conjectural', ipa: '/kənˈdʒek.tʃə.rəl/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'r (1 PA) → nhấn [jec]' },
  { word: 'octagonal', ipa: '/ɒkˈtæ.gə.nəl/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'n (1 PA) → nhấn [ta]' },
  { word: 'regimental', ipa: '/ˌre.dʒɪˈmen.tl/', table: 2, category: 'two-c', categoryLabel: '2 PA → ngay trước [al]', note: 'nt (2 PA) → nhấn [men], phụ (,re)', highlight: true },
  { word: 'sentimental', ipa: '/ˌsen.tɪˈmen.tl/', table: 2, category: 'two-c', categoryLabel: '2 PA → ngay trước [al]', note: 'nt (2 PA) → nhấn [men], phụ (,sen)' },
  { word: 'detrimental', ipa: '/ˌde.trɪˈmen.tl/', table: 2, category: 'two-c', categoryLabel: '2 PA → ngay trước [al]', note: 'nt (2 PA) → nhấn [men], phụ (,de)' },
  { word: 'contextual', ipa: '/kɒnˈteks.tjʊ.əl/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'NA [u] → nhấn [tex]' },
  { word: 'contractual', ipa: '/kənˈtræk.tjʊ.əl/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'NA [u] → nhấn [trac]' },
  { word: 'original', ipa: '/əˈrɪ.dʒə.nl/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'n (1 PA) → nhấn [ri]' },
  { word: 'horizontal', ipa: '/ˌhɒ.rɪˈzɒn.tl/', table: 2, category: 'two-c', categoryLabel: '2 PA → ngay trước [al]', note: 'nt (2 PA) → nhấn [zon] /ɒ/, phụ (,hɒ)', highlight: true },
  { word: 'pyramidal', ipa: '/pɪˈræ.mɪ.dl/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'd (1 PA) → nhấn [ra]' },
  { word: 'diagonal', ipa: '/daɪˈæ.gə.nəl/', table: 2, category: 'one-c', categoryLabel: '1 PA/NA → cách [al] 1 âm', note: 'n (1 PA) → nhấn [a]' },
];

// =========================================================================
// CHẶNG 4 (Trang 302–304): BÀI 88 — positive · addictive ([ive] & [s])
// =========================================================================

export const B88_CONSONANT_S_BRANCHES: BranchRule295[] = [
  {
    id: 'sh',
    sound: '/ʃ/',
    condition: 'Phụ âm + [s] + [u, ia, io]',
    examples: [
      { word: 'mission', ipa: '/ˈmɪ.ʃən/', highlight: 'ss + io' },
      { word: 'censure', ipa: '/ˈsen.ʃə/', highlight: 'n + s + u' },
    ],
  },
  {
    id: 'zh',
    sound: '/ʒ/',
    condition: 'Nguyên âm + [s] + [u, ia, io]',
    examples: [
      { word: 'measurable', ipa: '/ˈme.ʒə.rə.bl/', highlight: 'ea + s + u' },
      { word: 'decision', ipa: '/dɪˈsɪ.ʒən/', highlight: 'i + s + io' },
    ],
  },
  {
    id: 'z',
    sound: '/z/',
    condition: '[s] đứng giữa 2 nguyên âm',
    examples: [
      { word: 'positive', ipa: '/ˈpɒ.zɪ.tɪv/', highlight: 'o + s + i' },
      { word: 'acquisitive', ipa: '/əˈkwɪ.zɪ.tɪv/', highlight: 'i + s + i' },
    ],
    note: 'Ngoại lệ: hậu tố [sive] luôn giữ nguyên /sɪv/ (Bài 86).',
  },
  {
    id: 's',
    sound: '/s/',
    condition: 'Trường hợp còn lại',
    examples: [
      { word: 'constrictive', ipa: '/kənˈstrɪk.tɪv/', highlight: 'str' },
      { word: 'instinctive', ipa: '/ɪnˈstɪŋk.tɪv/', highlight: 'st' },
    ],
  },
];

export const B88_MINDMAP: MindmapBranch295[] = [
  { id: '1', label: '1. Trọng âm', rule: 'Quy luật dấu hiệu [ive]', detail: 'Trước [ive] có 1 PA → cách [ive] 1 âm (positive); có 2 PA → ngay trước [ive] (addictive).' },
  { id: '2', label: '2. Âm [o]', rule: '[o] không ở quy luật đọc là /əʊ/', detail: '[po] nhấn trọng âm, không thuộc luật /əʊ/ → đọc /ɒ/.' },
  { id: '3', label: '3. Âm [s]', rule: '[s] ở giữa 2 nguyên âm', detail: 'o + [s] + i → đọc /z/, âm [si] không nhấn đọc /zi/ thêm dấu huyền.' },
  { id: '4', label: '4. Âm [ive]', rule: '[ive] đọc là /ɪv/', detail: 'Đuôi [ive] không nhấn trọng âm luôn đọc gọn /ɪv/.' },
];

export const B88_PRACTICE_WORDS: WordItem295[] = [
  // Bảng từ 1 (28 từ [ive])
  { word: 'adoptive', ipa: '/əˈdɒp.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'pt (2 PA) → nhấn [dop] /ɒ/' },
  { word: 'cognitive', ipa: '/ˈkɒg.nɪ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [cog] /ɒ/' },
  { word: 'combative', ipa: '/ˈkɒm.bə.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [com] /ɒ/' },
  { word: 'locative', ipa: '/ˈlɒ.kə.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [lo] /ɒ/' },
  { word: 'positive', ipa: '/ˈpɒ.zə.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [po]; [s] → /z/', highlight: true },
  { word: 'vocative', ipa: '/ˈvɒ.kə.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [vo] /ɒ/' },
  { word: 'proactive', ipa: '/prəʊˈæk.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'ct (2 PA) → nhấn [ac]' },
  { word: 'acquisitive', ipa: '/əˈkwɪ.zɪ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [qui]; [s] → /z/' },
  { word: 'constrictive', ipa: '/kənˈstrɪk.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'ct (2 PA) → nhấn [stric]' },
  { word: 'definitive', ipa: '/dɪˈfɪ.nɪ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [fi]' },
  { word: 'addictive', ipa: '/əˈdɪk.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'ct (2 PA) → nhấn [dic]', highlight: true },
  { word: 'attributive', ipa: '/əˈtrɪ.bjʊ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [tri]' },
  { word: 'derivative', ipa: '/dɪˈrɪ.və.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [ri]' },
  { word: 'descriptive', ipa: '/dɪˈskrɪp.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'pt (2 PA) → nhấn [scrip]' },
  { word: 'dismissive', ipa: '/dɪˈsmɪ.sɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'ss (2 PA) / đuôi [sive] → nhấn [mis]' },
  { word: 'distinctive', ipa: '/dɪˈstɪŋk.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'nct (3 PA) → nhấn [stinc]; [n]+c → /ŋ/' },
  { word: 'distributive', ipa: '/dɪˈstrɪ.bjʊ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [stri]' },
  { word: 'fixative', ipa: '/ˈfɪk.sə.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [fi]' },
  { word: 'fricative', ipa: '/ˈfrɪ.kə.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [fri]' },
  { word: 'infinitive', ipa: '/ɪnˈfɪ.nɪ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [fi]' },
  { word: 'inquisitive', ipa: '/ɪnˈkwɪ.zɪ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [qui]; [s] → /z/' },
  { word: 'instinctive', ipa: '/ɪnˈstɪŋk.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'nct (3 PA) → nhấn [stinc]' },
  { word: 'predictive', ipa: '/prɪˈdɪk.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'ct (2 PA) → nhấn [dic]' },
  { word: 'primitive', ipa: '/ˈprɪ.mɪ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [pri]' },
  { word: 'prohibitive', ipa: '/prəˈhɪ.bɪ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [hi]' },
  { word: 'resistive', ipa: '/rɪˈzɪs.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'st (2 PA) → nhấn [zis]; [s] giữa 2 NA → /z/' },
  { word: 'retributive', ipa: '/rɪˈtrɪ.bjʊ.tɪv/', table: 1, category: 'one-c', categoryLabel: '1 PA → cách [ive] 1 âm', note: 't (1 PA) → nhấn [tri]' },
  { word: 'restrictive', ipa: '/rɪˈstrɪk.tɪv/', table: 1, category: 'two-c', categoryLabel: '2 PA → ngay trước [ive]', note: 'ct (2 PA) → nhấn [stric]' },

  // Bảng từ 2 (12 từ ôn [ea] → /e/)
  { word: 'threaten', ipa: '/ˈθre.tn/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'treadmill', ipa: '/ˈtred.mɪl/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'zealous', ipa: '/ˈze.ləs/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'weapon', ipa: '/ˈwe.pən/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'wealth', ipa: '/welθ/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'already', ipa: '/ɔːlˈre.di/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'deafen', ipa: '/ˈde.fən/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'thread', ipa: '/θred/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'tread', ipa: '/tred/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'endeavour', ipa: '/ɪnˈde.və/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
  { word: 'measurable', ipa: '/ˈme.ʒə.rə.bl/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/', note: 'NA + [s] + u → /ʒ/' },
  { word: 'treachery', ipa: '/ˈtre.tʃə.ri/', table: 2, category: 'ea-e', categoryLabel: 'Ôn [ea] → /e/' },
];

// =========================================================================
// CHẶNG 5 (Trang 305–307): BÀI 89 — enfold · revolt ([ol, old, olt, olk] → /əʊ/)
// =========================================================================

export const B89_MINDMAP: MindmapBranch295[] = [
  { id: '1', label: '1. Trọng âm', rule: '[en, re] - trọng âm ở âm (2)', detail: 'Từ 2 âm tiết có tiền tố [en] hoặc [re] ở đầu → trọng âm rơi vào âm tiết thứ 2.' },
  { id: '2', label: '2. Âm [o]', rule: '[ol, old, olt, olk] → /əʊ/', detail: 'Cụm [ol, old, olt, olk] khi nhấn trọng âm khiến [o] đọc là /əʊ/ (không đọc /ɒ/).' },
  { id: '3', label: '3. Âm [n, f, l]', rule: 'Các phụ âm này giữ nguyên', detail: 'Lưu ý nhỏ: với cụm [olk] (folk, yolk), phụ âm [l] bị câm → /fəʊk/, /jəʊk/.' },
  { id: '4', label: '4. Âm [en, re]', rule: '[en] → /ɪn/ · [re] → /rɪ/', detail: 'Không nhấn trọng âm nên đọc nhẹ và thêm dấu huyền vào /ɪ/.' },
];

export const B89_PRACTICE_WORDS: WordItem295[] = [
  // Bảng từ 1 (20 từ 1 âm tiết)
  { word: 'bold', ipa: '/bəʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'bolt', ipa: '/bəʊlt/', table: 1, category: 'olt', categoryLabel: '[olt]' },
  { word: 'sold', ipa: '/səʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'cold', ipa: '/kəʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'colt', ipa: '/kəʊlt/', table: 1, category: 'olt', categoryLabel: '[olt]' },
  { word: 'mold', ipa: '/məʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'droll', ipa: '/drəʊl/', table: 1, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'fold', ipa: '/fəʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'folk', ipa: '/fəʊk/', table: 1, category: 'olk', categoryLabel: '[olk] (l câm)', note: 'Chữ [l] câm trong [olk] → /fəʊk/', highlight: true },
  { word: 'gold', ipa: '/gəʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'hold', ipa: '/həʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'jolt', ipa: '/dʒəʊlt/', table: 1, category: 'olt', categoryLabel: '[olt]' },
  { word: 'told', ipa: '/təʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'toll', ipa: '/təʊl/', table: 1, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'troll', ipa: '/trəʊl/', table: 1, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'volt', ipa: '/vəʊlt/', table: 1, category: 'olt', categoryLabel: '[olt]' },
  { word: 'scroll', ipa: '/skrəʊl/', table: 1, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'scold', ipa: '/skəʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'wold', ipa: '/wəʊld/', table: 1, category: 'old', categoryLabel: '[old]' },
  { word: 'yolk', ipa: '/jəʊk/', table: 1, category: 'olk', categoryLabel: '[olk] (l câm)', note: 'Chữ [l] câm trong [olk] → /jəʊk/', highlight: true },

  // Bảng từ 2 (20 từ đa âm tiết)
  { word: 'enroll', ipa: '/ɪnˈrəʊl/', table: 2, category: 'ol', categoryLabel: '[ol / oll]', note: 'Tiền tố [en] → nhấn âm 2' },
  { word: 'revolt', ipa: '/rɪˈvəʊlt/', table: 2, category: 'olt', categoryLabel: '[olt]', note: 'Tiền tố [re] → nhấn âm 2' },
  { word: 'resold', ipa: '/riˈsəʊld/', table: 2, category: 'old', categoryLabel: '[old]', note: 'Tiền tố [re] → nhấn âm 2' },
  { word: 'holster', ipa: '/ˈhəʊl.stə/', table: 2, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'colon', ipa: '/ˈkəʊ.lən/', table: 2, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'folding', ipa: '/ˈfəʊl.dɪŋ/', table: 2, category: 'old', categoryLabel: '[old]' },
  { word: 'folder', ipa: '/ˈfəʊl.də/', table: 2, category: 'old', categoryLabel: '[old]' },
  { word: 'soldier', ipa: '/ˈsəʊl.dʒə/', table: 2, category: 'old', categoryLabel: '[old]', note: '[d] + ie đọc thành /dʒ/', highlight: true },
  { word: 'scolding', ipa: '/ˈskəʊl.dɪŋ/', table: 2, category: 'old', categoryLabel: '[old]' },
  { word: 'behold', ipa: '/bɪˈhəʊld/', table: 2, category: 'old', categoryLabel: '[old]', note: 'Tiền tố [be] → nhấn âm 2' },
  { word: 'enfold', ipa: '/ɪnˈfəʊld/', table: 2, category: 'old', categoryLabel: '[old]', note: 'Tiền tố [en] → nhấn âm 2' },
  { word: 'smolder', ipa: '/ˈsməʊl.də/', table: 2, category: 'old', categoryLabel: '[old]' },
  { word: 'extolling', ipa: '/ɪkˈstəʊ.lɪŋ/', table: 2, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'enrolling', ipa: '/ɪnˈrəʊ.lɪŋ/', table: 2, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'polarise', ipa: '/ˈpəʊ.lə.raɪz/', table: 2, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'revolting', ipa: '/rɪˈvəʊl.tɪŋ/', table: 2, category: 'olt', categoryLabel: '[olt]' },
  { word: 'enrol', ipa: '/ɪnˈrəʊl/', table: 2, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'beholden', ipa: '/bɪˈhəʊl.dən/', table: 2, category: 'old', categoryLabel: '[old]' },
  { word: 'extol', ipa: '/ɪkˈstəʊl/', table: 2, category: 'ol', categoryLabel: '[ol / oll]' },
  { word: 'beholding', ipa: '/bɪˈhəʊl.dɪŋ/', table: 2, category: 'old', categoryLabel: '[old]' },
];

// =========================================================================
// CHẶNG 6 (Trang 308–310): BÀI 90 — economic · economy ([ic] vs [my])
// =========================================================================

export const B90_MINDMAP: MindmapBranch295[] = [
  { id: '1', label: '1. Trọng âm chính', rule: 'Quy luật dấu hiệu [ic]', detail: "Đuôi [ic] → trọng âm (') ngay trước [ic] (economic). Đuôi [my] → cách [my] 1 âm (economy)." },
  { id: '2', label: '2. Âm [no]', rule: '[o] không ở quy luật đọc là /əʊ/', detail: 'Hỏi 2 câu: có thuộc /əʊ/ hay /ʌ/ không? Không → [o] đọc /ɒ/.' },
  { id: '3', label: '3. Trọng âm phụ', rule: '[e] đọc là /e/ hoặc /iː/', detail: "Trọng âm phụ (,) cách trọng âm chính (') 1 âm tiết → rơi vào [e] trong /ˌe.kəˈnɒ.mɪk/." },
  { id: '4', label: '4. Âm [ic]', rule: '[ic] đọc là /ɪk/', detail: 'Thêm đuôi [al] thành [ical] thì vị trí trọng âm vẫn giữ nguyên ngay trước [ic]!' },
];

export const B90_PRACTICE_WORDS: WordItem295[] = [
  // Bảng từ 1 (20 từ)
  { word: 'symbolic', ipa: '/sɪmˈbɒ.lɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'alcoholic', ipa: '/ˌæl.kəˈhɒ.lɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Trọng âm phụ (,æl)' },
  { word: 'anabolic', ipa: '/ˌæ.nəˈbɒ.lɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Trọng âm phụ (,æ)' },
  { word: 'comic', ipa: '/ˈkɒ.mɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'anomic', ipa: '/əˈnɒ.mɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'canonical', ipa: '/kəˈnɒ.nɪ.kəl/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Đuôi [ical] giữ nguyên trọng âm trước [ic]' },
  { word: 'atomic', ipa: '/əˈtɒ.mɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'episodic', ipa: '/ˌe.pɪˈsɒ.dɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Trọng âm phụ (,e)' },
  { word: 'atonic', ipa: '/æˈtɒ.nɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'tropical', ipa: '/ˈtrɒ.pɪ.kəl/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'chronic', ipa: '/ˈkrɒ.nɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'horrific', ipa: '/həˈrɪ.fɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'conic', ipa: '/ˈkɒ.nɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'historic', ipa: '/hɪˈstɒ.rɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'electronic', ipa: '/ˌe.lekˈtrɒ.nɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Trọng âm phụ (,e)' },
  { word: 'impolitic', ipa: '/ɪmˈpɒ.lɪ.tɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Ngoại lệ nhỏ: nhấn theo gốc politic /ˈpɒ.lɪ.tɪk/', highlight: true },
  { word: 'erotic', ipa: '/ɪˈrɒ.tɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'idiotic', ipa: '/ˌɪ.dɪˈɒ.tɪk/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Trọng âm phụ (,ɪ)' },
  { word: 'historical', ipa: '/hɪˈstɒ.rɪ.kəl/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'illogical', ipa: '/ɪˈlɒ.dʒɪ.kəl/', table: 1, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },

  // Bảng từ 2 (20 từ)
  { word: 'hypnotic', ipa: '/hɪpˈnɒ.tɪk/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'logic', ipa: '/ˈlɒ.dʒɪk/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'logical', ipa: '/ˈlɒ.dʒɪ.kəl/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'melodic', ipa: '/mɪˈlɒ.dɪk/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'optical', ipa: '/ˈɒp.tɪ.kəl/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'topic', ipa: '/ˈtɒ.pɪk/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'phosphoric', ipa: '/fəsˈfɒ.rɪk/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'toxic', ipa: '/ˈtɒk.sɪk/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]' },
  { word: 'agronomy', ipa: '/əˈgrɒ.nə.mi/', table: 2, category: 'my', categoryLabel: 'Đuôi [my / gy]', note: 'Cách [my] 1 âm → nhấn [gro]' },
  { word: 'astronomy', ipa: '/əˈstrɒ.nə.mi/', table: 2, category: 'my', categoryLabel: 'Đuôi [my / gy]', note: 'Cách [my] 1 âm → nhấn [stro]' },
  { word: 'economy', ipa: '/iˈkɒ.nə.mi/', table: 2, category: 'my', categoryLabel: 'Đuôi [my / gy]', note: 'Cách [my] 1 âm → nhấn [co]', highlight: true },
  { word: 'academy', ipa: '/əˈkæ.də.mi/', table: 2, category: 'my', categoryLabel: 'Đuôi [my / gy]', note: 'Cách [my] 1 âm → nhấn [ca]' },
  { word: 'metonymy', ipa: '/mɪˈtɒ.nɪ.mi/', table: 2, category: 'my', categoryLabel: 'Đuôi [my / gy]', note: 'Cách [my] 1 âm → nhấn [to]' },
  { word: 'monogamy', ipa: '/mɒˈnɒ.gə.mi/', table: 2, category: 'my', categoryLabel: 'Đuôi [my / gy]', note: 'Cách [my] 1 âm → nhấn [no]' },
  { word: 'mythology', ipa: '/mɪˈθɒ.lə.dʒi/', table: 2, category: 'my', categoryLabel: 'Đuôi [my / gy]', note: 'Cách [gy] 1 âm → nhấn [tho]' },
  { word: 'philosophic', ipa: '/ˌfɪ.ləˈsɒ.fɪk/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Trọng âm phụ (,fɪ)' },
  { word: 'synonymy', ipa: '/sɪˈnɒ.nɪ.mi/', table: 2, category: 'my', categoryLabel: 'Đuôi [my / gy]', note: 'Cách [my] 1 âm → nhấn [no]' },
  { word: 'optimistic', ipa: '/ˌɒp.tɪˈmɪs.tɪk/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Trọng âm phụ (,ɒp)' },
  { word: 'anatomic', ipa: '/ˌæ.nəˈtɒ.mɪk/', table: 2, category: 'ic', categoryLabel: 'Đuôi [ic / ical]', note: 'Trọng âm phụ (,æ)' },
  { word: 'antinomy', ipa: '/ænˈtɪ.nə.mi/', table: 2, category: 'my', categoryLabel: 'Đuôi [my / gy]', note: 'Cách [my] 1 âm → nhấn [ti]' },
];

// =========================================================================
// CHẶNG 7 (Trang 311–312): BÀI 91 — QUY LUẬT [o] ĐỌC LÀ /ʌ/ (68 từ)
// =========================================================================

export const B91_O_CARET_WORDS: WordItem295[] = [
  // Bảng từ 1 (20 từ — quy luật [ove])
  { word: 'glove', ipa: '/glʌv/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'dove', ipa: '/dʌv/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'love', ipa: '/lʌv/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'shove', ipa: '/ʃʌv/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'above', ipa: '/əˈbʌv/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'oven', ipa: '/ˈʌ.vən/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'govern', ipa: '/ˈgʌ.vən/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'cover', ipa: '/ˈkʌ.və/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'coven', ipa: '/ˈkʌ.vən/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'covert', ipa: '/ˈkʌ.vət/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'plover', ipa: '/ˈplʌ.və/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'dover', ipa: '/ˈdʌ.və/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'beloved', ipa: '/bɪˈlʌ.vɪd/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'coverage', ipa: '/ˈkʌ.və.rɪdʒ/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'recover', ipa: '/rɪˈkʌ.və/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'covenant', ipa: '/ˈkʌ.və.nənt/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'government', ipa: '/ˈgʌ.vən.mənt/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'governor', ipa: '/ˈgʌ.və.nə/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'discover', ipa: '/dɪˈskʌ.və/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },
  { word: 'recovery', ipa: '/rɪˈkʌ.və.ri/', table: 1, category: 'ove', categoryLabel: 'Bảng ① · Quy luật [ove]' },

  // Bảng từ 2 (24 từ)
  { word: 'come', ipa: '/kʌm/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'does', ipa: '/dʌz/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'done', ipa: '/dʌn/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'front', ipa: '/frʌnt/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'affront', ipa: '/əˈfrʌnt/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'among', ipa: '/əˈmʌŋ/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'become', ipa: '/bɪˈkʌm/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'amongst', ipa: '/əˈmʌŋst/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'blood', ipa: '/blʌd/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng', note: 'Cặp đặc biệt [oo] → /ʌ/', highlight: true },
  { word: 'flood', ipa: '/flʌd/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng', note: 'Cặp đặc biệt [oo] → /ʌ/', highlight: true },
  { word: 'monk', ipa: '/mʌŋk/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'none', ipa: '/nʌn/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'month', ipa: '/mʌnθ/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'ton', ipa: '/tʌn/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'tongue', ipa: '/tʌŋ/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'dozen', ipa: '/ˈdʌ.zn/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'honey', ipa: '/ˈhʌ.ni/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'money', ipa: '/ˈmʌ.ni/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'comfort', ipa: '/ˈkʌm.fət/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'colour', ipa: '/ˈkʌ.lə/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'confront', ipa: '/kənˈfrʌnt/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'compass', ipa: '/ˈkʌm.pəs/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'monday', ipa: '/ˈmʌn.deɪ/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },
  { word: 'monkey', ipa: '/ˈmʌŋ.ki/', table: 2, category: 't2', categoryLabel: 'Bảng ② · Từ thông dụng' },

  // Bảng từ 3 (24 từ)
  { word: 'some', ipa: '/sʌm/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'one', ipa: '/wʌn/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng', note: 'Thêm âm /w/ đầu → /wʌn/', highlight: true },
  { word: 'sponge', ipa: '/spʌndʒ/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'son', ipa: '/sʌn/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'other', ipa: '/ˈʌ.ðə/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'brother', ipa: '/ˈbrʌ.ðə/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'mother', ipa: '/ˈmʌ.ðə/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'smother', ipa: '/ˈsmʌ.ðə/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'wonder', ipa: '/ˈwʌn.də/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'conjure', ipa: '/ˈkʌn.dʒə/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'nothing', ipa: '/ˈnʌ.θɪŋ/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'stomach', ipa: '/ˈstʌ.mək/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng', note: '[ch] cuối đọc /k/' },
  { word: 'borough', ipa: '/ˈbʌ.rə/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng', note: '[gh] câm' },
  { word: 'thorough', ipa: '/ˈθʌ.rə/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng', note: '[gh] câm' },
  { word: 'worry', ipa: '/ˈwʌ.ri/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'someone', ipa: '/ˈsʌm.wʌn/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'colander', ipa: '/ˈkʌ.lən.də/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'another', ipa: '/əˈnʌ.ðə/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'onion', ipa: '/ˈʌ.ni.ən/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'company', ipa: '/ˈkʌm.pə.ni/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'constable', ipa: '/ˈkʌn.stə.bl/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'effrontery', ipa: '/ɪˈfrʌn.tə.ri/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'monetary', ipa: '/ˈmʌ.nɪ.tə.ri/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
  { word: 'accompany', ipa: '/əˈkʌm.pə.ni/', table: 3, category: 't3', categoryLabel: 'Bảng ③ · Từ thông dụng' },
];

export const B91_MEMORY_CLUSTERS = [
  {
    title: '1. Nhóm quy luật [ove] (20 từ)',
    tip: 'Cứ thấy cụm [ove] → 99% đọc /ʌv/!',
    words: ['love', 'glove', 'dove', 'above', 'oven', 'cover', 'recover', 'discover', 'govern', 'government'],
  },
  {
    title: '2. Nhóm gia đình & -other',
    tip: 'Nhóm họ hàng thân thiết đọc /ʌðə/ và /sʌn/',
    words: ['mother', 'brother', 'other', 'another', 'smother', 'son', 'someone'],
  },
  {
    title: '3. Nhóm -ome / -one / -on',
    tip: 'Đếm số, động từ hay gặp nhất hằng ngày',
    words: ['come', 'become', 'some', 'one', 'done', 'none', 'ton', 'month', 'onion', 'dozen'],
  },
  {
    title: '4. Nhóm mon- / com- / front / [oo]',
    tip: 'Tiền bạc, thứ Hai, đối mặt & cặp [oo] đặc biệt',
    words: ['money', 'honey', 'monday', 'monkey', 'monk', 'comfort', 'company', 'compass', 'front', 'confront', 'blood', 'flood'],
  },
];

// =========================================================================
// CHẶNG 8 (Trang 313–315): PHẦN VII · BÀI 92 — cute · cut (Nguyên âm [u])
// =========================================================================

export const B92_PRACTICE_WORDS: WordItem295[] = [
  // Bảng từ 1 (20 từ)
  { word: 'lube', ipa: '/luːb/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [l] → bỏ /j/, đọc /uː/' },
  { word: 'luge', ipa: '/luːdʒ/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [l] → /uː/; [g]+e → /dʒ/' },
  { word: 'lute', ipa: '/luːt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'crude', ipa: '/kruːd/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [r] → /uː/' },
  { word: 'rude', ipa: '/ruːd/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'rule', ipa: '/ruːl/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'ruse', ipa: '/ruːz/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: '[s] giữa 2 NA → /z/' },
  { word: 'prude', ipa: '/pruːd/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'brume', ipa: '/bruːm/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'brute', ipa: '/bruːt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'flute', ipa: '/fluːt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'cruse', ipa: '/kruːz/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'chute', ipa: '/ʃuːt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Từ gốc Pháp [ch]→/ʃ/, sau [ch]→/uː/', highlight: true },
  { word: 'plume', ipa: '/pluːm/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'drupe', ipa: '/druːp/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'prune', ipa: '/pruːn/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'cube', ipa: '/kjuːb/', table: 1, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)', note: '[u]+b+e → /juː/' },
  { word: 'cuke', ipa: '/kjuːk/', table: 1, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'dude', ipa: '/djuːd/', table: 1, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'stupe', ipa: '/stjuːp/', table: 1, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },

  // Bảng từ 2 (20 từ)
  { word: 'dupe', ipa: '/djuːp/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'dune', ipa: '/djuːn/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'puce', ipa: '/pjuːs/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)', note: '[c]+e → /s/' },
  { word: 'fuse', ipa: '/fjuːz/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'fuze', ipa: '/fjuːz/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'huge', ipa: '/hjuːdʒ/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)', note: '[g]+e → /dʒ/' },
  { word: 'puke', ipa: '/pjuːk/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'jute', ipa: '/dʒuːt/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [j] → đọc /uː/!', highlight: true },
  { word: 'tune', ipa: '/tjuːn/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'mule', ipa: '/mjuːl/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'nude', ipa: '/njuːd/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'pule', ipa: '/pjuːl/', table: 2, category: 'juu', categoryLabel: '/juː/ ([u]+1 PA+e)' },
  { word: 'budge', ipa: '/bʌdʒ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ (trường hợp còn lại)', note: '2 PA [dg] + e → /ʌ/' },
  { word: 'bulge', ipa: '/bʌldʒ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ (trường hợp còn lại)', note: '2 PA [lg] + e → /ʌ/' },
  { word: 'club', ipa: '/klʌb/', table: 2, category: 'caret', categoryLabel: '/ʌ/ (trường hợp còn lại)' },
  { word: 'fudge', ipa: '/fʌdʒ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ (trường hợp còn lại)' },
  { word: 'bulk', ipa: '/bʌlk/', table: 2, category: 'caret', categoryLabel: '/ʌ/ (trường hợp còn lại)' },
  { word: 'bluff', ipa: '/blʌf/', table: 2, category: 'caret', categoryLabel: '/ʌ/ (trường hợp còn lại)' },
  { word: 'blunt', ipa: '/blʌnt/', table: 2, category: 'caret', categoryLabel: '/ʌ/ (trường hợp còn lại)' },
  { word: 'blush', ipa: '/blʌʃ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ (trường hợp còn lại)' },
];

// =========================================================================
// CHẶNG 9 (Trang 316–318): BÀI 93 — accusing · abrupt ([a], [cc] & [u])
// =========================================================================

export const B93_CONSONANT_C_BRANCHES: BranchRule295[] = [
  {
    id: 'sh',
    sound: '/ʃ/',
    condition: '[c] + [ia, ie, io]',
    examples: [
      { word: 'social', ipa: '/ˈsəʊ.ʃəl/', highlight: 'c + ia' },
      { word: 'ancient', ipa: '/ˈeɪn.ʃənt/', highlight: 'c + ie' },
    ],
  },
  {
    id: 's',
    sound: '/s/',
    condition: '[c] + [e, i, y]',
    examples: [
      { word: 'adducing', ipa: '/əˈdjuː.sɪŋ/', highlight: 'c + i' },
      { word: 'spruce', ipa: '/spruːs/', highlight: 'c + e' },
    ],
  },
  {
    id: 'k',
    sound: '/k/',
    condition: 'Trường hợp còn lại (kể cả [cc] + u → 1 âm /k/)',
    examples: [
      { word: 'accusing', ipa: '/əˈkjuː.zɪŋ/', highlight: 'cc + u → /k/' },
      { word: 'accumulate', ipa: '/əˈkjuː.mjʊ.leɪt/', highlight: 'cc + u → /k/' },
    ],
    note: 'Với accusing: [c] thứ nhất = /k/, [c] thứ hai đứng trước [u] = /k/ → hai âm /kk/ giống nhau chỉ lấy MỘT âm /k/.',
  },
  {
    id: 'ch',
    sound: '/tʃ/',
    condition: 'Một số từ gốc Ý',
    examples: [
      { word: 'cello', ipa: '/ˈtʃe.ləʊ/', highlight: 'c gốc Ý' },
      { word: 'concerto', ipa: '/kənˈtʃɜː.təʊ/', highlight: 'c gốc Ý' },
    ],
  },
];

export const B93_MINDMAP: MindmapBranch295[] = [
  { id: '1', label: '1. Trọng âm', rule: '[a - ing], trọng âm ở âm (2)', detail: 'Từ 2 âm tiết có [a] đầu (abrupt) hoặc 3 âm tiết [a]+NA+[ing] (accusing) → trọng âm ở âm thứ 2.' },
  { id: '2', label: '2. Âm [u]', rule: '[u] ở quy luật đọc là /juː/', detail: '[u]+2 PA→/ʌ/ (abrupt); sau [r,l,tr,ch,j]→/uː/ (alluding); còn lại→/juː/ (accusing).' },
  { id: '3', label: '3. Âm [s]', rule: '[s] ở giữa 2 nguyên âm', detail: 'u + [s] + i trong accusing → đọc thành /z/ (/əˈkjuː.zɪŋ/).' },
  { id: '4', label: '4. Âm [c]', rule: '[cc] + u → đọc 1 âm /k/', detail: 'Cả 2 chữ [c] đều đọc /k/ nên gộp lại chỉ đọc 1 âm /k/.' },
];

export const B93_PRACTICE_WORDS: WordItem295[] = [
  // Bảng từ 1 (23 từ chuẩn — sách in trùng assuming 2 lần)
  { word: 'abuse', ipa: '/əˈbjuːs/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)', note: 'Danh từ đọc /s/; động từ đọc /z/' },
  { word: 'abuses', ipa: '/əˈbjuːsɪz/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'accuse', ipa: '/əˈkjuːz/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)', note: '[cc] + u → /k/' },
  { word: 'acute', ipa: '/əˈkjuːt/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'amuse', ipa: '/əˈmjuːz/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'assume', ipa: '/əˈsjuːm/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'astute', ipa: '/əˈstjuːt/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'attune', ipa: '/əˈtjuːn/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'abuzz', ipa: '/əˈbʌz/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[u] + zz (2 PA) → /ʌ/' },
  { word: 'adjudge', ipa: '/əˈdʒʌdʒ/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'adjust', ipa: '/əˈdʒʌst/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'adult', ipa: '/əˈdʌlt/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'amuck', ipa: '/əˈmʌk/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'abduct', ipa: '/əbˈdʌkt/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'abducting', ipa: '/əbˈdʌk.tɪŋ/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'abusing', ipa: '/əˈbjuː.zɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'abutting', ipa: '/əˈbʌ.tɪŋ/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[u] + tt (2 PA) → /ʌ/' },
  { word: 'accruing', ipa: '/əˈkruː.ɪŋ/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [r] → /uː/', highlight: true },
  { word: 'accusing', ipa: '/əˈkjuː.zɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)', note: '[cc] → /k/; [s] giữa 2 NA → /z/' },
  { word: 'adducing', ipa: '/əˈdjuː.sɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)', note: '[c] + i → /s/' },
  { word: 'amusing', ipa: '/əˈmjuː.zɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'assuming', ipa: '/əˈsjuː.mɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'alluding', ipa: '/əˈluː.dɪŋ/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [l] → /uː/', highlight: true },

  // Bảng từ 2 (20 từ 1 âm tiết)
  { word: 'chunk', ipa: '/tʃʌŋk/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'brush', ipa: '/brʌʃ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'buck', ipa: '/bʌk/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'buff', ipa: '/bʌf/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'crunch', ipa: '/krʌntʃ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'brunt', ipa: '/brʌnt/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'bump', ipa: '/bʌmp/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'bunch', ipa: '/bʌntʃ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'bunk', ipa: '/bʌŋk/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'nudge', ipa: '/nʌdʒ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'spruce', ipa: '/spruːs/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [r] → /uː/' },
  { word: 'bust', ipa: '/bʌst/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'spume', ipa: '/spjuːm/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'tube', ipa: '/tjuːb/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'judge', ipa: '/dʒʌdʒ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'flume', ipa: '/fluːm/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [l] → /uː/' },
  { word: 'truce', ipa: '/truːs/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [tr] → /uː/' },
  { word: 'fluke', ipa: '/fluːk/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [l] → /uː/' },
  { word: 'lunge', ipa: '/lʌndʒ/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'fume', ipa: '/fjuːm/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
];

// =========================================================================
// CHẶNG 10 (Trang 319–320): BÀI 94 — cultivate · accumulate ([ate]) + QUIZ
// =========================================================================

export const B94_ATE_BRANCHES: BranchRule295[] = [
  {
    id: 'verb',
    sound: '/eɪt/',
    condition: 'Loại từ là Động từ (Verb)',
    examples: [
      { word: 'cultivate', ipa: '/ˈkʌl.tɪ.veɪt/', highlight: 'Động từ → /eɪt/' },
      { word: 'accumulate', ipa: '/əˈkjuː.mjʊ.leɪt/', highlight: 'Động từ → /eɪt/' },
    ],
  },
  {
    id: 'noun',
    sound: '/ət/ (hoặc /ɪt/)',
    condition: 'Loại từ là Danh từ (Noun)',
    examples: [
      { word: 'certificate', ipa: '/səˈtɪ.fɪ.kət/', highlight: 'Danh từ → /ət/' },
      { word: 'chocolate', ipa: '/ˈtʃɒk.lət/', highlight: 'Danh từ → /ət/' },
    ],
  },
  {
    id: 'adj',
    sound: '/ət/ (hoặc /ɪt/)',
    condition: 'Loại từ là Tính từ (Adjective)',
    examples: [
      { word: 'accurate', ipa: '/ˈæ.kjʊ.rət/', highlight: 'Tính từ → /ət/' },
      { word: 'fortunate', ipa: '/ˈfɔː.tʃə.nət/', highlight: 'Tính từ → /ət/' },
    ],
    note: 'Một số từ điển ghi phiên âm danh từ/tính từ đuôi [ate] là /ɪt/ thay cho /ət/.',
  },
];

export const B94_MINDMAP: MindmapBranch295[] = [
  { id: '1', label: '1. Trọng âm', rule: 'Quy luật dấu hiệu [ate]', detail: "Từ có [ate] ở cuối → trọng âm (') luôn cách [ate] 1 âm tiết (cultivate → [cul], accumulate → [cu])." },
  { id: '2', label: '2. Âm [u]', rule: '[u] + 2 phụ âm → /ʌ/', detail: 'cultivate có [u]+lt (2 PA) → /ʌ/; còn accumulate có [u]+m (1 PA) → /juː/.' },
  { id: '3', label: '3. Âm [c]', rule: '[c] ở quy luật đọc là /k/', detail: 'Không đứng trước [e, i, y] nên [c] đọc /k/ (/ˈkʌl.tɪ.veɪt/).' },
  { id: '4', label: '4. Âm [ate]', rule: '[ate] đọc là /eɪt/', detail: 'cultivate là động từ nên hậu tố [ate] đọc /eɪt/ (danh/tính từ đọc /ət/ hoặc /ɪt/).' },
];

export const P295_320_RAPID_QUIZ: RapidQuiz295[] = [
  {
    word: 'explosive',
    ipa: '/ɪkˈspləʊ.sɪv/',
    prompt: 'Trong từ "explosive", nguyên âm [o] và đuôi [sive] đọc thế nào?',
    options: ['[o]→/əʊ/ · [sive]→/sɪv/', '[o]→/əʊ/ · [sive]→/zɪv/', '[o]→/ɒ/ · [sive]→/sɪv/'],
    correct: '[o]→/əʊ/ · [sive]→/sɪv/',
    explanation: '[o] + 1 phụ âm [s] + [ive] → /əʊ/. Hậu tố [sive] là ngoại lệ luôn giữ nguyên /sɪv/ dù [s] ở giữa 2 nguyên âm.',
  },
  {
    word: 'responsive',
    ipa: '/rɪˈspɒn.sɪv/',
    prompt: 'Vì sao [o] trong "responsive" đọc /ɒ/ chứ không phải /əʊ/?',
    options: ['Vì có 2 PA [ns] trước [ive]', 'Vì trọng âm rơi vào [re]', 'Vì là từ có [ove]'],
    correct: 'Vì có 2 PA [ns] trước [ive]',
    explanation: 'Trước [ive] có tới 2 phụ âm [ns] nên [o] không ở TH(1) → đọc /ɒ/.',
  },
  {
    word: 'colossal',
    ipa: '/kəˈlɒ.səl/',
    prompt: 'Trọng âm của "colossal" rơi vào âm nào theo quy luật [al]?',
    options: ['Âm 1 [co] (cách [al] 1 âm)', 'Âm 2 [lo] (ngay trước [al])', 'Âm 3 [sal]'],
    correct: 'Âm 2 [lo] (ngay trước [al])',
    explanation: 'Trước [al] có 2 phụ âm [ss] → trọng âm rơi ngay trước [al] ở [lo] (/kəˈlɒ.səl/).',
  },
  {
    word: 'positive',
    ipa: '/ˈpɒ.zɪ.tɪv/',
    prompt: 'So sánh "positive" (Bài 88) và "addictive": trọng âm của "positive" rơi ở đâu?',
    options: ['Âm 1 [po] (trước [ive] có 1 PA)', 'Âm 2 [si] (ngay trước [ive])', 'Âm 3 [tive]'],
    correct: 'Âm 1 [po] (trước [ive] có 1 PA)',
    explanation: 'Trước [ive] chỉ có 1 phụ âm [t] → trọng âm cách [ive] 1 âm tiết ở [po], và [s] giữa 2 nguyên âm đọc /z/.',
  },
  {
    word: 'revolt',
    ipa: '/rɪˈvəʊlt/',
    prompt: 'Trong từ "revolt", trọng âm và nguyên âm [o] đọc thế nào?',
    options: ['Nhấn [re] · [o]→/ɒ/', 'Nhấn [volt] · [o]→/əʊ/', 'Nhấn [volt] · [o]→/ʌ/'],
    correct: 'Nhấn [volt] · [o]→/əʊ/',
    explanation: 'Từ 2 âm tiết bắt đầu bằng [re] → nhấn âm 2; cụm [olt] thuộc nhóm [ol, old, olt, olk] → [o] đọc /əʊ/.',
  },
  {
    word: 'folk',
    ipa: '/fəʊk/',
    prompt: 'Từ "folk" (Trang 307) phát âm chuẩn là gì?',
    options: ['/fəʊk/ (chữ [l] câm)', '/fəʊlk/ (đọc cả [l])', '/fɒlk/'],
    correct: '/fəʊk/ (chữ [l] câm)',
    explanation: 'Cụm [olk] khiến [o] đọc /əʊ/ và phụ âm [l] câm hoàn toàn (giống yolk /jəʊk/).',
  },
  {
    word: 'economy',
    ipa: '/ɪˈkɒ.nə.mi/',
    prompt: 'Đuôi [my] kéo trọng âm chính của "economy" về âm nào?',
    options: ['Âm 1 [e]', 'Âm 2 [co] (cách [my] 1 âm)', 'Âm 3 [no] (ngay trước [my])'],
    correct: 'Âm 2 [co] (cách [my] 1 âm)',
    explanation: 'Từ có [my] ở cuối → trọng âm cách [my] 1 âm tiết, rơi vào [co] /ˈkɒ/ (khác economic nhấn [no]).',
  },
  {
    word: 'govern',
    ipa: '/ˈgʌ.vən/',
    prompt: 'Theo Bài 91, vì sao [o] trong "govern, glove, cover" đều đọc /ʌ/?',
    options: ['Vì có cụm [ove]', 'Vì [o] không nhấn trọng âm', 'Vì có tiền tố [go]'],
    correct: 'Vì có cụm [ove]',
    explanation: 'Quy luật chung Bài 91: Từ có [ove] nhấn trọng âm thì [o] đọc thành /ʌ/ (glove, love, oven, cover, govern…).',
  },
  {
    word: 'flute',
    ipa: '/fluːt/',
    prompt: 'So với "cute" (/kjuːt/), vì sao [u] trong "flute" chỉ đọc /uː/ chứ không có /j/?',
    options: ['Vì [u] đứng sau [l] (nhóm r, l, tr, ch, j)', 'Vì có 2 phụ âm cuối', 'Vì không có [e] ở cuối'],
    correct: 'Vì [u] đứng sau [l] (nhóm r, l, tr, ch, j)',
    explanation: 'Trong Phần VII (Nguyên âm [u]), khi [u] đứng sau [r, l, tr, ch, j] sẽ bỏ âm /j/ và đọc thành /uː/.',
  },
  {
    word: 'accumulate',
    ipa: '/əˈkjuː.mjʊ.leɪt/',
    prompt: 'Động từ "accumulate" nhấn âm mấy và [u] đọc thành âm gì?',
    options: ['Nhấn âm 2 [cu] · [u]→/juː/', 'Nhấn âm 2 [cu] · [u]→/ʌ/', 'Nhấn âm 3 [mu] · [u]→/uː/'],
    correct: 'Nhấn âm 2 [cu] · [u]→/juː/',
    explanation: 'Đuôi [ate] kéo trọng âm cách 1 âm về [cu]; sau [u] chỉ có 1 phụ âm [m] nên [u] đọc /juː/; động từ [ate] đọc /eɪt/.',
  },
];
