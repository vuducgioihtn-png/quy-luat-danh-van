// Dữ liệu chi tiết, chuẩn xác 100% theo sách "Quy luật Đánh vần Tiếng Anh"
// Phạm vi: Trang 495 – Trang 520 (TH Bài 148, Bài 149 · Chốt Phần XII, Mở Phần XIII · Bài 150 – 156)

export interface PracticeWord495 {
  word: string;
  ipa: string;
  table: 1 | 2 | 3;
  soundTag: string;
  ruleHint: string;
}

export interface MindmapNode495 {
  step: string;
  label: string;
  detail: string;
  tone: 'blue' | 'amber' | 'emerald' | 'slate';
}

export interface BranchItem495 {
  id: string;
  phoneme: string;
  label: string;
  rule: string;
  examples: { word: string; ipa: string; highlight: string }[];
}

export interface ExceptionWord495 {
  word: string;
  ipa: string;
  note: string;
}

export interface RapidQuizItem495 {
  id: string;
  prompt: string;
  word: string;
  ipa: string;
  options: string[];
  correct: string;
  explain: string;
}

// ============================================================================
// CHẶNG 1: TRANG 495 — THỰC HÀNH BÀI 148 ([ile] vs [ule] · 40 từ)
// ============================================================================

export const B148_PRACTICE_WORDS: PracticeWord495[] = [
  // Bảng ① — Trang 495 (20 từ)
  { word: 'ampule', ipa: '/ˈæm.pjuːl/', table: 1, soundTag: '/juːl/', ruleHint: 'Đuôi [ule] nhấn âm 1; [a]+2 PA → /æ/' },
  { word: 'capsule', ipa: '/ˈkæp.sjuːl/', table: 1, soundTag: '/juːl/', ruleHint: 'Đuôi [ule] nhấn âm 1; [a]+2 PA → /æ/' },
  { word: 'ductile', ipa: '/ˈdʌk.taɪl/', table: 1, soundTag: '/aɪl/', ruleHint: 'Đuôi [ile] nhấn âm 1; [u]+2 PA → /ʌ/' },
  { word: 'ferrule', ipa: '/ˈfe.ruːl/', table: 1, soundTag: '/uːl/', ruleHint: '[e]+2 PA (rr) → /e/; [ule] sau [r] → /uːl/' },
  { word: 'futile', ipa: '/ˈfjuː.taɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '[u]+1 PA+[ile] → /juː/; [ile] → /aɪl/' },
  { word: 'globule', ipa: '/ˈɡlɒ.bjuːl/', table: 1, soundTag: '/juːl/', ruleHint: 'Trước [ule]: [o] LUÔN đọc /ɒ/ dù chỉ có 1 PA!' },
  { word: 'granule', ipa: '/ˈɡræ.njuːl/', table: 1, soundTag: '/juːl/', ruleHint: 'Đuôi [ule] nhấn âm 1; [a] → /æ/' },
  { word: 'nodule', ipa: '/ˈnɒ.djuːl/', table: 1, soundTag: '/juːl/', ruleHint: 'Trước [ule]: [o] LUÔN đọc /ɒ/ bất kể 1 PA [d]' },
  { word: 'module', ipa: '/ˈmɒ.djuːl/', table: 1, soundTag: '/juːl/', ruleHint: 'Từ mẫu Bài 148: [o] trước [ule] → /ɒ/' },
  { word: 'papule', ipa: '/ˈpæ.pjuːl/', table: 1, soundTag: '/juːl/', ruleHint: 'Đuôi [ule] nhấn âm 1; [a] → /æ/' },
  { word: 'pustule', ipa: '/ˈpʌs.tjuːl/', table: 1, soundTag: '/juːl/', ruleHint: '[u]+2 PA (st) → /ʌ/; [ule] → /juːl/' },
  { word: 'turnstile', ipa: '/ˈtɜːn.staɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '[ur]+PA (n) → /ɜː/; [ile] → /aɪl/' },
  { word: 'docile', ipa: '/ˈdəʊ.saɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '1 PA [c] trước [ile] → [o] đọc /əʊ/; [c]+i → /s/' },
  { word: 'exile', ipa: '/ˈek.saɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '[x] sau trọng âm → /ks/; [ile] → /aɪl/' },
  { word: 'facile', ipa: '/ˈfæ.saɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '[a] → /æ/; [c]+i → /s/; [ile] → /aɪl/' },
  { word: 'hostile', ipa: '/ˈhɒs.taɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '2 PA [st] trước [ile] → [o] đọc /ɒ/' },
  { word: 'profile', ipa: '/ˈprəʊ.faɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '1 PA [f] trước [ile] → [o] đọc /əʊ/' },
  { word: 'fissile', ipa: '/ˈfɪ.saɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '2 PA [ss] trước [ile] → [i] đọc /ɪ/' },
  { word: 'fragile', ipa: '/ˈfræ.dʒaɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '[a] → /æ/; [g]+i → /dʒ/; [ile] → /aɪl/' },
  { word: 'reptile', ipa: '/ˈrep.taɪl/', table: 1, soundTag: '/aɪl/', ruleHint: '2 PA [pt] trước [ile] → [e] đọc /e/' },

  // Bảng ② — Trang 495 (20 từ)
  { word: 'tactile', ipa: '/ˈtæk.taɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '2 PA [ct] → [a] đọc /æ/; [ile] → /aɪl/' },
  { word: 'tensile', ipa: '/ˈten.saɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '2 PA [ns] → [e] đọc /e/; [ile] → /aɪl/' },
  { word: 'textile', ipa: '/ˈteks.taɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '[x] sau trọng âm → /ks/; [e] → /e/' },
  { word: 'fertile', ipa: '/ˈfɜː.taɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '[er]+PA (t) → /ɜː/; [ile] → /aɪl/' },
  { word: 'febrile', ipa: '/ˈfiː.braɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '[e]+cụm [br] → /iː/; [ile] → /aɪl/' },
  { word: 'missile', ipa: '/ˈmɪ.saɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '2 PA [ss] → [i] đọc /ɪ/; [ile] → /aɪl/' },
  { word: 'mobile', ipa: '/ˈməʊ.baɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '1 PA [b] trước [ile] → [o] đọc /əʊ/' },
  { word: 'pantile', ipa: '/ˈpæn.taɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '2 PA [nt] → [a] đọc /æ/' },
  { word: 'motile', ipa: '/ˈməʊ.taɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '1 PA [t] trước [ile] → [o] đọc /əʊ/' },
  { word: 'senile', ipa: '/ˈsiː.naɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '1 PA [n] trước [ile] → [e] đọc /iː/' },
  { word: 'servile', ipa: '/ˈsɜː.vaɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '[er]+PA (v) → /ɜː/; [ile] → /aɪl/' },
  { word: 'sessile', ipa: '/ˈse.saɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '2 PA [ss] → [e] đọc /e/' },
  { word: 'agile', ipa: '/ˈæ.dʒaɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '[a] → /æ/; [g]+i → /dʒ/; [ile] → /aɪl/' },
  { word: 'virile', ipa: '/ˈvɪ.raɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '[i] ngắn → /ɪ/; [ile] → /aɪl/' },
  { word: 'schedule', ipa: '/ˈske.djuːl/', table: 2, soundTag: '/juːl/', ruleHint: 'Mẫu [sch] → /sk/; [ule] → /juːl/' },
  { word: 'virgule', ipa: '/ˈvɜː.ɡjuːl/', table: 2, soundTag: '/juːl/', ruleHint: '[ir]+PA (g) → /ɜː/; [ule] → /juːl/' },
  { word: 'sterile', ipa: '/ˈste.raɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '[e] → /e/; [ile] → /aɪl/' },
  { word: 'gentile', ipa: '/ˈdʒen.taɪl/', table: 2, soundTag: '/aɪl/', ruleHint: '[g]+e → /dʒ/; 2 PA [nt] → [e] đọc /e/' },
  { word: 'spicule', ipa: '/ˈspɪ.kjuːl/', table: 2, soundTag: '/juːl/', ruleHint: 'Đuôi [ule] nhấn âm 1; [i] → /ɪ/' },
  { word: 'stockpile', ipa: '/ˈstɒk.paɪl/', table: 2, soundTag: '/aɪl/', ruleHint: 'Từ ghép stock + pile → nhấn âm 1 [stock]' },
];

// ============================================================================
// CHẶNG 2: TRANG 496–498 — BÀI 149: returning – resulting (Chốt Phần XII)
// ============================================================================

export const B149_MINDMAP: MindmapNode495[] = [
  { step: '1', label: 'Trọng âm', detail: 'Mẫu [re] + NA + [ing] (3 âm tiết) → nhấn âm thứ 2 [tur]', tone: 'blue' },
  { step: '2', label: 'Âm [ur]', detail: '[ur] + phụ âm [n] (trừ R) → đọc /ɜː/ → [tur] = /ˈtɜː/', tone: 'amber' },
  { step: '3', label: 'Âm [re]', detail: 'Tiền tố [re] không nhấn trọng âm → đọc /rɪ/', tone: 'emerald' },
  { step: '4', label: 'Âm [ng]', detail: '[ng] đọc /ŋ/ → ghép bước: /ˈtɜː/ → /ˈtɜː.nɪŋ/ → /rɪˈtɜː.nɪŋ/', tone: 'slate' },
];

export const B149_PRACTICE_WORDS: PracticeWord495[] = [
  // Bảng ① — Trang 498 (16 từ [re-...-ing] nhóm [u, ur, or])
  { word: 'rebuffing', ipa: '/rɪˈbʌ.fɪŋ/', table: 1, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ff) → /ʌ/' },
  { word: 'rebuking', ipa: '/rɪˈbjuː.kɪŋ/', table: 1, soundTag: '/juː/', ruleHint: '[u] + 1 PA (k) + [ing] → /juː/' },
  { word: 'rebutting', ipa: '/rɪˈbʌ.tɪŋ/', table: 1, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (tt) → /ʌ/' },
  { word: 'recruiting', ipa: '/rɪˈkruː.tɪŋ/', table: 1, soundTag: '/uː/', ruleHint: '[ui] sau [r] → /uː/' },
  { word: 'recurring', ipa: '/rɪˈkɜː.rɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: 'Gốc recur ([ur] cuối) + ing → /ɜː/' },
  { word: 'reducing', ipa: '/rɪˈdjuː.sɪŋ/', table: 1, soundTag: '/juː/', ruleHint: '[u] + 1 PA (c) + [ing] → /juː/; [c]+i → /s/' },
  { word: 'refunding', ipa: '/rɪˈfʌn.dɪŋ/', table: 1, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (nd) → /ʌ/' },
  { word: 'resuming', ipa: '/rɪˈzjuː.mɪŋ/', table: 1, soundTag: '/juː/', ruleHint: '[s] giữa 2 NA → /z/; [u]+1 PA+[ing] → /juː/' },
  { word: 'refusing', ipa: '/rɪˈfjuː.zɪŋ/', table: 1, soundTag: '/juː/', ruleHint: '[u] + 1 PA (s) + [ing] → /juː/; [s] → /z/' },
  { word: 'refuting', ipa: '/rɪˈfjuː.tɪŋ/', table: 1, soundTag: '/juː/', ruleHint: '[u] + 1 PA (t) + [ing] → /juː/' },
  { word: 'repulsing', ipa: '/rɪˈpʌl.sɪŋ/', table: 1, soundTag: '/ʌ/', ruleHint: '[u] + 2 PA (ls) → /ʌ/' },
  { word: 'retorting', ipa: '/rɪˈtɔː.tɪŋ/', table: 1, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'resulting', ipa: '/rɪˈzʌl.tɪŋ/', table: 1, soundTag: '/ʌ/', ruleHint: '[s] giữa 2 NA → /z/; [u]+2 PA (lt) → /ʌ/' },
  { word: 'returning', ipa: '/rɪˈtɜː.nɪŋ/', table: 1, soundTag: '/ɜː/', ruleHint: '[ur] + PA (n) → /ɜː/' },
  { word: 'reusing', ipa: '/ˌriːˈjuː.zɪŋ/', table: 1, soundTag: '/juː/', ruleHint: 're- nghĩa "lại" → /riː/; [u]+1 PA+[ing] → /juː/' },
  { word: 'restoring', ipa: '/rɪˈstɔː.rɪŋ/', table: 1, soundTag: '/ɔː/', ruleHint: '[or] → /ɔː/' },

  // Bảng ② — Trang 498 (16 từ [re-...-ing] nhóm [ar, er, ir, or])
  { word: 'recharging', ipa: '/riːˈtʃɑː.dʒɪŋ/', table: 2, soundTag: '/ɑː/', ruleHint: '[ar] + PA → /ɑː/; [g]+i → /dʒ/' },
  { word: 'referring', ipa: '/rɪˈfɜː.rɪŋ/', table: 2, soundTag: '/ɜː/', ruleHint: 'Gốc refer ([er] cuối) + ing → /ɜː/' },
  { word: 'regarding', ipa: '/rɪˈɡɑː.dɪŋ/', table: 2, soundTag: '/ɑː/', ruleHint: '[ar] + PA (d) → /ɑː/' },
  { word: 'remarking', ipa: '/rɪˈmɑː.kɪŋ/', table: 2, soundTag: '/ɑː/', ruleHint: '[ar] + PA (k) → /ɑː/' },
  { word: 'repairing', ipa: '/rɪˈpeə.rɪŋ/', table: 2, soundTag: '/eə/', ruleHint: '[air] → /eə/' },
  { word: 'requiring', ipa: '/rɪˈkwaɪə.rɪŋ/', table: 2, soundTag: '/aɪə/', ruleHint: '[qu] → /kw/; [ir]+NA [i] → /aɪə/' },
  { word: 'reserving', ipa: '/rɪˈzɜː.vɪŋ/', table: 2, soundTag: '/ɜː/', ruleHint: '[s] giữa 2 NA → /z/; [er]+PA (v) → /ɜː/' },
  { word: 'restarting', ipa: '/riːˈstɑː.tɪŋ/', table: 2, soundTag: '/ɑː/', ruleHint: '[ar] + PA (t) → /ɑː/' },
  { word: 'retarding', ipa: '/rɪˈtɑː.dɪŋ/', table: 2, soundTag: '/ɑː/', ruleHint: '[ar] + PA (d) → /ɑː/' },
  { word: 'retiring', ipa: '/rɪˈtaɪə.rɪŋ/', table: 2, soundTag: '/aɪə/', ruleHint: '[ir] + NA [i] → /aɪə/' },
  { word: 'reversing', ipa: '/rɪˈvɜː.sɪŋ/', table: 2, soundTag: '/ɜː/', ruleHint: '[er] + PA (s) → /ɜː/' },
  { word: 'reverting', ipa: '/rɪˈvɜː.tɪŋ/', table: 2, soundTag: '/ɜː/', ruleHint: '[er] + PA (t) → /ɜː/' },
  { word: 'resorting', ipa: '/rɪˈzɔː.tɪŋ/', table: 2, soundTag: '/ɔː/', ruleHint: '[s] giữa 2 NA → /z/; [or] → /ɔː/' },
  { word: 'reporting', ipa: '/rɪˈpɔː.tɪŋ/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'recording', ipa: '/rɪˈkɔː.dɪŋ/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'reforming', ipa: '/rɪˈfɔː.mɪŋ/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },

  // Bảng ③ — Trang 497 (12 từ [re]+NA+[er])
  { word: 'recliner', ipa: '/rɪˈklaɪ.nə/', table: 3, soundTag: '/aɪ/', ruleHint: '[re]+NA+[er] nhấn âm 2; [i]+1 PA+[er] → /aɪ/' },
  { word: 'reviser', ipa: '/rɪˈvaɪ.zə/', table: 3, soundTag: '/aɪ/', ruleHint: '[i]+1 PA+[er] → /aɪ/; [s] giữa 2 NA → /z/' },
  { word: 'recorder', ipa: '/rɪˈkɔː.də/', table: 3, soundTag: '/ɔː/', ruleHint: '[or] → /ɔː/' },
  { word: 'recover', ipa: '/rɪˈkʌ.və/', table: 3, soundTag: '/ʌ/', ruleHint: 'Nhóm [o] đọc /ʌ/ (cover, love, come)' },
  { word: 'rejoinder', ipa: '/rɪˈdʒɔɪn.də/', table: 3, soundTag: '/ɔɪ/', ruleHint: '[oi] → /ɔɪ/' },
  { word: 'remainder', ipa: '/rɪˈmeɪn.də/', table: 3, soundTag: '/eɪ/', ruleHint: '[ai] → /eɪ/' },
  { word: 'remember', ipa: '/rɪˈmem.bə/', table: 3, soundTag: '/e/', ruleHint: '[e] + 2 PA (mb) → /e/' },
  { word: 'reporter', ipa: '/rɪˈpɔː.tə/', table: 3, soundTag: '/ɔː/', ruleHint: '[or] → /ɔː/' },
  { word: 'reverter', ipa: '/rɪˈvɜː.tə/', table: 3, soundTag: '/ɜː/', ruleHint: '[er] + PA (t) → /ɜː/' },
  { word: 'revolver', ipa: '/rɪˈvɒl.və/', table: 3, soundTag: '/ɒ/', ruleHint: '[o] + 2 PA (lv) → /ɒ/' },
  { word: 'receiver', ipa: '/rɪˈsiː.və/', table: 3, soundTag: '/iː/', ruleHint: '[ei] sau [c] → /iː/' },
  { word: 'reminder', ipa: '/rɪˈmaɪn.də/', table: 3, soundTag: '/aɪ/', ruleHint: '[ind] nhấn trọng âm → /aɪnd/' },
];

export const B149_EXCEPTIONS: ExceptionWord495[] = [
  { word: 'register', ipa: '/ˈre.dʒɪs.tə/', note: 'Nhấn âm 1 [re], không nhấn âm 2 như remember.' },
  { word: 'rescuing', ipa: '/ˈres.kjuː.ɪŋ/', note: 'Gốc rescue nhấn âm 1 → thêm -ing vẫn giữ trọng âm 1.' },
  { word: 'reminding', ipa: '/rɪˈmaɪn.dɪŋ/', note: 'Sách ghi chú bảng ngoại lệ Tr. 498; thực tế từ điển chuẩn nhấn âm 2 /rɪˈmaɪn.dɪŋ/.' },
];

// ============================================================================
// CHẶNG 3: TRANG 499–502 — MỞ KHÓA PHẦN XIII & BÀI 150: survival – proposal
// ============================================================================

export const B150_VAL_SAL_RULES: {
  id: 'vowel' | 'consonant';
  title: string;
  formula: string;
  mapping: { letter: string; sound: string }[];
  examples: { word: string; ipa: string; highlight: string }[];
}[] = [
  {
    id: 'vowel',
    title: 'Quy luật 1: Trước [val, sal] là nguyên âm',
    formula: 'Nguyên âm đứng sát ngay trước [val, sal] → đọc âm dài / nguyên âm đôi',
    mapping: [
      { letter: '[a]', sound: '/eɪ/' },
      { letter: '[e]', sound: '/iː/' },
      { letter: '[i]', sound: '/aɪ/' },
      { letter: '[o]', sound: '/əʊ/' },
      { letter: '[u]', sound: '/juː/ · /uː/' },
    ],
    examples: [
      { word: 'survival', ipa: '/səˈvaɪ.vəl/', highlight: 'i + val → /aɪ/' },
      { word: 'proposal', ipa: '/prəˈpəʊ.zəl/', highlight: 'o + sal → /əʊ/' },
      { word: 'refusal', ipa: '/rɪˈfjuː.zəl/', highlight: 'u + sal → /juː/' },
      { word: 'basal', ipa: '/ˈbeɪ.sl̩/', highlight: 'a + sal → /eɪ/' },
    ],
  },
  {
    id: 'consonant',
    title: 'Quy luật 2: Trước [val, sal] có thêm 1 phụ âm',
    formula: 'Nguyên âm + 1 phụ âm + [val, sal] (tức 2 PA ở giữa) → đọc âm ngắn',
    mapping: [
      { letter: '[a]', sound: '/æ/' },
      { letter: '[e]', sound: '/e/' },
      { letter: '[i]', sound: '/ɪ/' },
      { letter: '[o]', sound: '/ɒ/' },
      { letter: '[u]', sound: '/ʌ/' },
    ],
    examples: [
      { word: 'vassal', ipa: '/ˈvæ.səl/', highlight: 'a + s + sal → /æ/' },
      { word: 'dismissal', ipa: '/dɪsˈmɪ.səl/', highlight: 'i + s + sal → /ɪ/' },
      { word: 'colossal', ipa: '/kəˈlɒ.sl̩/', highlight: 'o + s + sal → /ɒ/' },
      { word: 'missal', ipa: '/ˈmɪ.səl/', highlight: 'i + s + sal → /ɪ/' },
    ],
  },
];

export const B150_MINDMAP: MindmapNode495[] = [
  { step: '1', label: 'Trọng âm', detail: 'Quy luật dấu hiệu [val, sal] → nhấn ngay trước [al] là [po]', tone: 'blue' },
  { step: '2', label: 'Âm [o]', detail: 'Trước [sal] là nguyên âm [o] (Quy luật 1) → [o] đọc /əʊ/', tone: 'amber' },
  { step: '3', label: 'Âm [s]', detail: '[s] kẹp giữa 2 nguyên âm [o] và [a] → đọc /z/', tone: 'emerald' },
  { step: '4', label: 'Âm [p, r, l]', detail: 'Các phụ âm [p, r, l] giữ nguyên → /prəˈpəʊ.zəl/', tone: 'slate' },
];

export const B150_EXCEPTIONS: ExceptionWord495[] = [
  { word: 'carnival', ipa: '/ˈkɑː.nɪ.vəl/', note: 'Nhấn âm 1 [car] /ˈkɑː/ thay vì âm 2 [ni].' },
  { word: 'festival', ipa: '/ˈfes.tə.vəl/', note: 'Nhấn âm 1 [fes] /ˈfes/ thay vì âm 2 [ti].' },
  { word: 'interval', ipa: '/ˈɪn.tə.vəl/', note: 'Nhấn âm 1 [in] /ˈɪn/ thay vì âm 2 [ter].' },
];

export const B150_PRACTICE_WORDS: PracticeWord495[] = [
  // Bảng ① — Trang 502 (20 từ)
  { word: 'basal', ipa: '/ˈbeɪ.sl̩/', table: 1, soundTag: '/eɪ/', ruleHint: 'Trước [sal] là [a] → /eɪ/' },
  { word: 'causal', ipa: '/ˈkɔː.zəl/', table: 1, soundTag: '/ɔː/', ruleHint: '[au] luôn đọc /ɔː/; [s] giữa 2 NA → /z/' },
  { word: 'missal', ipa: '/ˈmɪ.səl/', table: 1, soundTag: '/ɪ/', ruleHint: 'Trước [sal] có thêm PA [s] → [i] đọc /ɪ/' },
  { word: 'dorsal', ipa: '/ˈdɔː.səl/', table: 1, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'sisal', ipa: '/ˈsaɪ.səl/', table: 1, soundTag: '/aɪ/', ruleHint: 'Trước [sal] là [i] → /aɪ/' },
  { word: 'vassal', ipa: '/ˈvæ.səl/', table: 1, soundTag: '/æ/', ruleHint: 'Trước [sal] có thêm PA [s] → [a] đọc /æ/' },
  { word: 'nasal', ipa: '/ˈneɪ.zəl/', table: 1, soundTag: '/eɪ/', ruleHint: 'Trước [sal] là [a] → /eɪ/; [s] giữa 2 NA → /z/' },
  { word: 'oval', ipa: '/ˈəʊ.vəl/', table: 1, soundTag: '/əʊ/', ruleHint: 'Trước [val] là [o] → /əʊ/' },
  { word: 'larval', ipa: '/ˈlɑː.vəl/', table: 1, soundTag: '/ɑː/', ruleHint: '[ar] + PA (v) → /ɑː/' },
  { word: 'naval', ipa: '/ˈneɪ.vəl/', table: 1, soundTag: '/eɪ/', ruleHint: 'Trước [val] là [a] → /eɪ/' },
  { word: 'rival', ipa: '/ˈraɪ.vəl/', table: 1, soundTag: '/aɪ/', ruleHint: 'Trước [val] là [i] → /aɪ/' },
  { word: 'arrival', ipa: '/əˈraɪ.vəl/', table: 1, soundTag: '/aɪ/', ruleHint: 'Nhấn ngay trước [val]: [i] → /aɪ/' },
  { word: 'accusal', ipa: '/əˈkjuː.zəl/', table: 1, soundTag: '/juː/', ruleHint: 'Trước [sal] là [u] → /juː/; [s] → /z/' },
  { word: 'arousal', ipa: '/əˈraʊ.zəl/', table: 1, soundTag: '/aʊ/', ruleHint: '[ou] → /aʊ/; [s] giữa 2 NA → /z/' },
  { word: 'colossal', ipa: '/kəˈlɒ.sl̩/', table: 1, soundTag: '/ɒ/', ruleHint: 'Trước [sal] có thêm PA [s] → [o] đọc /ɒ/' },
  { word: 'perusal', ipa: '/pəˈruː.zəl/', table: 1, soundTag: '/uː/', ruleHint: '[u] sau [r] trước [sal] → /uː/' },
  { word: 'revival', ipa: '/rɪˈvaɪ.vəl/', table: 1, soundTag: '/aɪ/', ruleHint: 'Trước [val] là [i] → /aɪ/' },
  { word: 'datival', ipa: '/dəˈtaɪ.vəl/', table: 1, soundTag: '/aɪ/', ruleHint: 'Trước [val] là [i] → /aɪ/' },
  { word: 'survival', ipa: '/səˈvaɪ.vəl/', table: 1, soundTag: 'aɪ' === 'aɪ' ? '/aɪ/' : '/aɪ/', ruleHint: 'Từ mẫu Bài 150: [i] trước [val] → /aɪ/' },
  { word: 'approval', ipa: '/əˈpruː.vəl/', table: 1, soundTag: '/uː/', ruleHint: '[o] (gốc approve) → /uː/' },

  // Bảng ② — Trang 502 (20 từ)
  { word: 'espousal', ipa: '/ɪˈspaʊ.zəl/', table: 2, soundTag: '/aʊ/', ruleHint: '[ou] → /aʊ/; [s] giữa 2 NA → /z/' },
  { word: 'proposal', ipa: '/prəˈpəʊ.zəl/', table: 2, soundTag: '/əʊ/', ruleHint: 'Từ mẫu Bài 150: [o] trước [sal] → /əʊ/' },
  { word: 'reprisal', ipa: '/rɪˈpraɪ.zəl/', table: 2, soundTag: '/aɪ/', ruleHint: 'Trước [sal] là [i] → /aɪ/; [s] → /z/' },
  { word: 'reversal', ipa: '/rɪˈvɜː.səl/', table: 2, soundTag: '/ɜː/', ruleHint: '[er] + PA (s) → /ɜː/' },
  { word: 'appraisal', ipa: '/əˈpreɪ.zəl/', table: 2, soundTag: '/eɪ/', ruleHint: '[ai] → /eɪ/; [s] giữa 2 NA → /z/' },
  { word: 'dismissal', ipa: '/dɪsˈmɪ.səl/', table: 2, soundTag: '/ɪ/', ruleHint: 'Trước [sal] có thêm PA [s] → [i] đọc /ɪ/' },
  { word: 'dispersal', ipa: '/dɪˈspɜː.səl/', table: 2, soundTag: '/ɜː/', ruleHint: '[er] + PA (s) → /ɜː/' },
  { word: 'occlusal', ipa: '/əˈkluː.zəl/', table: 2, soundTag: '/uː/', ruleHint: '[u] sau [l] trước [sal] → /uː/' },
  { word: 'disposal', ipa: '/dɪˈspəʊ.zəl/', table: 2, soundTag: '/əʊ/', ruleHint: 'Trước [sal] là [o] → /əʊ/; [s] → /z/' },
  { word: 'coeval', ipa: '/kəʊˈiː.vəl/', table: 2, soundTag: '/iː/', ruleHint: 'Trước [val] là [e] → /iː/' },
  { word: 'refusal', ipa: '/rɪˈfjuː.zəl/', table: 2, soundTag: '/juː/', ruleHint: 'Trước [sal] là [u] → /juː/; [s] → /z/' },
  { word: 'rehearsal', ipa: '/rɪˈhɜː.səl/', table: 2, soundTag: '/ɜː/', ruleHint: '[ear]+PA (s) → /ɜː/' },
  { word: 'phrasal', ipa: '/ˈfreɪ.zəl/', table: 2, soundTag: '/eɪ/', ruleHint: '[ph] → /f/; [a] trước [sal] → /eɪ/' },
  { word: 'primeval', ipa: '/praɪˈmiː.vəl/', table: 2, soundTag: '/iː/', ruleHint: 'Trước [val] là [e] → /iː/' },
  { word: 'removal', ipa: '/rɪˈmuː.vəl/', table: 2, soundTag: '/uː/', ruleHint: 'Gốc remove: [o] → /uː/' },
  { word: 'retrieval', ipa: '/rɪˈtriː.vəl/', table: 2, soundTag: '/iː/', ruleHint: '[ie] trước [val] → /iː/' },
  { word: 'relatival', ipa: '/ˌre.ləˈtaɪ.vəl/', table: 2, soundTag: '/aɪ/', ruleHint: 'Nhấn ngay trước [val]: [i] → /aɪ/' },
  { word: 'universal', ipa: '/ˌjuː.nɪˈvɜː.səl/', table: 2, soundTag: '/ɜː/', ruleHint: 'Nhấn ngay trước [sal]: [er]+PA → /ɜː/' },
  { word: 'ogival', ipa: '/əʊˈdʒaɪ.vəl/', table: 2, soundTag: '/aɪ/', ruleHint: '[g]+i → /dʒ/; [i] trước [val] → /aɪ/' },
  { word: 'estival', ipa: '/ɪˈstaɪ.vəl/', table: 2, soundTag: '/aɪ/', ruleHint: 'Trước [val] là [i] → /aɪ/' },
];

// ============================================================================
// CHẶNG 4: TRANG 503–506 — BÀI 151: external – bilateral
// ============================================================================

export const B151_CONSONANT_X_BRANCHES: BranchItem495[] = [
  {
    id: 'x-gz',
    phoneme: '/ɡˈz/',
    label: '1. [x] trước trọng âm & nằm giữa 2 nguyên âm',
    rule: 'Khi [x] đứng trước âm tiết nhấn trọng âm và kẹp giữa 2 nguyên âm → rung mạnh thành /ɡˈz/.',
    examples: [
      { word: 'exam', ipa: '/ɪɡˈzæm/', highlight: 'exa' },
      { word: 'exact', ipa: '/ɪɡˈzækt/', highlight: 'exa' },
    ],
  },
  {
    id: 'x-ks-stress',
    phoneme: '/kˈs/',
    label: '2. [x] trước trọng âm & KHÔNG ở giữa 2 nguyên âm',
    rule: 'Trong external, [x] đứng trước [ter] nhấn trọng âm và sau [x] là phụ âm [t] → đọc /kˈs/ (/ɪkˈstɜː.nəl/).',
    examples: [
      { word: 'external', ipa: '/ɪkˈstɜː.nəl/', highlight: 'ext' },
      { word: 'explore', ipa: '/ɪkˈsplɔː/', highlight: 'exp' },
    ],
  },
  {
    id: 'x-ks-after',
    phoneme: '/ks/',
    label: '3. [x] đứng sau trọng âm',
    rule: 'Khi trọng âm rơi phía trước [x] → đọc gọn /ks/.',
    examples: [
      { word: 'exile', ipa: '/ˈek.saɪl/', highlight: 'ex' },
      { word: 'textile', ipa: '/ˈteks.taɪl/', highlight: 'ext' },
    ],
  },
];

export const B151_MINDMAP: MindmapNode495[] = [
  { step: '1', label: 'Trọng âm', detail: 'Trước [al] có 2 phụ âm [rn] → nhấn ngay trước [al] là [ter]', tone: 'blue' },
  { step: '2', label: 'Âm [er]', detail: '[er] + phụ âm [n] (trừ R) → đọc /ɜː/ → [ter] = /ˈtɜː/', tone: 'amber' },
  { step: '3', label: 'Âm [x]', detail: '[x] trước trọng âm + sau là PA [t] → đọc /kˈs/ ([ex] = /ɪkˈs/)', tone: 'emerald' },
  { step: '4', label: 'Âm [al]', detail: '[al] không nhấn trọng âm đọc /əl/ → /ɪkˈstɜː.nəl/', tone: 'slate' },
];

export const B151_PRACTICE_WORDS: PracticeWord495[] = [
  // Bảng ① — Trang 505 (20 từ)
  { word: 'internal', ipa: '/ɪnˈtɜː.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rn] trước [al] → nhấn [ter] /ɜː/' },
  { word: 'Portugal', ipa: '/ˈpɔː.tʃə.ɡəl/', table: 1, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [g] trước [al] → nhấn cách 1 âm [Por]' },
  { word: 'prodigal', ipa: '/ˈprɒ.dɪ.ɡəl/', table: 1, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [g] trước [al] → nhấn [pro] /ɒ/' },
  { word: 'cardinal', ipa: '/ˈkɑː.dɪ.nəl/', table: 1, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [car] /ɑː/' },
  { word: 'informal', ipa: '/ɪnˈfɔː.məl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rm] trước [al] → nhấn [for] /ɔː/' },
  { word: 'arsenal', ipa: '/ˈɑː.sə.nəl/', table: 1, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [ar] /ɑː/' },
  { word: 'autumnal', ipa: '/ɔːˈtʌm.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [mn] trước [al] → nhấn [tum] /ʌ/' },
  { word: 'nocturnal', ipa: '/nɒkˈtɜː.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rn] trước [al] → nhấn [tur] /ɜː/' },
  { word: 'communal', ipa: '/ˈkɒ.mjʊ.nəl/', table: 1, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [com] /ɒ/' },
  { word: 'coronal', ipa: '/ˈkɒ.rə.nəl/', table: 1, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [co] /ɒ/' },
  { word: 'marginal', ipa: '/ˈmɑː.dʒɪ.nəl/', table: 1, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [mar] /ɑː/' },
  { word: 'maternal', ipa: '/məˈtɜː.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rn] trước [al] → nhấn [ter] /ɜː/' },
  { word: 'hibernal', ipa: '/haɪˈbɜː.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rn] trước [al] → nhấn [ber] /ɜː/' },
  { word: 'infernal', ipa: '/ɪnˈfɜː.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rn] trước [al] → nhấn [fer] /ɜː/' },
  { word: 'conjugal', ipa: '/ˈkɒn.dʒʊ.ɡəl/', table: 1, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [g] trước [al] → nhấn [con] /ɒ/' },
  { word: 'paternal', ipa: '/pəˈtɜː.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rn] trước [al] → nhấn [ter] /ɜː/' },
  { word: 'diurnal', ipa: '/daɪˈɜː.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rn] trước [al] → nhấn [ur] /ɜː/' },
  { word: 'eternal', ipa: '/ɪˈtɜː.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rn] trước [al] → nhấn [ter] /ɜː/' },
  { word: 'fraternal', ipa: '/frəˈtɜː.nəl/', table: 1, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rn] trước [al] → nhấn [ter] /ɜː/' },
  { word: 'germinal', ipa: '/ˈdʒɜː.mɪ.nəl/', table: 1, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [ger] /ɜː/' },

  // Bảng ② — Trang 505 (20 từ)
  { word: 'ordinal', ipa: '/ˈɔː.dɪ.nəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [or] /ɔː/' },
  { word: 'original', ipa: '/əˈrɪ.dʒə.nəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn cách 1 âm [ri]' },
  { word: 'cultural', ipa: '/ˈkʌl.tʃə.rəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [r] trước [al] → nhấn [cul] /ʌ/' },
  { word: 'deferral', ipa: '/dɪˈfɜː.rəl/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rr] trước [al] → nhấn [fer] /ɜː/' },
  { word: 'personal', ipa: '/ˈpɜː.sə.nəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [per] /ɜː/' },
  { word: 'usual', ipa: '/ˈjuː.ʒʊ.əl/', table: 2, soundTag: 'NA → cách 1 âm', ruleHint: 'Trước [al] là NA [u] → nhấn cách 1 âm [u]' },
  { word: 'terminal', ipa: '/ˈtɜː.mɪ.nəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [ter] /ɜː/' },
  { word: 'orchestral', ipa: '/ɔːˈkes.trəl/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '3 PA [str] trước [al] → nhấn [ches] /e/' },
  { word: 'funeral', ipa: '/ˈfjuː.nə.rəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [r] trước [al] → nhấn [fu] /juː/' },
  { word: 'immortal', ipa: '/ɪˈmɔː.təl/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rt] trước [al] → nhấn [mor] /ɔː/' },
  { word: 'rebuttal', ipa: '/rɪˈbʌ.təl/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [tt] trước [al] → nhấn [but] /ʌ/' },
  { word: 'numeral', ipa: '/ˈnjuː.mə.rəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [r] trước [al] → nhấn [nu] /njuː/' },
  { word: 'sculptural', ipa: '/ˈskʌlp.tʃə.rəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [r] trước [al] → nhấn [sculp] /ʌ/' },
  { word: 'sepulchral', ipa: '/sɪˈpʌl.krəl/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '[lchr] trước [al] → nhấn [pul] /ʌ/; [chr]→/kr/' },
  { word: 'structural', ipa: '/ˈstrʌk.tʃə.rəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [r] trước [al] → nhấn [struc] /ʌ/' },
  { word: 'referral', ipa: '/rɪˈfɜː.rəl/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rr] trước [al] → nhấn [fer] /ɜː/' },
  { word: 'virginal', ipa: '/ˈvɜː.dʒɪ.nəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn [vir] /ɜː/' },
  { word: 'virtual', ipa: '/ˈvɜː.tʃʊ.əl/', table: 2, soundTag: 'NA → cách 1 âm', ruleHint: 'Trước [al] là NA [u] → nhấn [vir] /ɜː/' },
  { word: 'vertebral', ipa: '/ˈvɜː.tɪ.brəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: 'Cụm [br] tính 1 nhóm PA → nhấn [ver] /ɜː/' },
  { word: 'corporal', ipa: '/ˈkɔː.pə.rəl/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [r] trước [al] → nhấn [cor] /ɔː/' },

  // Bảng ③ — Trang 506 (21 từ dài 3–5 âm tiết)
  { word: 'arbitral', ipa: '/ˈɑː.bɪ.trəl/', table: 3, soundTag: '1 PA → cách 1 âm', ruleHint: 'Cụm [tr] như 1 nhóm PA → nhấn [ar] /ɑː/' },
  { word: 'oriental', ipa: '/ˌɔː.rɪˈen.təl/', table: 3, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [nt] trước [al] → nhấn [en] /e/' },
  { word: 'bilingual', ipa: '/baɪˈlɪŋ.ɡwəl/', table: 3, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [ng] trước [ual] → nhấn [lin] /ɪ/' },
  { word: 'cornmeal', ipa: '/ˈkɔːn.miːl/', table: 3, soundTag: '1 PA → cách 1 âm', ruleHint: 'Từ ghép corn + meal → nhấn âm 1 [corn]' },
  { word: 'corporeal', ipa: '/kɔːˈpɔː.rɪ.əl/', table: 3, soundTag: 'NA → cách 1 âm', ruleHint: 'Trước [al] là NA [e] → nhấn cách 1 âm [po]' },
  { word: 'epidermal', ipa: '/ˌe.pɪˈdɜː.məl/', table: 3, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [rm] trước [al] → nhấn [der] /ɜː/' },
  { word: 'horizontal', ipa: '/ˌhɒ.rɪˈzɒn.tl̩/', table: 3, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [nt] trước [al] → nhấn [zon] /ɒ/' },
  { word: 'punctual', ipa: '/ˈpʌŋk.tʃʊ.əl/', table: 3, soundTag: 'NA → cách 1 âm', ruleHint: 'Trước [al] là NA [u] → nhấn [punc] /ʌ/' },
  { word: 'societal', ipa: '/səˈsaɪ.ə.tl̩/', table: 3, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [t] trước [al] → nhấn cách 1 âm [ci]' },
  { word: 'triumphal', ipa: '/traɪˈʌm.fəl/', table: 3, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [mph] trước [al] → nhấn [um] /ʌ/' },
  { word: 'collateral', ipa: '/kɒˈlæ.tə.rəl/', table: 3, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [r] trước [al] → nhấn cách 1 âm [la]' },
  { word: 'unusual', ipa: '/ʌnˈjuː.ʒʊ.əl/', table: 3, soundTag: 'NA → cách 1 âm', ruleHint: 'Trước [al] là NA [u] → nhấn cách 1 âm [u]' },
  { word: 'individual', ipa: '/ˌɪn.dɪˈvɪ.dʒʊ.əl/', table: 3, soundTag: 'NA → cách 1 âm', ruleHint: 'Trước [al] là NA [u] → nhấn cách 1 âm [vi]' },
  { word: 'supplemental', ipa: '/ˌsʌp.lɪˈmen.tl̩/', table: 3, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [nt] trước [al] → nhấn [men] /e/' },
  { word: 'agricultural', ipa: '/ˌæ.ɡrɪˈkʌl.tʃə.rəl/', table: 3, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [r] trước [al] → nhấn cách 1 âm [cul]' },
  { word: 'segmental', ipa: '/seɡˈmen.təl/', table: 3, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [nt] trước [al] → nhấn [men] /e/' },
  { word: 'phenomenal', ipa: '/fɪˈnɒ.mɪ.nəl/', table: 3, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [al] → nhấn cách 1 âm [no]' },
  { word: 'fundamental', ipa: '/ˌfʌn.dəˈmen.tl̩/', table: 3, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [nt] trước [al] → nhấn [men] /e/' },
  { word: 'municipal', ipa: '/mjuːˈnɪ.sɪ.pəl/', table: 3, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [p] trước [al] → nhấn cách 1 âm [ni]' },
  { word: 'puerperal', ipa: '/pjuːˈɜː.pə.rəl/', table: 3, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [r] trước [al] → nhấn cách 1 âm [er]' },
  { word: 'argumental', ipa: '/ˌɑː.ɡjuˈmen.tl̩/', table: 3, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [nt] trước [al] → nhấn [men] /e/' },
];

// ============================================================================
// CHẶNG 5: TRANG 507–509 — BÀI 152: microphone – diagnose
// ============================================================================

export const B152_MINDMAP: MindmapNode495[] = [
  { step: '1', label: 'Trọng âm', detail: 'Đuôi [o]+1 PA+[e] ([ose]) → nhấn cách [o] 1 âm tiết là [di]', tone: 'blue' },
  { step: '2', label: 'Âm [i]', detail: '[i] đứng trước nguyên âm [a] → đọc /aɪ/ → [di] = /ˈdaɪ/', tone: 'amber' },
  { step: '3', label: 'Âm [s]', detail: '[s] nằm giữa 2 nguyên âm [o] và [e] → đọc /z/', tone: 'emerald' },
  { step: '4', label: 'Âm [ose]', detail: '[o]+1 PA+[e] không nhấn → /əʊz/ (dấu huyền) → /ˈdaɪ.əɡ.nəʊz/', tone: 'slate' },
];

export const B152_PRACTICE_WORDS: PracticeWord495[] = [
  // Bảng ① — Trang 509 (20 từ)
  { word: 'adipose', ipa: '/ˈæ.dɪ.pəʊs/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ose] 1 âm → [a] /æ/; [ose] → /əʊs/' },
  { word: 'telescope', ipa: '/ˈte.lɪs.kəʊp/', table: 1, soundTag: '/e/', ruleHint: 'Nhấn cách [ope] 1 âm → [te] /e/; [ope] → /əʊp/' },
  { word: 'anecdote', ipa: '/ˈæ.nɪk.dəʊt/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ote] 1 âm → [a] /æ/; [ote] → /əʊt/' },
  { word: 'antelope', ipa: '/ˈæn.tɪ.ləʊp/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ope] 1 âm → [an] /æ/; [ope] → /əʊp/' },
  { word: 'antidote', ipa: '/ˈæn.tɪ.dəʊt/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ote] 1 âm → [an] /æ/; [ote] → /əʊt/' },
  { word: 'baritone', ipa: '/ˈbæ.rɪ.təʊn/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [one] 1 âm → [ba] /æ/; [one] → /əʊn/' },
  { word: 'bellicose', ipa: '/ˈbe.lɪ.kəʊs/', table: 1, soundTag: '/e/', ruleHint: 'Nhấn cách [ose] 1 âm → [be] /e/; [ose] → /əʊs/' },
  { word: 'camisole', ipa: '/ˈkæ.mɪ.səʊl/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ole] 1 âm → [ca] /æ/; [ole] → /əʊl/' },
  { word: 'capriole', ipa: '/ˈkæ.prɪ.əʊl/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ole] 1 âm → [ca] /æ/' },
  { word: 'casserole', ipa: '/ˈkæ.sə.rəʊl/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ole] 1 âm → [ca] /æ/; [ole] → /əʊl/' },
  { word: 'cellulose', ipa: '/ˈse.ljʊ.ləʊs/', table: 1, soundTag: '/e/', ruleHint: '[c]+e → /s/; nhấn cách [ose] 1 âm → [ce] /se/' },
  { word: 'creosote', ipa: '/ˈkrɪ.ə.səʊt/', table: 1, soundTag: '/ɪ/', ruleHint: 'Nhấn cách [ote] 1 âm → [cre] /ɪ/; [ote] → /əʊt/' },
  { word: 'collarbone', ipa: '/ˈkɒ.lə.bəʊn/', table: 1, soundTag: '/ɒ/', ruleHint: 'Nhấn cách [one] 1 âm → [col] /ɒ/; [one] → /əʊn/' },
  { word: 'comatose', ipa: '/ˈkəʊ.mə.təʊs/', table: 1, soundTag: '/əʊ/', ruleHint: 'Gốc coma (/ˈkəʊ.mə/) + [ose] → /ˈkəʊ.mə.təʊs/' },
  { word: 'cornerstone', ipa: '/ˈkɔː.nəs.təʊn/', table: 1, soundTag: '/ɔː/', ruleHint: 'Nhấn âm 1 [cor] /ɔː/; [one] → /əʊn/' },
  { word: 'grandiose', ipa: '/ˈɡræn.dɪ.əʊs/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ose] 1 âm → [gran] /æ/' },
  { word: 'diagnose', ipa: '/ˈdaɪ.əɡ.nəʊz/', table: 1, soundTag: '/aɪ/', ruleHint: '[i]+NA → /aɪ/; [ose] → /əʊz/' },
  { word: 'envelope', ipa: '/ˈen.və.ləʊp/', table: 1, soundTag: '/e/', ruleHint: 'Nhấn cách [ope] 1 âm → [en] /e/; [ope] → /əʊp/' },
  { word: 'telephone', ipa: '/ˈte.lɪ.fəʊn/', table: 1, soundTag: '/e/', ruleHint: '[ph] → /f/; nhấn cách [one] 1 âm → [te] /e/' },
  { word: 'saxophone', ipa: '/ˈsæk.sə.fəʊn/', table: 1, soundTag: '/æ/', ruleHint: '[x] sau trọng âm → /ks/; [one] → /əʊn/' },

  // Bảng ② — Trang 509 (18 từ: 12 từ chính + 6 từ cuối trang)
  { word: 'horoscope', ipa: '/ˈhɒ.rəs.kəʊp/', table: 2, soundTag: '/ɒ/', ruleHint: 'Nhấn cách [ope] 1 âm → [ho] /ɒ/' },
  { word: 'silicone', ipa: '/ˈsɪ.lɪ.kəʊn/', table: 2, soundTag: '/ɪ/', ruleHint: 'Nhấn cách [one] 1 âm → [si] /ɪ/; [one] → /əʊn/' },
  { word: 'herringbone', ipa: '/ˈhe.rɪŋ.bəʊn/', table: 2, soundTag: '/e/', ruleHint: '[e]+[rr] → /e/; [one] → /əʊn/' },
  { word: 'hippodrome', ipa: '/ˈhɪ.pə.drəʊm/', table: 2, soundTag: '/ɪ/', ruleHint: 'Nhấn cách [ome] 1 âm → [hip] /ɪ/; [ome] → /əʊm/' },
  { word: 'lachrymose', ipa: '/ˈlæk.rɪ.məʊs/', table: 2, soundTag: '/æ/', ruleHint: 'Mẫu [chr] → /kr/; [a] → /æ/; [ose] → /əʊs/' },
  { word: 'megaphone', ipa: '/ˈme.ɡə.fəʊn/', table: 2, soundTag: '/e/', ruleHint: 'Nhấn cách [one] 1 âm → [me] /e/; [ph] → /f/' },
  { word: 'microphone', ipa: '/ˈmaɪ.krə.fəʊn/', table: 2, soundTag: '/aɪ/', ruleHint: '[i]+[cr] → /aɪ/; [ph] → /f/; [one] → /əʊn/' },
  { word: 'xylophone', ipa: '/ˈzaɪ.lə.fəʊn/', table: 2, soundTag: '/aɪ/', ruleHint: '[x] đầu từ → /z/; [y] → /aɪ/; [one] → /əʊn/' },
  { word: 'polychrome', ipa: '/ˈpɒ.lɪ.krəʊm/', table: 2, soundTag: '/ɒ/', ruleHint: 'Mẫu [chr] → /kr/; [ome] → /əʊm/' },
  { word: 'rigmarole', ipa: '/ˈrɪɡ.mə.rəʊl/', table: 2, soundTag: '/ɪ/', ruleHint: 'Nhấn cách [ole] 1 âm → [rig] /ɪ/; [ole] → /əʊl/' },
  { word: 'monotone', ipa: '/ˈmɒ.nə.təʊn/', table: 2, soundTag: '/ɒ/', ruleHint: 'Nhấn cách [one] 1 âm → [mo] /ɒ/; [one] → /əʊn/' },
  { word: 'periscope', ipa: '/ˈpe.rɪs.kəʊp/', table: 2, soundTag: '/e/', ruleHint: 'Nhấn cách [ope] 1 âm → [pe] /e/; [ope] → /əʊp/' },
  { word: 'spectroscope', ipa: '/ˈspek.trəs.kəʊp/', table: 2, soundTag: '/e/', ruleHint: 'Nhấn cách [ope] 1 âm → [spec] /e/' },
  { word: 'testosterone', ipa: '/teˈstɒs.tə.rəʊn/', table: 2, soundTag: '/ɒ/', ruleHint: '4 âm tiết: nhấn cách [one] 1 âm là [tos] /ɒ/' },
  { word: 'gyroscope', ipa: '/ˈdʒaɪə.rəs.kəʊp/', table: 2, soundTag: '/aɪə/', ruleHint: '[g]+y → /dʒ/; [yr]+NA → /aɪə/' },
  { word: 'microscope', ipa: '/ˈmaɪ.krəs.kəʊp/', table: 2, soundTag: '/aɪ/', ruleHint: '[i]+[cr] → /aɪ/; [ope] → /əʊp/' },
  { word: 'monochrome', ipa: '/ˈmɒ.nə.krəʊm/', table: 2, soundTag: '/ɒ/', ruleHint: 'Mẫu [chr] → /kr/; [ome] → /əʊm/' },
  { word: 'gramophone', ipa: '/ˈɡræ.mə.fəʊn/', table: 2, soundTag: '/æ/', ruleHint: 'Nhấn cách [one] 1 âm → [gra] /æ/; [ph] → /f/' },
];

// ============================================================================
// CHẶNG 6: TRANG 510–513 — BÀI 153: total – final (60 từ)
// ============================================================================

export const B153_AL_IL_RULES: {
  id: '1pa' | '2pa';
  title: string;
  formula: string;
  mapping: { letter: string; sound: string }[];
  sampleWord: string;
  sampleIpa: string;
  sampleNote: string;
}[] = [
  {
    id: '1pa',
    title: 'Trường hợp 1: Trước [al, il] có 1 phụ âm',
    formula: 'Từ 2 âm tiết [NA] + 1 PA + [al, il] → đọc âm dài / nguyên âm đôi',
    mapping: [
      { letter: '[a]', sound: '/eɪ/' },
      { letter: '[e]', sound: '/iː/' },
      { letter: '[i]', sound: '/aɪ/' },
      { letter: '[o]', sound: '/əʊ/' },
      { letter: '[u]', sound: 'theo quy luật [u]' },
    ],
    sampleWord: 'total · final',
    sampleIpa: '/ˈtəʊ.təl/ · /ˈfaɪ.nəl/',
    sampleNote: 'Trước [al] chỉ có 1 phụ âm ([t] trong total, [n] trong final) → [o] đọc /əʊ/, [i] đọc /aɪ/!',
  },
  {
    id: '2pa',
    title: 'Trường hợp 2: Trước [al, il] có ≥ 2 phụ âm',
    formula: 'Từ 2 âm tiết [NA] + ≥ 2 PA + [al, il] → đọc âm ngắn',
    mapping: [
      { letter: '[a]', sound: '/æ/' },
      { letter: '[e]', sound: '/e/' },
      { letter: '[i]', sound: '/ɪ/' },
      { letter: '[o]', sound: '/ɒ/' },
      { letter: '[u]', sound: 'theo quy luật [u]' },
    ],
    sampleWord: 'central · dental',
    sampleIpa: '/ˈsen.trəl/ · /ˈden.təl/',
    sampleNote: 'Trước [al] có ≥ 2 phụ âm ([ntr], [nt]) → nguyên âm [e] đọc ngắn /e/!',
  },
];

export const B153_MINDMAP: MindmapNode495[] = [
  { step: '1', label: 'Trọng âm', detail: 'Từ 2 âm tiết có [al] ở cuối → nhấn âm đầu tiên [to]', tone: 'blue' },
  { step: '2', label: 'Âm [o]', detail: '[o] + 1 phụ âm [t] (trừ R) + [a] → đọc /əʊ/ → /ˈtəʊ/', tone: 'amber' },
  { step: '3', label: 'Âm [t]', detail: '[t] không đứng trước [ia, ie, io, u] → giữ nguyên /t/', tone: 'emerald' },
  { step: '4', label: 'Âm [al]', detail: '[a] không nhấn trọng âm đọc /ə/ → /ˈtəʊ.təl/', tone: 'slate' },
];

export const B153_EXCEPTIONS: ExceptionWord495[] = [
  { word: 'canal', ipa: '/kəˈnæl/', note: 'Nhấn âm 2 [nal] /ˈnæl/ thay vì âm 1.' },
  { word: 'medal', ipa: '/ˈme.dəl/', note: 'Chỉ có 1 PA [d] nhưng [e] vẫn đọc ngắn /e/ (không đọc /iː/).' },
  { word: 'pedal', ipa: '/ˈpe.dəl/', note: 'Chỉ có 1 PA [d] nhưng [e] vẫn đọc ngắn /e/.' },
  { word: 'Nepal', ipa: '/nɪˈpɔːl/', note: 'Tên quốc gia: nhấn âm 2 [pal] /ˈpɔːl/.' },
];

export const B153_PRACTICE_WORDS: PracticeWord495[] = [
  // Bảng ① — Trang 512 (20 từ)
  { word: 'anal', ipa: '/ˈeɪ.nəl/', table: 1, soundTag: '/eɪ/', ruleHint: '1 PA [n] trước [al] → [a] đọc /eɪ/' },
  { word: 'astral', ipa: '/ˈæs.trəl/', table: 1, soundTag: '/æ/', ruleHint: '3 PA [str] trước [al] → [a] đọc /æ/' },
  { word: 'borstal', ipa: '/ˈbɔː.stəl/', table: 1, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'crystal', ipa: '/ˈkrɪs.təl/', table: 1, soundTag: '/ɪ/', ruleHint: '2 PA [st] → [y] đọc /ɪ/' },
  { word: 'bridal', ipa: '/ˈbraɪ.dəl/', table: 1, soundTag: '/aɪ/', ruleHint: '1 PA [d] trước [al] → [i] đọc /aɪ/' },
  { word: 'central', ipa: '/ˈsen.trəl/', table: 1, soundTag: '/e/', ruleHint: '3 PA [ntr] → [e] đọc /e/; [c]+e → /s/' },
  { word: 'brutal', ipa: '/ˈbruː.təl/', table: 1, soundTag: '/uː/', ruleHint: '1 PA [t] + sau [r] → [u] đọc /uː/' },
  { word: 'dental', ipa: '/ˈden.təl/', table: 1, soundTag: '/e/', ruleHint: '2 PA [nt] → [e] đọc /e/' },
  { word: 'dermal', ipa: '/ˈdɜː.məl/', table: 1, soundTag: '/ɜː/', ruleHint: '[er] + PA (m) → /ɜː/' },
  { word: 'distal', ipa: '/ˈdɪs.təl/', table: 1, soundTag: '/ɪ/', ruleHint: '2 PA [st] → [i] đọc /ɪ/' },
  { word: 'dismal', ipa: '/ˈdɪz.məl/', table: 1, soundTag: '/ɪ/', ruleHint: '2 PA [sm] → [i] đọc /ɪ/' },
  { word: 'equal', ipa: '/ˈiː.kwəl/', table: 1, soundTag: '/iː/', ruleHint: '[qu] tính 1 cụm → [e] đọc /iː/' },
  { word: 'fatal', ipa: '/ˈfeɪ.təl/', table: 1, soundTag: '/eɪ/', ruleHint: '1 PA [t] trước [al] → [a] đọc /eɪ/' },
  { word: 'feral', ipa: '/ˈfɪə.rəl/', table: 1, soundTag: '/ɪə/', ruleHint: '[er] + NA [a] → /ɪə/' },
  { word: 'festal', ipa: '/ˈfes.təl/', table: 1, soundTag: '/e/', ruleHint: '2 PA [st] → [e] đọc /e/' },
  { word: 'fetal', ipa: '/ˈfiː.təl/', table: 1, soundTag: '/iː/', ruleHint: '1 PA [t] trước [al] → [e] đọc /iː/' },
  { word: 'feudal', ipa: '/ˈfjuː.dəl/', table: 1, soundTag: '/juː/', ruleHint: '[eu] → /juː/' },
  { word: 'fiscal', ipa: '/ˈfɪs.kəl/', table: 1, soundTag: '/ɪ/', ruleHint: '2 PA [sc] → [i] đọc /ɪ/' },
  { word: 'formal', ipa: '/ˈfɔː.məl/', table: 1, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'frugal', ipa: '/ˈfruː.ɡəl/', table: 1, soundTag: '/uː/', ruleHint: '[u] sau [r] + 1 PA [g] → /uː/' },

  // Bảng ② — Trang 512 (20 từ)
  { word: 'global', ipa: '/ˈɡləʊ.bəl/', table: 2, soundTag: '/əʊ/', ruleHint: '1 PA [b] trước [al] → [o] đọc /əʊ/' },
  { word: 'herbal', ipa: '/ˈhɜː.bəl/', table: 2, soundTag: '/ɜː/', ruleHint: '[er] + PA (b) → /ɜː/' },
  { word: 'local', ipa: '/ˈləʊ.kəl/', table: 2, soundTag: '/əʊ/', ruleHint: '1 PA [c] trước [al] → [o] đọc /əʊ/' },
  { word: 'marshal', ipa: '/ˈmɑː.ʃəl/', table: 2, soundTag: '/ɑː/', ruleHint: '[ar] + PA → /ɑː/; [sh] → /ʃ/' },
  { word: 'mental', ipa: '/ˈmen.təl/', table: 2, soundTag: '/e/', ruleHint: '2 PA [nt] → [e] đọc /e/' },
  { word: 'legal', ipa: '/ˈliː.ɡəl/', table: 2, soundTag: '/iː/', ruleHint: '1 PA [g] trước [al] → [e] đọc /iː/' },
  { word: 'modal', ipa: '/ˈməʊ.dl̩/', table: 2, soundTag: '/əʊ/', ruleHint: '1 PA [d] trước [al] → [o] đọc /əʊ/' },
  { word: 'lethal', ipa: '/ˈliː.θəl/', table: 2, soundTag: '/iː/', ruleHint: '1 âm [th] trước [al] → [e] đọc /iː/' },
  { word: 'mortal', ipa: '/ˈmɔː.təl/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'mural', ipa: '/ˈmjʊə.rəl/', table: 2, soundTag: '/jʊə/', ruleHint: '[ur] + NA [a] → /jʊə/' },
  { word: 'natal', ipa: '/ˈneɪ.təl/', table: 2, soundTag: '/eɪ/', ruleHint: '1 PA [t] trước [al] → [a] đọc /eɪ/' },
  { word: 'neutral', ipa: '/ˈnjuː.trəl/', table: 2, soundTag: '/juː/', ruleHint: '[eu] → /juː/' },
  { word: 'neural', ipa: '/ˈnjʊə.rəl/', table: 2, soundTag: '/jʊə/', ruleHint: '[eur] + NA [a] → /jʊə/' },
  { word: 'nodal', ipa: '/ˈnəʊ.dl̩/', table: 2, soundTag: '/əʊ/', ruleHint: '1 PA [d] trước [al] → [o] đọc /əʊ/' },
  { word: 'normal', ipa: '/ˈnɔː.məl/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] không sau [w] → /ɔː/' },
  { word: 'papal', ipa: '/ˈpeɪ.pəl/', table: 2, soundTag: '/eɪ/', ruleHint: '1 PA [p] trước [al] → [a] đọc /eɪ/' },
  { word: 'octal', ipa: '/ˈɒk.təl/', table: 2, soundTag: '/ɒ/', ruleHint: '2 PA [ct] → [o] đọc /ɒ/' },
  { word: 'offal', ipa: '/ˈɒ.fəl/', table: 2, soundTag: '/ɒ/', ruleHint: '2 PA [ff] → [o] đọc /ɒ/' },
  { word: 'opal', ipa: '/ˈəʊ.pəl/', table: 2, soundTag: '/əʊ/', ruleHint: '1 PA [p] trước [al] → [o] đọc /əʊ/' },
  { word: 'oral', ipa: '/ˈɔː.rəl/', table: 2, soundTag: '/ɔː/', ruleHint: '[or] → /ɔː/' },

  // Bảng ③ — Trang 513 (20 từ)
  { word: 'zonal', ipa: '/ˈzəʊ.nəl/', table: 3, soundTag: '/əʊ/', ruleHint: '1 PA [n] trước [al] → [o] đọc /əʊ/' },
  { word: 'vocal', ipa: '/ˈvəʊ.kəl/', table: 3, soundTag: '/əʊ/', ruleHint: '1 PA [c] trước [al] → [o] đọc /əʊ/' },
  { word: 'verbal', ipa: '/ˈvɜː.bəl/', table: 3, soundTag: '/ɜː/', ruleHint: '[er] + PA (b) → /ɜː/' },
  { word: 'viral', ipa: '/ˈvaɪə.rəl/', table: 3, soundTag: '/aɪə/', ruleHint: '[ir] + NA [a] → /aɪə/' },
  { word: 'tribal', ipa: '/ˈtraɪ.bəl/', table: 3, soundTag: '/aɪ/', ruleHint: '1 PA [b] trước [al] → [i] đọc /aɪ/' },
  { word: 'tidal', ipa: '/ˈtaɪ.dəl/', table: 3, soundTag: '/aɪ/', ruleHint: '1 PA [d] trước [al] → [i] đọc /aɪ/' },
  { word: 'spiral', ipa: '/ˈspaɪə.rəl/', table: 3, soundTag: '/aɪə/', ruleHint: '[ir] + NA [a] → /aɪə/' },
  { word: 'signal', ipa: '/ˈsɪɡ.nəl/', table: 3, soundTag: '/ɪ/', ruleHint: '2 PA [gn] → [i] đọc /ɪ/' },
  { word: 'spectral', ipa: '/ˈspek.trəl/', table: 3, soundTag: '/e/', ruleHint: '3 PA [ctr] → [e] đọc /e/' },
  { word: 'sandal', ipa: '/ˈsæn.dəl/', table: 3, soundTag: '/æ/', ruleHint: '2 PA [nd] → [a] đọc /æ/' },
  { word: 'scandal', ipa: '/ˈskæn.dəl/', table: 3, soundTag: '/æ/', ruleHint: '2 PA [nd] → [a] đọc /æ/' },
  { word: 'scribal', ipa: '/ˈskraɪ.bəl/', table: 3, soundTag: '/aɪ/', ruleHint: '1 PA [b] trước [al] → [i] đọc /aɪ/' },
  { word: 'rural', ipa: '/ˈrʊə.rəl/', table: 3, soundTag: '/ʊə/', ruleHint: '[ur] sau [r] + NA [a] → /ʊə/' },
  { word: 'rental', ipa: '/ˈren.təl/', table: 3, soundTag: '/e/', ruleHint: '2 PA [nt] → [e] đọc /e/' },
  { word: 'pupal', ipa: '/ˈpjuː.pəl/', table: 3, soundTag: '/juː/', ruleHint: '1 PA [p] trước [al] → [u] đọc /juː/' },
  { word: 'rectal', ipa: '/ˈrek.təl/', table: 3, soundTag: '/e/', ruleHint: '2 PA [ct] → [e] đọc /e/' },
  { word: 'regal', ipa: '/ˈriː.ɡəl/', table: 3, soundTag: '/iː/', ruleHint: '1 PA [g] trước [al] → [e] đọc /iː/' },
  { word: 'renal', ipa: '/ˈriː.nəl/', table: 3, soundTag: '/iː/', ruleHint: '1 PA [n] trước [al] → [e] đọc /iː/' },
  { word: 'sacral', ipa: '/ˈseɪ.krəl/', table: 3, soundTag: '/eɪ/', ruleHint: 'Cụm [cr] như 1 nhóm PA → [a] đọc /eɪ/' },
  { word: 'penal', ipa: '/ˈpiː.nəl/', table: 3, soundTag: '/iː/', ruleHint: '1 PA [n] trước [al] → [e] đọc /iː/' },
];

// ============================================================================
// CHẶNG 7: TRANG 514–516 — BÀI 154: electron – comparison (48 từ)
// ============================================================================

export const B154_MINDMAP: MindmapNode495[] = [
  { step: '1', label: 'Trọng âm', detail: 'Từ 3 âm tiết đuôi [on] có 2 PA [ctr] trước [on] → nhấn [lec]', tone: 'blue' },
  { step: '2', label: 'Âm [e]', detail: '[e] không thuộc nhóm /iː/ → đọc ngắn /e/ → [lec] = /ˈlek/', tone: 'amber' },
  { step: '3', label: 'Âm [c]', detail: '[c] trước phụ âm [t] → đọc /k/', tone: 'emerald' },
  { step: '4', label: 'Âm [l, tr]', detail: 'Phụ âm [l, tr] giữ nguyên → /ɪˈlek.trən/', tone: 'slate' },
];

export const B154_EXCEPTIONS: ExceptionWord495[] = [
  { word: 'badminton', ipa: '/ˈbæd.mɪn.tən/', note: 'Trước [on] có 2 PA [nt] nhưng vẫn nhấn âm 1 [bad].' },
  { word: 'horizon', ipa: '/həˈraɪ.zn̩/', note: 'Trước [on] có 1 PA [z] nhưng nhấn ngay trước [on] là [ri] /ˈraɪ/.' },
];

export const B154_PRACTICE_WORDS: PracticeWord495[] = [
  // Bảng ① — Trang 516 (20 từ [on] 2 âm tiết)
  { word: 'apron', ipa: '/ˈeɪ.prən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '2 âm tiết đuôi [on] nhấn âm 1; [a]+[pr] → /eɪ/' },
  { word: 'surgeon', ipa: '/ˈsɜː.dʒən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[ur]+PA → /ɜː/; [g]+e → /dʒ/' },
  { word: 'burgeon', ipa: '/ˈbɜː.dʒən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[ur]+PA → /ɜː/; [g]+e → /dʒ/' },
  { word: 'carbon', ipa: '/ˈkɑː.bən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[ar]+PA (b) → /ɑː/' },
  { word: 'carton', ipa: '/ˈkɑː.tən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[ar]+PA (t) → /ɑː/' },
  { word: 'common', ipa: '/ˈkɒ.mən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[o]+2 PA (mm) → /ɒ/' },
  { word: 'cotton', ipa: '/ˈkɒ.tən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[o]+2 PA (tt) → /ɒ/' },
  { word: 'crayon', ipa: '/ˈkreɪ.ən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[ay] nhấn → /eɪ/' },
  { word: 'dragon', ipa: '/ˈdræ.ɡən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[a] → /æ/' },
  { word: 'gallon', ipa: '/ˈɡæ.lən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[a]+2 PA (ll) → /æ/' },
  { word: 'lesson', ipa: '/ˈle.sən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[e]+2 PA (ss) → /e/' },
  { word: 'neuron', ipa: '/ˈnjʊə.rɒn/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[eur]+NA → /jʊə/' },
  { word: 'neutron', ipa: '/ˈnjuː.trɒn/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[eu] → /juː/' },
  { word: 'pardon', ipa: '/ˈpɑː.dn̩/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[ar]+PA (d) → /ɑː/' },
  { word: 'piston', ipa: '/ˈpɪs.tən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[i]+2 PA (st) → /ɪ/' },
  { word: 'person', ipa: '/ˈpɜː.sən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[er]+PA (s) → /ɜː/' },
  { word: 'prison', ipa: '/ˈprɪ.zən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[i] → /ɪ/; [s] giữa 2 NA → /z/' },
  { word: 'pigeon', ipa: '/ˈpɪ.dʒən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[i] → /ɪ/; [g]+e → /dʒ/' },
  { word: 'sturgeon', ipa: '/ˈstɜː.dʒən/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[ur]+PA → /ɜː/; [g]+e → /dʒ/' },
  { word: 'salon', ipa: '/ˈsæ.lɒn/', table: 1, soundTag: '2 âm tiết → âm 1', ruleHint: '[a] → /æ/; nhấn âm 1' },

  // Bảng ② — Trang 516 (20 từ [on] ≥ 3 âm tiết)
  { word: 'abandon', ipa: '/əˈbæn.dən/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [nd] trước [on] → nhấn [ban] /æ/' },
  { word: 'Lebanon', ipa: '/ˈle.bə.nən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [on] → nhấn [Le] /e/' },
  { word: 'Amazon', ipa: '/ˈæ.mə.zən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [z] trước [on] → nhấn [A] /æ/' },
  { word: 'decagon', ipa: '/ˈde.kə.ɡən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [g] trước [on] → nhấn [de] /e/' },
  { word: 'automaton', ipa: '/ɔːˈtɒ.mə.tən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [t] trước [on] → nhấn cách 1 âm [to]' },
  { word: 'Babylon', ipa: '/ˈbæ.bɪ.lən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [l] trước [on] → nhấn [Ba] /æ/' },
  { word: 'cinnamon', ipa: '/ˈsɪ.nə.mən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [m] trước [on] → nhấn [ci] /sɪ/' },
  { word: 'decathlon', ipa: '/dɪˈkæθ.lɒn/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [thl] trước [on] → nhấn [cath] /æ/' },
  { word: 'Edison', ipa: '/ˈe.dɪ.sən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [s] trước [on] → nhấn [E] /e/' },
  { word: 'hexagon', ipa: '/ˈhek.sə.ɡən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [g] trước [on] → nhấn [hex] /e/' },
  { word: 'marathon', ipa: '/ˈmæ.rə.θən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 âm [th] trước [on] → nhấn [ma] /æ/' },
  { word: 'octagon', ipa: '/ˈɒk.tə.ɡən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [g] trước [on] → nhấn [oc] /ɒ/' },
  { word: 'paragon', ipa: '/ˈpæ.rə.ɡən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [g] trước [on] → nhấn [pa] /æ/' },
  { word: 'pentagon', ipa: '/ˈpen.tə.ɡən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [g] trước [on] → nhấn [pen] /e/' },
  { word: 'pentathlon', ipa: '/penˈtæθ.lən/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [thl] trước [on] → nhấn [tath] /æ/' },
  { word: 'phlogiston', ipa: '/fləˈdʒɪs.tən/', table: 2, soundTag: '2 PA → ngay trước', ruleHint: '2 PA [st] trước [on] → nhấn [gis] /ɪ/' },
  { word: 'phenomenon', ipa: '/fɪˈnɒ.mɪ.nən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [n] trước [on] → nhấn cách 1 âm [no]' },
  { word: 'skeleton', ipa: '/ˈske.lɪ.tən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [t] trước [on] → nhấn [ske] /e/' },
  { word: 'silicon', ipa: '/ˈsɪ.lɪ.kən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: '1 PA [c] trước [on] → nhấn [si] /ɪ/' },
  { word: 'Napoleon', ipa: '/nəˈpəʊ.lɪ.ən/', table: 2, soundTag: '1 PA → cách 1 âm', ruleHint: 'Trước [on] là [e] → nhấn cách 1 âm [po] /əʊ/' },

  // Bảng ③ — Trang 515 (8 từ [om] 2 âm tiết)
  { word: 'random', ipa: '/ˈræn.dəm/', table: 3, soundTag: '2 âm tiết → âm 1', ruleHint: '2 âm tiết đuôi [om] → nhấn âm 1 [ran]' },
  { word: 'custom', ipa: '/ˈkʌs.təm/', table: 3, soundTag: '2 âm tiết → âm 1', ruleHint: '2 âm tiết đuôi [om] → nhấn âm 1 [cus]' },
  { word: 'seldom', ipa: '/ˈsel.dəm/', table: 3, soundTag: '2 âm tiết → âm 1', ruleHint: '2 âm tiết đuôi [om] → nhấn âm 1 [sel]' },
  { word: 'condom', ipa: '/ˈkɒn.dəm/', table: 3, soundTag: '2 âm tiết → âm 1', ruleHint: 'Đuôi [om] thắng [con] → nhấn âm 1 [con]' },
  { word: 'bottom', ipa: '/ˈbɒ.təm/', table: 3, soundTag: '2 âm tiết → âm 1', ruleHint: '2 âm tiết đuôi [om] → nhấn âm 1 [bot]' },
  { word: 'blossom', ipa: '/ˈblɒ.səm/', table: 3, soundTag: '2 âm tiết → âm 1', ruleHint: '2 âm tiết đuôi [om] → nhấn âm 1 [blos]' },
  { word: 'sitcom', ipa: '/ˈsɪt.kɒm/', table: 3, soundTag: '2 âm tiết → âm 1', ruleHint: 'Từ ghép 2 âm tiết đuôi [om] → nhấn âm 1' },
  { word: 'phantom', ipa: '/ˈfæn.təm/', table: 3, soundTag: '2 âm tiết → âm 1', ruleHint: '[ph] → /f/; nhấn âm 1 [phan]' },
];

// ============================================================================
// CHẶNG 8: TRANG 517–520 — BÀI 155 (satellite – hydrophyte), MỞ BÀI 156 & QUIZ
// ============================================================================

export const B155_MINDMAP: MindmapNode495[] = [
  { step: '1', label: 'Trọng âm', detail: 'Từ ≥ 3 âm tiết có [yte] ở cuối → nhấn cách [yte] 1 âm là [hy]', tone: 'blue' },
  { step: '2', label: 'Âm [y]', detail: 'Cụm [y]+[dr] (nhóm [br, cr, dr, pr]) → [y] đọc /aɪ/ → /ˈhaɪ/', tone: 'amber' },
  { step: '3', label: 'Âm [ph]', detail: 'Cụm [ph] luôn đọc thành /f/', tone: 'emerald' },
  { step: '4', label: 'Âm [yte]', detail: '[ite, yte] không nhấn đọc /aɪt/ (thêm huyền) → /ˈhaɪ.drə.faɪt/', tone: 'slate' },
];

export const B155_EXCEPTIONS: ExceptionWord495[] = [
  { word: 'infinite', ipa: '/ˈɪn.fɪ.nɪt/', note: 'Đuôi [ite] đọc ngắn /ɪt/ thay vì /aɪt/.' },
  { word: 'definite', ipa: '/ˈde.fɪ.nɪt/', note: 'Đuôi [ite] đọc ngắn /ɪt/ thay vì /aɪt/.' },
  { word: 'opposite', ipa: '/ˈɒ.pə.zɪt/', note: 'Đuôi [ite] đọc ngắn /ɪt/, [s] giữa 2 NA → /z/.' },
  { word: 'favourite', ipa: '/ˈfeɪ.və.rɪt/', note: 'Đuôi [ite] đọc ngắn /ɪt/ (từ cực quen thuộc!).' },
];

export const B155_PRACTICE_WORDS: PracticeWord495[] = [
  // Trang 519 (24 từ)
  { word: 'acolyte', ipa: '/ˈæ.kəʊ.laɪt/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [yte] 1 âm → [a] /æ/; [yte] → /aɪt/' },
  { word: 'cellulite', ipa: '/ˈse.ljʊ.laɪt/', table: 1, soundTag: '/e/', ruleHint: '[c]+e → /s/; nhấn cách [ite] 1 âm → [ce] /se/' },
  { word: 'aconite', ipa: '/ˈæ.kə.naɪt/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ite] 1 âm → [a] /æ/; [ite] → /aɪt/' },
  { word: 'anchorite', ipa: '/ˈæŋ.kə.raɪt/', table: 1, soundTag: '/æ/', ruleHint: '[ch] → /k/; [n] trước /k/ → /ŋ/' },
  { word: 'anthracite', ipa: '/ˈæn.θrə.saɪt/', table: 1, soundTag: '/æ/', ruleHint: '[c]+i → /s/; nhấn cách [ite] 1 âm → [an] /æ/' },
  { word: 'dolomite', ipa: '/ˈdɒ.lə.maɪt/', table: 1, soundTag: '/ɒ/', ruleHint: 'Nhấn cách [ite] 1 âm → [do] /ɒ/' },
  { word: 'dynamite', ipa: '/ˈdaɪ.nə.maɪt/', table: 1, soundTag: '/aɪ/', ruleHint: 'Tiền tố [dy] → /daɪ/; [ite] → /aɪt/' },
  { word: 'expedite', ipa: '/ˈeks.pɪ.daɪt/', table: 1, soundTag: '/e/', ruleHint: 'Nhấn cách [ite] 1 âm → [ex] /eks/' },
  { word: 'appetite', ipa: '/ˈæ.pɪ.taɪt/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ite] 1 âm → [ap] /æ/' },
  { word: 'electrolyte', ipa: '/ɪˈlek.trəʊ.laɪt/', table: 1, soundTag: '/e/', ruleHint: '4 âm tiết: nhấn cách [yte] 1 âm là [lec] /e/' },
  { word: 'extradite', ipa: '/ˈeks.trə.daɪt/', table: 1, soundTag: '/e/', ruleHint: 'Nhấn cách [ite] 1 âm → [ex] /eks/' },
  { word: 'gelignite', ipa: '/ˈdʒe.lɪɡ.naɪt/', table: 1, soundTag: '/e/', ruleHint: '[g]+e → /dʒ/; nhấn cách [ite] 1 âm → [ge]' },
  { word: 'stalagmite', ipa: '/ˈstæ.ləɡ.maɪt/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ite] 1 âm → [sta] /æ/' },
  { word: 'composite', ipa: '/ˈkɒm.pə.zaɪt/', table: 1, soundTag: '/ɒ/', ruleHint: 'Nhấn cách [ite] 1 âm → [com] /ɒ/; [s] → /z/' },
  { word: 'kilobyte', ipa: '/ˈkɪ.lə.baɪt/', table: 1, soundTag: '/ɪ/', ruleHint: 'Nhấn cách [yte] 1 âm → [ki] /ɪ/' },
  { word: 'stalactite', ipa: '/ˈstæ.lək.taɪt/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ite] 1 âm → [sta] /æ/' },
  { word: 'lymphocyte', ipa: '/ˈlɪm.fəʊ.saɪt/', table: 1, soundTag: '/ɪ/', ruleHint: '[ph] → /f/; [c]+y → /s/; nhấn [lym] /ɪ/' },
  { word: 'neophyte', ipa: '/ˈniː.əʊ.faɪt/', table: 1, soundTag: '/iː/', ruleHint: '[e]+NA → /iː/; [ph] → /f/; [yte] → /aɪt/' },
  { word: 'satellite', ipa: '/ˈsæ.tə.laɪt/', table: 1, soundTag: '/æ/', ruleHint: 'Từ mẫu Bài 155: [a] → /æ/; [ite] → /aɪt/' },
  { word: 'sodomite', ipa: '/ˈsɒ.də.maɪt/', table: 1, soundTag: '/ɒ/', ruleHint: 'Nhấn cách [ite] 1 âm → [so] /ɒ/' },
  { word: 'megabyte', ipa: '/ˈme.ɡə.baɪt/', table: 1, soundTag: '/e/', ruleHint: 'Nhấn cách [yte] 1 âm → [me] /e/' },
  { word: 'malachite', ipa: '/ˈmæ.lə.kaɪt/', table: 1, soundTag: '/æ/', ruleHint: '[ch] gốc Hy Lạp → /k/; nhấn [ma] /æ/' },
  { word: 'magnetite', ipa: '/ˈmæɡ.nɪ.taɪt/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ite] 1 âm → [mag] /æ/' },
  { word: 'parasite', ipa: '/ˈpæ.rə.saɪt/', table: 1, soundTag: '/æ/', ruleHint: 'Nhấn cách [ite] 1 âm → [pa] /æ/; [ite] → /aɪt/' },
];

export const B156_OU_BRANCHES: BranchItem495[] = [
  {
    id: 'ou-au',
    phoneme: '/aʊ/',
    label: '1. Quy luật chung [ou] + PA (trừ R)',
    rule: 'Đa số từ có [ou] + phụ âm (trừ R) đọc thành nguyên âm đôi /aʊ/ (như surround, sound, mountain).',
    examples: [
      { word: 'surround', ipa: '/səˈraʊnd/', highlight: 'round' },
      { word: 'arousal', ipa: '/əˈraʊ.zəl/', highlight: 'rous' },
    ],
  },
  {
    id: 'ou-uh',
    phoneme: '/ʌ/',
    label: '2. Một số từ [ou] đọc thành /ʌ/',
    rule: 'Nhóm từ ngắn quen thuộc (country, double, couple, trouble, young, touch) đọc [ou] là /ʌ/.',
    examples: [
      { word: 'country', ipa: '/ˈkʌn.tri/', highlight: 'coun' },
      { word: 'double', ipa: '/ˈdʌ.bəl/', highlight: 'doub' },
    ],
  },
  {
    id: 'ou-uu',
    phoneme: '/uː/',
    label: '3. Trường hợp còn lại [ou] đọc /uː/',
    rule: 'Một số từ vay mượn Pháp/Hy Lạp (group, soup, route, youth) đọc [ou] là /uː/.',
    examples: [
      { word: 'group', ipa: '/ɡruːp/', highlight: 'group' },
      { word: 'route', ipa: '/ruːt/', highlight: 'route' },
    ],
  },
];

export const P495_520_RAPID_QUIZ: RapidQuizItem495[] = [
  {
    id: 'q1',
    prompt: 'Trong Bài 148–149, từ "globule" và "mobile" có nguyên âm [o] đọc khác nhau thế nào?',
    word: 'globule vs mobile',
    ipa: '/ˈɡlɒ.bjuːl/ vs /ˈməʊ.baɪl/',
    options: [
      'globule đọc /ɒ/ (trước [ule] luôn /ɒ/), mobile đọc /əʊ/ (1 PA trước [ile])',
      'Cả hai đều đọc /əʊ/ vì chỉ có 1 phụ âm [b]',
      'globule đọc /əʊ/, mobile đọc /ɒ/',
      'Cả hai đều đọc /ɒ/ vì nhấn âm đầu tiên',
    ],
    correct: 'globule đọc /ɒ/ (trước [ule] luôn /ɒ/), mobile đọc /əʊ/ (1 PA trước [ile])',
    explain: 'Ôn vững Tr. 493–495: trước [ule] thì [o] luôn /ɒ/ (globule, nodule, module); trước [ile] có 1 PA → /əʊ/ (mobile, profile, docile).',
  },
  {
    id: 'q2',
    prompt: 'Vì sao "returning" và "resulting" (Bài 149) đều nhấn âm 2 nhưng nguyên âm đọc khác nhau?',
    word: 'returning vs resulting',
    ipa: '/rɪˈtɜː.nɪŋ/ vs /rɪˈzʌl.tɪŋ/',
    options: [
      'returning có [ur]+PA → /ɜː/, còn resulting có [u]+2 PA → /ʌ/',
      'returning có [u] sau [t] nên đọc /ɜː/',
      'resulting là từ ngoại lệ của tiền tố [re]',
      'Cả hai đều đọc /ɜː/ nhưng khác phụ âm đầu',
    ],
    correct: 'returning có [ur]+PA → /ɜː/, còn resulting có [u]+2 PA → /ʌ/',
    explain: 'Mẫu 3 âm tiết [re]+NA+[ing] nhấn âm 2. Sau [u] có [r]+PA → [ur] đọc /ɜː/; không có [r] mà có 2 PA [lt] → [u] đọc /ʌ/.',
  },
  {
    id: 'q3',
    prompt: 'Quy luật trọng âm của đuôi [val, sal] (Bài 150) khác gì đuôi [al] thường (Bài 151)?',
    word: 'proposal vs bilateral',
    ipa: '/prəˈpəʊ.zəl/ vs /baɪˈlæ.tə.rəl/',
    options: [
      '[val, sal] nhấn ngay trước [al]; [al] thường có 1 PA thì nhấn cách [al] 1 âm tiết',
      'Cả hai luôn nhấn âm đầu tiên của từ',
      '[val, sal] luôn nhấn cách [al] 1 âm tiết',
      '[al] thường luôn nhấn ngay trước [al] bất kể số phụ âm',
    ],
    correct: '[val, sal] nhấn ngay trước [al]; [al] thường có 1 PA thì nhấn cách [al] 1 âm tiết',
    explain: 'Bài 150–151: [val, sal] nhấn ngay trước [al] (survival, proposal). Đuôi [al] khác: 1 PA/NA → cách 1 âm (bilateral), 2 PA → ngay trước (external).',
  },
  {
    id: 'q4',
    prompt: 'Từ nào sau đây là NGOẠI LỆ của đuôi [val, sal] (nhấn âm 1 thay vì ngay trước [al])?',
    word: 'festival',
    ipa: '/ˈfes.tə.vəl/',
    options: ['survival', 'arrival', 'festival', 'revival'],
    correct: 'festival',
    explain: '3 ngoại lệ Tr. 501 của đuôi [val] là: carnival /ˈkɑː.nɪ.vəl/, festival /ˈfes.tə.vəl/ và interval /ˈɪn.tə.vəl/.',
  },
  {
    id: 'q5',
    prompt: 'Với đuôi [o] + 1 PA + [e] (Bài 152: microphone, diagnose), trọng âm rơi vào đâu và đuôi đọc thế nào?',
    word: 'diagnose',
    ipa: '/ˈdaɪ.əɡ.nəʊz/',
    options: [
      'Nhấn ngay vào [o], đuôi đọc /ɒ/',
      'Nhấn cách [o] 1 âm tiết, đuôi [o]+1 PA+[e] đọc /əʊ/ thêm dấu huyền',
      'Nhấn vào cuối từ, đuôi đọc /uː/',
      'Nhấn âm thứ 2, [o] đọc /ə/',
    ],
    correct: 'Nhấn cách [o] 1 âm tiết, đuôi [o]+1 PA+[e] đọc /əʊ/ thêm dấu huyền',
    explain: 'Tr. 507–508: [one, ose, ope, ome, ote, ole] kéo trọng âm cách [o] 1 âm tiết (microphone, telephone, diagnose) và đuôi đọc /əʊ/ nhẹ.',
  },
  {
    id: 'q6',
    prompt: 'Từ 2 âm tiết đuôi [al, il] (Bài 153): chọn cặp phát âm ĐÚNG cho "global" và "central":',
    word: 'global vs central',
    ipa: '/ˈɡləʊ.bəl/ vs /ˈsen.trəl/',
    options: [
      'global /ˈɡlɒ.bəl/ · central /ˈsiːn.trəl/',
      'global /ˈɡləʊ.bəl/ · central /ˈsen.trəl/',
      'global /ɡləʊˈbæl/ · central /senˈtræl/',
      'global /ˈɡləʊ.bəl/ · central /ˈsiːn.trəl/',
    ],
    correct: 'global /ˈɡləʊ.bəl/ · central /ˈsen.trəl/',
    explain: 'Tr. 510–512: 1 PA [b] trước [al] → [o] đọc /əʊ/ (global); ≥ 2 PA [ntr] trước [al] → [e] đọc ngắn /e/ (central).',
  },
  {
    id: 'q7',
    prompt: 'Vì sao "electron" nhấn âm 2 [lec], còn "hexagon" nhấn âm 1 [hex] (Bài 154)?',
    word: 'electron vs hexagon',
    ipa: '/ɪˈlek.trən/ vs /ˈhek.sə.ɡən/',
    options: [
      'electron có ≥ 2 PA [ctr] trước [on] (nhấn ngay trước), hexagon có 1 PA [g] (nhấn cách 1 âm)',
      'electron bắt đầu bằng nguyên âm nên không nhấn âm 1',
      'hexagon là từ ngoại lệ giống badminton',
      'electron là từ 2 âm tiết',
    ],
    correct: 'electron có ≥ 2 PA [ctr] trước [on] (nhấn ngay trước), hexagon có 1 PA [g] (nhấn cách 1 âm)',
    explain: 'Bài 154 (Tr. 514): từ ≥ 3 âm tiết đuôi [on] đếm phụ âm trước [on] — 1 PA cách 1 âm (comparison, hexagon), ≥ 2 PA ngay trước (electron, abandon).',
  },
  {
    id: 'q8',
    prompt: 'Trong nhóm đuôi [ite, yte] (Bài 155), từ nào là NGOẠI LỆ đọc đuôi là /ɪt/ thay vì /aɪt/?',
    word: 'definite',
    ipa: '/ˈde.fɪ.nɪt/',
    options: ['satellite', 'dynamite', 'definite', 'parasite'],
    correct: 'definite',
    explain: '4 ngoại lệ Tr. 518 đọc đuôi [ite] là /ɪt/ gồm: infinite, definite, opposite và favourite.',
  },
];
