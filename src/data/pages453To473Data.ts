export interface PracticeWord453 {
  word: string;
  ipa: string;
  sound: string;
  table: 1 | 2 | 3;
  rule: string;
  highlightNote?: string;
}

export interface MindmapNode453 {
  id: string;
  step: string;
  title: string;
  rule: string;
  detail: string;
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface BranchItem453 {
  id: string;
  label: string;
  sound: string;
  condition: string;
  examples: { word: string; ipa: string; note: string }[];
  tone: 'blue' | 'emerald' | 'amber' | 'rose';
}

export interface ExceptionWord453 {
  word: string;
  ipa: string;
  note: string;
}

export interface DualStressPair453 {
  word: string;
  verbIpa: string;
  nounIpa: string;
  meaning: string;
}

export interface FinalXVowel453 {
  ending: string;
  ipa: string;
  examples: { word: string; ipa: string }[];
}

export interface RapidQuiz453 {
  id: string;
  word: string;
  ipa: string;
  question: string;
  options: string[];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 (Trang 453–455): Bài 136 tiếp & TH — Phụ âm [x] & Tiền tố [ex]
// =========================================================================
export const B136_CONSONANT_X_BRANCHES: BranchItem453[] = [
  {
    id: 'x-gz',
    label: '1. Âm /ɡˈz/',
    sound: '/ɡˈz/',
    condition: '[x] đứng TRƯỚC trọng âm VÀ ở giữa 2 nguyên âm (kể cả khi chữ [h] bị câm)',
    tone: 'rose',
    examples: [
      { word: 'exhort', ipa: '/ɪɡˈzɔːt/', note: '[h] câm → [x] giữa e–o → /ɡˈz/' },
      { word: 'exert', ipa: '/ɪɡˈzɜːt/', note: '[x] giữa e–e, trước trọng âm → /ɡˈz/' },
      { word: 'existing', ipa: '/ɪɡˈzɪs.tɪŋ/', note: '[x] giữa e–i, trước trọng âm → /ɡˈz/' },
    ],
  },
  {
    id: 'x-ks-before',
    label: '2. Âm /kˈs/',
    sound: '/kˈs/',
    condition: '[x] đứng TRƯỚC trọng âm VÀ KHÔNG ở giữa 2 nguyên âm (sau [x] là phụ âm)',
    tone: 'amber',
    examples: [
      { word: 'explore', ipa: '/ɪkˈsplɔː/', note: 'Sau [x] là phụ âm [p] → /kˈs/' },
      { word: 'expose', ipa: '/ɪkˈspəʊz/', note: 'Sau [x] là phụ âm [p] → /kˈs/' },
      { word: 'extort', ipa: '/ɪkˈstɔːt/', note: 'Sau [x] là phụ âm [t] → /kˈs/' },
    ],
  },
  {
    id: 'x-ks-after',
    label: '3. Âm /ks/',
    sound: '/ks/',
    condition: '[x] đứng SAU trọng âm (chính hoặc phụ) hoặc đứng cuối từ',
    tone: 'emerald',
    examples: [
      { word: 'exploration', ipa: '/ˌeks.pləˈreɪ.ʃən/', note: 'Trọng âm phụ ở [e] → [x] sau trọng âm → /ks/' },
      { word: 'suffix', ipa: '/ˈsʌ.fɪks/', note: '[x] cuối từ → /ks/' },
      { word: 'paradox', ipa: '/ˈpæ.rə.dɒks/', note: '[x] cuối từ → /ks/' },
    ],
  },
];

export const B136_MINDMAP: MindmapNode453[] = [
  {
    id: 'b136-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [ex]',
    detail: 'Từ 2 âm tiết mở đầu bằng [ex] nhấn âm tiết thứ hai → âm [or].',
    tone: 'rose',
  },
  {
    id: 'b136-2',
    step: '2',
    title: 'Âm [or]',
    rule: '[or] không đứng sau [w] → /ɔː/',
    detail: '[or] đứng sau [l] (khác [w]) nên đọc dài thành /ˈɔː/.',
    tone: 'amber',
  },
  {
    id: 'b136-3',
    step: '3',
    title: 'Âm [x]',
    rule: '[x] đọc là /kˈs/',
    detail: '[x] đứng trước trọng âm và không ở giữa 2 nguyên âm (sau [x] là [p]) nên đọc /kˈs/.',
    tone: 'emerald',
  },
  {
    id: 'b136-4',
    step: '4',
    title: 'Âm [e]',
    rule: '[e] không nhấn đọc là /ɪ/',
    detail: '[e] mở đầu không nhấn đọc nhẹ /ɪ/ → ghép trọn vẹn /ɪkˈsplɔː/.',
    tone: 'indigo',
  },
];

export const B136_PRACTICE_WORDS: PracticeWord453[] = [
  // Bảng từ 1 (Trang 454 — 20 từ)
  { word: 'exhort', ipa: '/ɪɡˈzɔːt/', sound: '/ɡˈz/', table: 1, rule: '[h] câm → [x] giữa e–o → /ɡˈz/; [or]→/ɔː/', highlightNote: 'Chữ [h] câm nên [x] thành /ɡˈz/' },
  { word: 'explore', ipa: '/ɪkˈsplɔː/', sound: '/kˈs/', table: 1, rule: '[x]+p → /kˈs/; [or]→/ɔː/' },
  { word: 'expose', ipa: '/ɪkˈspəʊz/', sound: '/kˈs/', table: 1, rule: '[x]+p → /kˈs/; [o]+1 PA+e → /əʊ/' },
  { word: 'extol', ipa: '/ɪkˈstəʊl/', sound: '/kˈs/', table: 1, rule: '[x]+t → /kˈs/; [ol] cuối → /əʊl/' },
  { word: 'extort', ipa: '/ɪkˈstɔːt/', sound: '/kˈs/', table: 1, rule: '[x]+t → /kˈs/; [or]→/ɔː/' },
  { word: 'exclude', ipa: '/ɪksˈkluːd/', sound: '/kˈs/', table: 1, rule: '[x]+c → /ks/; [l]+[u]→/uː/' },
  { word: 'excuse', ipa: '/ɪkˈskjuːs/', sound: '/kˈs/', table: 1, rule: '[x]+c → /kˈs/; [u]+1 PA+e → /juː/' },
  { word: 'exhume', ipa: '/ɪɡˈzjuːm/', sound: '/ɡˈz/', table: 1, rule: '[h] câm → [x] giữa e–u → /ɡˈz/; [u]→/juː/', highlightNote: 'Chữ [h] câm nên [x] thành /ɡˈz/' },
  { word: 'expunge', ipa: '/ɪkˈspʌndʒ/', sound: '/kˈs/', table: 1, rule: '[x]+p → /kˈs/; [u]+2 PA → /ʌ/' },
  { word: 'extrude', ipa: '/ɪkˈstruːd/', sound: '/kˈs/', table: 1, rule: '[x]+t → /kˈs/; [tr]+[u] → /uː/' },
  { word: 'exude', ipa: '/ɪɡˈzjuːd/', sound: '/ɡˈz/', table: 1, rule: '[x] giữa e–u → /ɡˈz/; [u]→/juː/' },
  { word: 'exult', ipa: '/ɪɡˈzʌlt/', sound: '/ɡˈz/', table: 1, rule: '[x] giữa e–u → /ɡˈz/; [u]+2 PA → /ʌ/' },
  { word: 'exert', ipa: '/ɪɡˈzɜːt/', sound: '/ɡˈz/', table: 1, rule: '[x] giữa e–e → /ɡˈz/; [er]+t → /ɜː/' },
  { word: 'exacting', ipa: '/ɪɡˈzæk.tɪŋ/', sound: '/ɡˈz/', table: 1, rule: '[x] giữa e–a → /ɡˈz/; [a]+2 PA → /æ/' },
  { word: 'exceeding', ipa: '/ɪkˈsiː.dɪŋ/', sound: '/kˈs/', table: 1, rule: '[x]+c → /kˈs/; [ee]→/iː/' },
  { word: 'excelling', ipa: '/ɪkˈse.lɪŋ/', sound: '/kˈs/', table: 1, rule: '[x]+c → /kˈs/; [e]+2 PA (ll) → /e/' },
  { word: 'excising', ipa: '/ekˈsaɪ.zɪŋ/', sound: '/kˈs/', table: 1, rule: '[x]+c → /kˈs/; [i]+1 PA+i → /aɪ/' },
  { word: 'exciting', ipa: '/ɪkˈsaɪ.tɪŋ/', sound: '/kˈs/', table: 1, rule: '[x]+c → /kˈs/; [i]+1 PA+i → /aɪ/' },
  { word: 'excluding', ipa: '/ɪksˈkluː.dɪŋ/', sound: '/kˈs/', table: 1, rule: '[x]+c → /ks/; [l]+[u]→/uː/' },
  { word: 'excepting', ipa: '/ɪkˈsep.tɪŋ/', sound: '/kˈs/', table: 1, rule: '[x]+c → /kˈs/; [e]+2 PA → /e/' },

  // Bảng từ 2 (Trang 455 — 24 từ)
  { word: 'excusing', ipa: '/ɪkˈskjuː.zɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+c → /kˈs/; [u]→/juː/; [s]→/z/' },
  { word: 'exerting', ipa: '/ɪɡˈzɜː.tɪŋ/', sound: '/ɡˈz/', table: 2, rule: '[x] giữa e–e → /ɡˈz/; [er]+t → /ɜː/' },
  { word: 'exhaling', ipa: '/ɪksˈheɪ.lɪŋ/', sound: '/kˈs/', table: 2, rule: '[h] ĐƯỢC ĐỌC (/h/) nên [x] → /ks/; [a]→/eɪ/', highlightNote: '[h] không câm nên đọc /ɪksˈheɪ.lɪŋ/' },
  { word: 'exhorting', ipa: '/ɪɡˈzɔː.tɪŋ/', sound: '/ɡˈz/', table: 2, rule: '[h] câm → /ɡˈz/; [or]→/ɔː/' },
  { word: 'existing', ipa: '/ɪɡˈzɪs.tɪŋ/', sound: '/ɡˈz/', table: 2, rule: '[x] giữa e–i → /ɡˈz/; [i]+2 PA → /ɪ/' },
  { word: 'expanding', ipa: '/ɪkˈspæn.dɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [a]+2 PA → /æ/' },
  { word: 'expecting', ipa: '/ɪkˈspek.tɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [e]+2 PA → /e/' },
  { word: 'expelling', ipa: '/ɪkˈspe.lɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [e]+2 PA → /e/' },
  { word: 'expending', ipa: '/ɪkˈspen.dɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [e]+2 PA → /e/' },
  { word: 'expiring', ipa: '/ɪkˈspaɪə.rɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [ir]+i → /aɪə/' },
  { word: 'explaining', ipa: '/ɪkˈspleɪ.nɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [ai]→/eɪ/' },
  { word: 'exploding', ipa: '/ɪkˈspləʊ.dɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [o]+1 PA+i → /əʊ/' },
  { word: 'exploring', ipa: '/ɪkˈsplɔː.rɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [or]→/ɔː/' },
  { word: 'exporting', ipa: '/ɪkˈspɔː.tɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [or]→/ɔː/' },
  { word: 'exposing', ipa: '/ɪkˈspəʊ.zɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [o]+1 PA+i → /əʊ/' },
  { word: 'expressing', ipa: '/ɪkˈspre.sɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [e]+2 PA → /e/' },
  { word: 'extending', ipa: '/ɪkˈsten.dɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+t → /kˈs/; [e]+2 PA → /e/' },
  { word: 'extorting', ipa: '/ɪkˈstɔː.tɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+t → /kˈs/; [or]→/ɔː/' },
  { word: 'extolling', ipa: '/ɪkˈstəʊ.lɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+t → /kˈs/; [oll]→/əʊl/' },
  { word: 'extracting', ipa: '/ɪkˈstræk.tɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+t → /kˈs/; [a]+2 PA → /æ/' },
  { word: 'exuding', ipa: '/ɪɡˈzjuː.dɪŋ/', sound: '/ɡˈz/', table: 2, rule: '[x] giữa e–u → /ɡˈz/; [u]→/juː/' },
  { word: 'exclaiming', ipa: '/ɪksˈkleɪ.mɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+c → /ks/; [ai]→/eɪ/' },
  { word: 'exulting', ipa: '/ɪɡˈzʌl.tɪŋ/', sound: '/ɡˈz/', table: 2, rule: '[x] giữa e–u → /ɡˈz/; [u]+2 PA → /ʌ/' },
  { word: 'expunging', ipa: '/ɪkˈspʌn.dʒɪŋ/', sound: '/kˈs/', table: 2, rule: '[x]+p → /kˈs/; [u]+2 PA → /ʌ/' },
];

// =========================================================================
// CHẶNG 2 (Trang 456–458): Bài 137 — importing – imposing
// =========================================================================
export const B137_MINDMAP: MindmapNode453[] = [
  {
    id: 'b137-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Dấu hiệu [im-ing]',
    detail: 'Từ 3 âm tiết có [im] + nguyên âm + [ing] → trọng âm rơi ngay âm tiết thứ hai [po].',
    tone: 'rose',
  },
  {
    id: 'b137-2',
    step: '2',
    title: 'Âm [o]',
    rule: '[o] + 1 phụ âm (trừ R) + [ing] → /əʊ/',
    detail: 'Sau [o] là 1 phụ âm [s] (khác R) rồi đến [ing] nên [o] đọc /əʊ/ → khác hẳn importing (/ɔː/).',
    tone: 'amber',
  },
  {
    id: 'b137-3',
    step: '3',
    title: 'Âm [s]',
    rule: '[s] ở giữa 2 nguyên âm → /z/',
    detail: 'Chữ [s] kẹp giữa [o] và [i] nên biến đổi đọc rung thành /z/.',
    tone: 'emerald',
  },
  {
    id: 'b137-4',
    step: '4',
    title: 'Âm [p, m]',
    rule: 'Phụ âm [p, m] giữ nguyên',
    detail: 'Hai phụ âm [p, m] không biến đổi → ghép trọn vẹn /ɪmˈpəʊ.zɪŋ/.',
    tone: 'indigo',
  },
];

export const B137_DUAL_STRESS_PAIRS: DualStressPair453[] = [
  { word: 'import', verbIpa: '/ɪmˈpɔːt/', nounIpa: '/ˈɪm.pɔːt/', meaning: 'nhập khẩu (v) / hàng nhập khẩu (n)' },
  { word: 'impress', verbIpa: '/ɪmˈpres/', nounIpa: '/ˈɪm.pres/', meaning: 'gây ấn tượng (v) / dấu ấn (n)' },
  { word: 'impact', verbIpa: '/ɪmˈpækt/', nounIpa: '/ˈɪm.pækt/', meaning: 'tác động (v) / sự tác động (n)' },
  { word: 'imprint', verbIpa: '/ɪmˈprɪnt/', nounIpa: '/ˈɪm.prɪnt/', meaning: 'in sâu (v) / dấu in (n)' },
];

export const B137_PRACTICE_WORDS: PracticeWord453[] = [
  // Bảng từ 1 (Trang 458 — 20 từ)
  { word: 'imbibe', ipa: '/ɪmˈbaɪb/', sound: '/aɪ/', table: 1, rule: '[i]+1 PA+e → /aɪ/' },
  { word: 'impair', ipa: '/ɪmˈpeə/', sound: '/eə/', table: 1, rule: '[air] → /eə/' },
  { word: 'immense', ipa: '/ɪˈmens/', sound: '/e/', table: 1, rule: '[e]+2 PA (ns) → /e/' },
  { word: 'immerse', ipa: '/ɪˈmɜːs/', sound: '/ɜː/', table: 1, rule: '[er]+s → /ɜː/' },
  { word: 'immune', ipa: '/ɪˈmjuːn/', sound: '/juː/', table: 1, rule: '[u]+1 PA+e → /juː/' },
  { word: 'impel', ipa: '/ɪmˈpel/', sound: '/e/', table: 1, rule: '[e]+l cuối → /e/' },
  { word: 'impale', ipa: '/ɪmˈpeɪl/', sound: '/eɪ/', table: 1, rule: '[a]+1 PA+e → /eɪ/' },
  { word: 'impart', ipa: '/ɪmˈpɑːt/', sound: '/ɑː/', table: 1, rule: '[ar]+t → /ɑː/' },
  { word: 'impend', ipa: '/ɪmˈpend/', sound: '/e/', table: 1, rule: '[e]+2 PA (nd) → /e/' },
  { word: 'implant', ipa: '/ɪmˈplænt/', sound: '/æ/', table: 1, rule: '[a]+2 PA (nt) → /æ/' },
  { word: 'implode', ipa: '/ɪmˈpləʊd/', sound: '/əʊ/', table: 1, rule: '[o]+1 PA+e → /əʊ/' },
  { word: 'implore', ipa: '/ɪmˈplɔː/', sound: '/ɔː/', table: 1, rule: '[or] (không sau w) → /ɔː/' },
  { word: 'imply', ipa: '/ɪmˈplaɪ/', sound: '/aɪ/', table: 1, rule: '[y] nhấn cuối từ → /aɪ/' },
  { word: 'impose', ipa: '/ɪmˈpəʊz/', sound: '/əʊ/', table: 1, rule: '[o]+1 PA+e → /əʊ/; [s]→/z/' },
  { word: 'impound', ipa: '/ɪmˈpaʊnd/', sound: '/aʊ/', table: 1, rule: '[ou]+nd → /aʊ/' },
  { word: 'impinge', ipa: '/ɪmˈpɪndʒ/', sound: '/ɪ/', table: 1, rule: '[i]+2 PA → /ɪ/; [ge]→/dʒ/' },
  { word: 'impute', ipa: '/ɪmˈpjuːt/', sound: '/juː/', table: 1, rule: '[u]+1 PA+e → /juː/' },
  { word: 'imputing', ipa: '/ɪmˈpjuː.tɪŋ/', sound: '/juː/', table: 1, rule: '[im]+NA+[ing] nhấn âm 2; [u]→/juː/' },
  { word: 'imbruing', ipa: '/ɪmˈbruː.ɪŋ/', sound: '/uː/', table: 1, rule: '[r]+[u] → /uː/' },
  { word: 'impeaching', ipa: '/ɪmˈpiː.tʃɪŋ/', sound: '/iː/', table: 1, rule: '[ea] → /iː/' },

  // Bảng từ 2 (Trang 458 — 20 từ)
  { word: 'imbibing', ipa: '/ɪmˈbaɪ.bɪŋ/', sound: '/aɪ/', table: 2, rule: '[i]+1 PA+[ing] → /aɪ/' },
  { word: 'immersing', ipa: '/ɪˈmɜː.sɪŋ/', sound: '/ɜː/', table: 2, rule: '[er]+s → /ɜː/' },
  { word: 'impacting', ipa: '/ɪmˈpæk.tɪŋ/', sound: '/æ/', table: 2, rule: '[a]+2 PA (ct) → /æ/' },
  { word: 'impairing', ipa: '/ɪmˈpeə.rɪŋ/', sound: '/eə/', table: 2, rule: '[air] → /eə/' },
  { word: 'impaling', ipa: '/ɪmˈpeɪ.lɪŋ/', sound: '/eɪ/', table: 2, rule: '[a]+1 PA+[ing] → /eɪ/' },
  { word: 'impeding', ipa: '/ɪmˈpiː.dɪŋ/', sound: '/iː/', table: 2, rule: '[e]+1 PA+[ing] → /iː/' },
  { word: 'impelling', ipa: '/ɪmˈpe.lɪŋ/', sound: '/e/', table: 2, rule: '[e]+2 PA (ll) → /e/' },
  { word: 'impending', ipa: '/ɪmˈpen.dɪŋ/', sound: '/e/', table: 2, rule: '[e]+2 PA (nd) → /e/' },
  { word: 'imparting', ipa: '/ɪmˈpɑː.tɪŋ/', sound: '/ɑː/', table: 2, rule: '[ar]+t → /ɑː/' },
  { word: 'impinging', ipa: '/ɪmˈpɪn.dʒɪŋ/', sound: '/ɪ/', table: 2, rule: '[i]+2 PA → /ɪ/; [gi]→/dʒ/' },
  { word: 'implanting', ipa: '/ɪmˈplæn.tɪŋ/', sound: '/æ/', table: 2, rule: '[a]+2 PA (nt) → /æ/' },
  { word: 'imploding', ipa: '/ɪmˈpləʊ.dɪŋ/', sound: '/əʊ/', table: 2, rule: '[o]+1 PA+[ing] → /əʊ/' },
  { word: 'implying', ipa: '/ɪmˈplaɪ.ɪŋ/', sound: '/aɪ/', table: 2, rule: 'Gốc imply + ing → /aɪ/' },
  { word: 'imploring', ipa: '/ɪmˈplɔː.rɪŋ/', sound: '/ɔː/', table: 2, rule: '[or] (không sau w) → /ɔː/' },
  { word: 'importing', ipa: '/ɪmˈpɔː.tɪŋ/', sound: '/ɔː/', table: 2, rule: '[or] (không sau w) → /ɔː/' },
  { word: 'imposing', ipa: '/ɪmˈpəʊ.zɪŋ/', sound: '/əʊ/', table: 2, rule: '[o]+1 PA+[ing] → /əʊ/; [s]→/z/' },
  { word: 'impressing', ipa: '/ɪmˈpre.sɪŋ/', sound: '/e/', table: 2, rule: '[e]+2 PA (ss) → /e/' },
  { word: 'improving', ipa: '/ɪmˈpruː.vɪŋ/', sound: '/uː/', table: 2, rule: 'Gốc improve → /uː/' },
  { word: 'imprinting', ipa: '/ɪmˈprɪn.tɪŋ/', sound: '/ɪ/', table: 2, rule: '[i]+2 PA (nt) → /ɪ/' },
  { word: 'impounding', ipa: '/ɪmˈpaʊn.dɪŋ/', sound: '/aʊ/', table: 2, rule: '[ou]+nd → /aʊ/' },
];

// =========================================================================
// CHẶNG 3 (Trang 459–461): Bài 138 — auto – autograph (Cụm [au] → /ɔː/)
// =========================================================================
export const B138_MINDMAP: MindmapNode453[] = [
  {
    id: 'b138-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [aph]',
    detail: 'Từ 3 âm tiết có đuôi [aph] ở cuối → trọng âm rơi vào âm đầu tiên [au].',
    tone: 'rose',
  },
  {
    id: 'b138-2',
    step: '2',
    title: 'Âm [au]',
    rule: '[au] đọc là /ɔː/',
    detail: 'Cụm [au] nhận trọng âm đọc /ɔː/ cao (thêm dấu sắc); không nhấn cũng đọc /ɔː/ (thêm dấu huyền).',
    tone: 'amber',
  },
  {
    id: 'b138-3',
    step: '3',
    title: 'Âm [ph]',
    rule: 'Phụ âm [ph] đọc là /f/',
    detail: 'Cụm phụ âm [ph] luôn luôn đọc là /f/.',
    tone: 'emerald',
  },
  {
    id: 'b138-4',
    step: '4',
    title: 'Âm [a]',
    rule: '[aph] đọc là /æf/',
    detail: 'Đặc biệt: [a] trong [aph] dù không nhấn vẫn đọc /æ/ (thêm dấu huyền) → /ˈɔː.tə.ɡræf/.',
    tone: 'indigo',
  },
];

export const B138_EXCEPTIONS: ExceptionWord453[] = [
  { word: 'because', ipa: '/bɪˈkɒz/', note: 'Ngoại lệ cực quen thuộc: [au] đọc ngắn thành /ɒ/' },
  { word: 'draught', ipa: '/dræft/', note: '[au] đọc /æ/ (Anh-Anh đọc /drɑːft/), [gh] đọc /f/' },
  { word: 'laugh', ipa: '/læf/', note: '[au] đọc /æ/ (Anh-Anh /lɑːf/), [gh] đọc /f/' },
];

export const B138_PRACTICE_WORDS: PracticeWord453[] = [
  // Bảng từ 1: [au] là âm nhấn trọng âm (hoặc trọng âm phụ) — 20 từ
  { word: 'applaud', ipa: '/əˈplɔːd/', sound: 'Nhấn [au]', table: 1, rule: 'Tiền tố [a] nhấn âm 2 → [au] = /ˈɔː/' },
  { word: 'applauding', ipa: '/əˈplɔː.dɪŋ/', sound: 'Nhấn [au]', table: 1, rule: 'Giữ gốc applaud + ing → /ˈɔː/' },
  { word: 'applause', ipa: '/əˈplɔːz/', sound: 'Nhấn [au]', table: 1, rule: 'Tiền tố [a] nhấn âm 2 → /ˈɔː/' },
  { word: 'assault', ipa: '/əˈsɔːlt/', sound: 'Nhấn [au]', table: 1, rule: 'Tiền tố [a] nhấn âm 2 → /ˈɔː/' },
  { word: 'assaulting', ipa: '/əˈsɔːl.tɪŋ/', sound: 'Nhấn [au]', table: 1, rule: 'Giữ gốc assault + ing → /ˈɔː/' },
  { word: 'auction', ipa: '/ˈɔːk.ʃən/', sound: 'Nhấn [au]', table: 1, rule: 'Đuôi [io] nhấn ngay trước → [au] = /ˈɔː/' },
  { word: 'authorise', ipa: '/ˈɔː.θə.raɪz/', sound: 'Nhấn [au]', table: 1, rule: 'Đuôi [ise] 3 âm tiết nhấn âm 1 → /ˈɔː/' },
  { word: 'automatic', ipa: '/ˌɔː.təˈmæ.tɪk/', sound: 'Phụ [au]', table: 1, rule: 'Đuôi [ic] nhấn [ma]; trọng âm phụ ở [au] → /ˌɔː/' },
  { word: 'audibility', ipa: '/ˌɔː.dɪˈbɪ.lɪ.ti/', sound: 'Phụ [au]', table: 1, rule: 'Đuôi [ity] nhấn [bi]; trọng âm phụ ở [au] → /ˌɔː/' },
  { word: 'audible', ipa: '/ˈɔː.də.bl/', sound: 'Nhấn [au]', table: 1, rule: '3 âm tiết đuôi [le] (1 PA) → nhấn âm 1 /ˈɔː/' },
  { word: 'audience', ipa: '/ˈɔː.di.əns/', sound: 'Nhấn [au]', table: 1, rule: 'Đuôi [ence] (1 PA) → nhấn âm 1 /ˈɔː/' },
  { word: 'audio', ipa: '/ˈɔː.di.əʊ/', sound: 'Nhấn [au]', table: 1, rule: 'Đuôi [o] nhấn ngay trước cụm [io] → /ˈɔː/' },
  { word: 'autograph', ipa: '/ˈɔː.tə.ɡræf/', sound: 'Nhấn [au]', table: 1, rule: '3 âm tiết đuôi [aph] nhấn âm 1 → /ˈɔː/' },
  { word: 'auditor', ipa: '/ˈɔː.dɪ.tə/', sound: 'Nhấn [au]', table: 1, rule: 'Đuôi [or] (1 PA) → nhấn cách 1 âm tiết /ˈɔː/' },
  { word: 'auditorium', ipa: '/ˌɔː.dɪˈtɔː.ri.əm/', sound: 'Phụ [au]', table: 1, rule: 'Đuôi [iu] nhấn [tor]; trọng âm phụ ở [au] → /ˌɔː/' },
  { word: 'augury', ipa: '/ˈɔː.ɡjʊ.ri/', sound: 'Nhấn [au]', table: 1, rule: '3 âm tiết đuôi [y] nhấn âm 1 → /ˈɔː/' },
  { word: 'auric', ipa: '/ˈɔː.rɪk/', sound: 'Nhấn [au]', table: 1, rule: 'Đuôi [ic] nhấn ngay trước → /ˈɔː/' },
  { word: 'automate', ipa: '/ˈɔː.tə.meɪt/', sound: 'Nhấn [au]', table: 1, rule: 'Đuôi [ate] nhấn cách 1 âm tiết → /ˈɔː/' },
  { word: 'causative', ipa: '/ˈkɔː.zə.tɪv/', sound: 'Nhấn [au]', table: 1, rule: 'Đuôi [ative] nhấn cách 1 âm → /ˈɔː/' },
  { word: 'austria', ipa: '/ˈɔː.stri.ə/', sound: 'Nhấn [au]', table: 1, rule: 'Đuôi [ia] nhấn ngay trước → /ˈɔː/' },

  // Bảng từ 2: [au] là âm KHÔNG nhấn trọng âm — 16 từ (vẫn đọc /ɔː/ + dấu huyền!)
  { word: 'authentic', ipa: '/ɔːˈθen.tɪk/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [ic] nhấn [then]; [au] nhẹ vẫn đọc /ɔː/ + dấu huyền' },
  { word: 'authenticate', ipa: '/ɔːˈθen.tɪ.keɪt/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [ate] nhấn [then]; [au] nhẹ đọc /ɔː/' },
  { word: 'authority', ipa: '/ɔːˈθɒ.rɪ.ti/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [ity] nhấn [thor]; [au] nhẹ đọc /ɔː/' },
  { word: 'causation', ipa: '/kɔːˈzeɪ.ʃən/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [io] nhấn [sa]; [cau] nhẹ đọc /kɔː/' },
  { word: 'audacious', ipa: '/ɔːˈdeɪ.ʃəs/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [io] nhấn [da]; [au] nhẹ đọc /ɔː/' },
  { word: 'audacity', ipa: '/ɔːˈdæ.sɪ.ti/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [ity] nhấn [da]; [au] nhẹ đọc /ɔː/' },
  { word: 'audition', ipa: '/ɔːˈdɪ.ʃən/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [io] nhấn [di]; [au] nhẹ đọc /ɔː/' },
  { word: 'autonomy', ipa: '/ɔːˈtɒ.nə.mi/', sound: 'Không nhấn [au]', table: 2, rule: '4 âm tiết đuôi [my] nhấn âm 2 [to]; [au] đọc /ɔː/' },
  { word: 'autonomic', ipa: '/ˌɔː.təˈnɒ.mɪk/', sound: 'Phụ [au]', table: 2, rule: 'Đuôi [ic] nhấn [no]; trọng âm phụ ở [au] → /ˌɔː/' },
  { word: 'autonomous', ipa: '/ɔːˈtɒ.nə.məs/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [ous] (1 PA) nhấn [to]; [au] nhẹ đọc /ɔː/' },
  { word: 'causality', ipa: '/kɔːˈzæ.lɪ.ti/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [ity] nhấn [sa]; [cau] nhẹ đọc /kɔː/' },
  { word: 'auxiliary', ipa: '/ɔːɡˈzɪ.li.ə.ri/', sound: 'Không nhấn [au]', table: 2, rule: '[x] giữa 2 NA trước trọng âm → /ɡˈz/; [au] đọc /ɔː/' },
  { word: 'auspicious', ipa: '/ɔːˈspɪ.ʃəs/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [io] nhấn [spi]; [au] nhẹ đọc /ɔː/' },
  { word: 'australian', ipa: '/ɔːˈstreɪ.li.ən/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [ia] nhấn [stra]; [au] nhẹ đọc /ɔː/' },
  { word: 'traumatic', ipa: '/trɔːˈmæ.tɪk/', sound: 'Không nhấn [au]', table: 2, rule: 'Đuôi [ic] nhấn [ma]; [trau] nhẹ đọc /trɔː/' },
  { word: 'astronaut', ipa: '/ˈæs.trə.nɔːt/', sound: 'Không nhấn [au]', table: 2, rule: '3 âm tiết có [au]+PA cuối → nhấn âm 1; [naut] đọc /nɔːt/' },
];

// =========================================================================
// CHẶNG 4 (Trang 462–464): Bài 139 — moderator – fornicator (Chốt Phần XI)
// =========================================================================
export const B139_INVARIANT_CONSONANTS = ['b', 'f', 'h', 'k', 'l', 'm', 'p', 'r', 'v', 'z', 'w', 'tr'];

export const B139_MINDMAP: MindmapNode453[] = [
  {
    id: 'b139-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Quy luật dấu hiệu [ator]',
    detail: 'Từ 4 âm tiết trở lên có [ator] ở cuối → trọng âm cách [ator] 1 âm tiết → âm [for].',
    tone: 'rose',
  },
  {
    id: 'b139-2',
    step: '2',
    title: 'Âm [or]',
    rule: '[or] không đứng sau [w] → /ɔː/',
    detail: '[or] đứng sau phụ âm [f] (giữ nguyên) → đọc là /ˈfɔː/.',
    tone: 'amber',
  },
  {
    id: 'b139-3',
    step: '3',
    title: 'Âm [ator]',
    rule: '[ator] đọc là /eɪ.tə/',
    detail: 'Hậu tố [ator] giữ nguyên cụm phát âm quen thuộc /eɪ.tə/.',
    tone: 'emerald',
  },
  {
    id: 'b139-4',
    step: '4',
    title: 'Âm [ni]',
    rule: '[i] không nhấn đọc là /ɪ/',
    detail: 'Âm [ni] không nhấn đọc nhẹ /nɪ/ → ghép trọn vẹn /ˈfɔː.nɪ.keɪ.tə/.',
    tone: 'indigo',
  },
];

export const B139_PRACTICE_WORDS: PracticeWord453[] = [
  // Bảng 1 Trang 464 (20 từ [ator])
  { word: 'cultivator', ipa: '/ˈkʌl.tɪ.veɪ.tə/', sound: '/ʌ/', table: 1, rule: 'Cách [ator] 1 âm → [cul]; [u]+2 PA → /ʌ/' },
  { word: 'nominator', ipa: '/ˈnɒ.mɪ.neɪ.tə/', sound: '/ɒ/', table: 1, rule: 'Cách [ator] 1 âm → [no] → /ɒ/' },
  { word: 'orchestrator', ipa: '/ˈɔː.kɪs.treɪ.tə/', sound: '/ɔː/', table: 1, rule: 'Cách [ator] 1 âm → [or] → /ɔː/' },
  { word: 'operator', ipa: '/ˈɒ.pə.reɪ.tə/', sound: '/ɒ/', table: 1, rule: 'Cách [ator] 1 âm → [o] → /ɒ/' },
  { word: 'percolator', ipa: '/ˈpɜː.kə.leɪ.tə/', sound: '/ɜː/', table: 1, rule: 'Cách [ator] 1 âm → [per]; [er]+PA → /ɜː/' },
  { word: 'fornicator', ipa: '/ˈfɔː.nɪ.keɪ.tə/', sound: '/ɔː/', table: 1, rule: 'Cách [ator] 1 âm → [for]; [or] → /ɔː/' },
  { word: 'oscillator', ipa: '/ˈɒ.sɪ.leɪ.tə/', sound: '/ɒ/', table: 1, rule: 'Cách [ator] 1 âm → [o] → /ɒ/; [sc]+[i]→/s/' },
  { word: 'perpetrator', ipa: '/ˈpɜː.pɪ.treɪ.tə/', sound: '/ɜː/', table: 1, rule: 'Cách [ator] 1 âm → [per]; [er]+PA → /ɜː/' },
  { word: 'concentrator', ipa: '/ˈkɒn.sən.treɪ.tə/', sound: '/ɒ/', table: 1, rule: 'Cách [ator] 1 âm → [con] → /ɒ/' },
  { word: 'ordinator', ipa: '/ˈɔː.dɪ.neɪ.tə/', sound: '/ɔː/', table: 1, rule: 'Cách [ator] 1 âm → [or] → /ɔː/' },
  { word: 'modulator', ipa: '/ˈmɒ.djʊ.leɪ.tə/', sound: '/ɒ/', table: 1, rule: 'Cách [ator] 1 âm → [mo] → /ɒ/' },
  { word: 'enumerator', ipa: '/ɪˈnjuː.mə.reɪ.tə/', sound: '/juː/', table: 1, rule: 'Cách [ator] 1 âm → [nu] → /njuː/' },
  { word: 'conservator', ipa: '/ˈkɒn.sə.veɪ.tə/', sound: '/ɒ/', table: 1, rule: 'Cách [ator] 1 âm → [con] → /ɒ/' },
  { word: 'negotiator', ipa: '/nɪˈɡəʊ.ʃi.eɪ.tə/', sound: '/əʊ/', table: 1, rule: 'Cách [ator] 1 âm → [go] → /ɡəʊ/; [ti]→/ʃi/' },
  { word: 'moderator', ipa: '/ˈmɒ.də.reɪ.tə/', sound: '/ɒ/', table: 1, rule: 'Cách [ator] 1 âm → [mo] → /ɒ/' },
  { word: 'commutator', ipa: '/ˈkɒ.mju.teɪ.tə/', sound: '/ɒ/', table: 1, rule: 'Cách [ator] 1 âm → [com] → /ɒ/' },
  { word: 'motivator', ipa: '/ˈməʊ.tɪ.veɪ.tə/', sound: '/əʊ/', table: 1, rule: 'Gốc motivate → [mo] giữ /məʊ/' },
  { word: 'formulator', ipa: '/ˈfɔː.mjʊ.leɪ.tə/', sound: '/ɔː/', table: 1, rule: 'Cách [ator] 1 âm → [for] → /ɔː/' },
  { word: 'terminator', ipa: '/ˈtɜː.mɪ.neɪ.tə/', sound: '/ɜː/', table: 1, rule: 'Cách [ator] 1 âm → [ter] → /ɜː/' },
  { word: 'pollinator', ipa: '/ˈpɒ.lɪ.neɪ.tə/', sound: '/ɒ/', table: 1, rule: 'Cách [ator] 1 âm → [po] → /ɒ/' },

  // Bảng 2 Trang 464 (12 từ [ator] dài 4–5 âm tiết)
  { word: 'adjudicator', ipa: '/əˈdʒuː.dɪ.keɪ.tə/', sound: '/uː/', table: 2, rule: 'Cách [ator] 1 âm → [ju]; [j]+[u]→/uː/' },
  { word: 'accumulator', ipa: '/əˈkjuː.mjʊ.leɪ.tə/', sound: '/juː/', table: 2, rule: 'Cách [ator] 1 âm → [cu] → /kjuː/' },
  { word: 'numerator', ipa: '/ˈnjuː.mə.reɪ.tə/', sound: '/juː/', table: 2, rule: 'Cách [ator] 1 âm → [nu] → /njuː/' },
  { word: 'duplicator', ipa: '/ˈdjuː.plɪ.keɪ.tə/', sound: '/juː/', table: 2, rule: 'Cách [ator] 1 âm → [du] → /djuː/' },
  { word: 'denominator', ipa: '/dɪˈnɒ.mɪ.neɪ.tə/', sound: '/ɒ/', table: 2, rule: 'Cách [ator] 1 âm → [no] → /ɒ/' },
  { word: 'commentator', ipa: '/ˈkɒ.men.teɪ.tə/', sound: '/ɒ/', table: 2, rule: 'Cách [ator] 1 âm → [com] → /ɒ/' },
  { word: 'compensator', ipa: '/ˈkɒm.pen.seɪ.tə/', sound: '/ɒ/', table: 2, rule: 'Cách [ator] 1 âm → [com] → /ɒ/' },
  { word: 'propagator', ipa: '/ˈprɒ.pə.ɡeɪ.tə/', sound: '/ɒ/', table: 2, rule: 'Cách [ator] 1 âm → [pro] → /ɒ/' },
  { word: 'impersonator', ipa: '/ɪmˈpɜː.sə.neɪ.tə/', sound: '/ɜː/', table: 2, rule: 'Cách [ator] 1 âm → [per] → /ɜː/' },
  { word: 'communicator', ipa: '/kəˈmjuː.nɪ.keɪ.tə/', sound: '/juː/', table: 2, rule: 'Cách [ator] 1 âm → [mu] → /mjuː/' },
  { word: 'indoctrinator', ipa: '/ɪnˈdɒk.trɪ.neɪ.tə/', sound: '/ɒ/', table: 2, rule: 'Cách [ator] 1 âm → [doc] → /ɒ/' },
  { word: 'exterminator', ipa: '/ɪkˈstɜː.mɪ.neɪ.tə/', sound: '/ɜː/', table: 2, rule: 'Cách [ator] 1 âm → [ter] → /ɜː/' },

  // Bảng 3: 24 từ Luyện đọc thêm [au] (Trang 463)
  { word: 'baulk', ipa: '/bɔːk/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/; [l] câm trong -aulk' },
  { word: 'caught', ipa: '/kɔːt/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/; [gh] câm' },
  { word: 'cause', ipa: '/kɔːz/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/' },
  { word: 'daunt', ipa: '/dɔːnt/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/' },
  { word: 'clause', ipa: '/klɔːz/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/' },
  { word: 'daub', ipa: '/dɔːb/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/' },
  { word: 'dauphin', ipa: '/ˈdɔː.fɪn/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/; [ph]→/f/' },
  { word: 'autumn', ipa: '/ˈɔː.təm/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/; [n] cuối sau [m] câm' },
  { word: 'default', ipa: '/dɪˈfɔːlt/', sound: '/ɔː/', table: 3, rule: '[de] nhấn âm 2; [au]→/ɔː/' },
  { word: 'cautious', ipa: '/ˈkɔː.ʃəs/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/; [t]+[io]→/ʃ/' },
  { word: 'daughter', ipa: '/ˈdɔː.tə/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/; [gh] câm' },
  { word: 'debauch', ipa: '/dɪˈbɔːtʃ/', sound: '/ɔː/', table: 3, rule: '[de] nhấn âm 2; [au]→/ɔː/' },
  { word: 'defraud', ipa: '/dɪˈfrɔːd/', sound: '/ɔː/', table: 3, rule: '[de] nhấn âm 2; [au]→/ɔː/' },
  { word: 'distraught', ipa: '/dɪˈstrɔːt/', sound: '/ɔː/', table: 3, rule: '[dis] nhấn âm 2; [au]→/ɔː/; [gh] câm' },
  { word: 'laundry', ipa: '/ˈlɔːn.dri/', sound: '/ɔː/', table: 3, rule: '2 âm tiết đuôi [y] nhấn âm 1; [au]→/ɔː/' },
  { word: 'caution', ipa: '/ˈkɔː.ʃən/', sound: '/ɔː/', table: 3, rule: '[au]→/ɔː/; [t]+[io]→/ʃ/' },
  { word: 'causing', ipa: '/ˈkɔː.zɪŋ/', sound: '/ɔː/', table: 3, rule: '2 âm tiết đuôi [ing] nhấn âm 1; [au]→/ɔː/' },
  { word: 'defaulter', ipa: '/dɪˈfɔːl.tə/', sound: '/ɔː/', table: 3, rule: '[de]+NA+[er] nhấn âm 2; [au]→/ɔː/' },
  { word: 'defaulting', ipa: '/dɪˈfɔːl.tɪŋ/', sound: '/ɔː/', table: 3, rule: '[de]+NA+[ing] nhấn âm 2; [au]→/ɔː/' },
  { word: 'caustic', ipa: '/ˈkɔː.stɪk/', sound: '/ɔː/', table: 3, rule: 'Đuôi [ic] nhấn ngay trước; [au]→/ɔː/' },
  { word: 'cautionary', ipa: '/ˈkɔː.ʃə.nə.ri/', sound: '/ɔː/', table: 3, rule: 'Gốc caution + ary → [au] = /ˈɔː/' },
  { word: 'precaution', ipa: '/prɪˈkɔː.ʃən/', sound: '/ɔː/', table: 3, rule: 'Đuôi [io] nhấn ngay trước → [cau] = /ˈkɔː/' },
  { word: 'exhausting', ipa: '/ɪɡˈzɔːs.tɪŋ/', sound: '/ɔː/', table: 3, rule: '[h] câm → [x]=/ɡˈz/; [au]→/ɔː/' },
  { word: 'exhaustion', ipa: '/ɪɡˈzɔːs.tʃən/', sound: '/ɔː/', table: 3, rule: '[s]+[t]+[io] → /stʃən/; [au]→/ɔː/' },
];

// =========================================================================
// CHẶNG 5 (Trang 465–468): Mở Khóa Phần XII [ur] · Bài 140 bustle – burgle
// =========================================================================
export const B140_UR_BRANCHES: BranchItem453[] = [
  {
    id: 'ur-pa',
    label: 'Trường hợp (1): [ur] + phụ âm (trừ R)',
    sound: '/ɜː/',
    condition: 'Sau [ur] là phụ âm khác R (hoặc [ur] ở cuối từ nhận trọng âm)',
    tone: 'blue',
    examples: [
      { word: 'burgle', ipa: '/ˈbɜː.ɡəl/', note: '[ur] + g → /ɜː/' },
      { word: 'hurdle', ipa: '/ˈhɜː.dəl/', note: '[ur] + d → /ɜː/' },
      { word: 'curdle', ipa: '/ˈkɜː.dəl/', note: '[ur] + d → /ɜː/' },
    ],
  },
  {
    id: 'ur-vowel',
    label: 'Trường hợp (2): [ur] + nguyên âm',
    sound: '/jʊə/',
    condition: 'Sau [ur] là nguyên âm [e, i, o, a...] (sau r/l/j đọc /ʊə/)',
    tone: 'amber',
    examples: [
      { word: 'cure', ipa: '/kjʊə/', note: '[ur] + e → /jʊə/' },
      { word: 'pure', ipa: '/pjʊə/', note: '[ur] + e → /jʊə/' },
      { word: 'furious', ipa: '/ˈfjʊə.ri.əs/', note: '[ur] + i → /jʊə/' },
    ],
  },
  {
    id: 'u-rr-trap',
    label: 'Bẫy cần tránh: [u] + [rr] kép',
    sound: '/ʌ/',
    condition: 'Khi sau [ur] lại là phụ âm [r] nữa → KHÔNG đọc /ɜː/, mà đọc /ʌ/',
    tone: 'rose',
    examples: [
      { word: 'curricle', ipa: '/ˈkʌ.rɪ.kəl/', note: '[u]+[rr] → /ʌ/ (Trang 468)' },
      { word: 'hurry', ipa: '/ˈhʌ.ri/', note: '[u]+[rr] → /ʌ/' },
      { word: 'concurrence', ipa: '/kənˈkʌ.rəns/', note: '[u]+[rr] → /ʌ/' },
    ],
  },
];

export const B140_MINDMAP: MindmapNode453[] = [
  {
    id: 'b140-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Dấu hiệu trọng âm [le]',
    detail: 'Từ 2 âm tiết tận cùng bằng [phụ âm + le] luôn nhấn âm tiết đầu tiên [bur].',
    tone: 'rose',
  },
  {
    id: 'b140-2',
    step: '2',
    title: 'Âm [ur]',
    rule: '[ur] + phụ âm (trừ R) → /ɜː/',
    detail: 'Sau [ur] là phụ âm [g] (khác R) nên [ur] đọc dài thành /ˈɜː/.',
    tone: 'amber',
  },
  {
    id: 'b140-3',
    step: '3',
    title: 'Âm [g]',
    rule: '[g] giữ nguyên là /ɡ/',
    detail: '[g] đứng trước [l] (không phải [e, i, y]) nên giữ nguyên âm /ɡ/.',
    tone: 'emerald',
  },
  {
    id: 'b140-4',
    step: '4',
    title: 'Âm [gle]',
    rule: '[gle] đọc là /ɡəl/',
    detail: 'Phụ âm + [le] đọc /əl/ → ghép trọn vẹn /ˈbɜː.ɡəl/.',
    tone: 'indigo',
  },
];

export const B140_PRACTICE_WORDS: PracticeWord453[] = [
  // Bảng từ 1 (Trang 468 — 20 từ)
  { word: 'bubble', ipa: '/ˈbʌ.bəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (bb) → /ʌ/' },
  { word: 'chuckle', ipa: '/ˈtʃʌ.kəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (ck) → /ʌ/' },
  { word: 'bugle', ipa: '/ˈbjuː.ɡəl/', sound: '/juː/', table: 1, rule: '[u]+1 PA (g)+[le] → /juː/' },
  { word: 'buckle', ipa: '/ˈbʌ.kəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (ck) → /ʌ/' },
  { word: 'bumble', ipa: '/ˈbʌm.bəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (mb) → /ʌ/' },
  { word: 'bundle', ipa: '/ˈbʌn.dəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (nd) → /ʌ/' },
  { word: 'burble', ipa: '/ˈbɜː.bəl/', sound: '/ɜː/', table: 1, rule: '[ur]+b → /ɜː/' },
  { word: 'bungle', ipa: '/ˈbʌŋ.ɡəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (ng) → /ʌ/; [n]+[g]→/ŋ/' },
  { word: 'burgle', ipa: '/ˈbɜː.ɡəl/', sound: '/ɜː/', table: 1, rule: '[ur]+g → /ɜː/' },
  { word: 'bustle', ipa: '/ˈbʌ.səl/', sound: '/ʌ/', table: 1, rule: '[u]+3 PA → /ʌ/; [stle] bỏ /t/ → /səl/', highlightNote: 'Âm [t] câm: [stle] đọc /səl/' },
  { word: 'cuddle', ipa: '/ˈkʌ.dəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (dd) → /ʌ/' },
  { word: 'curdle', ipa: '/ˈkɜː.dəl/', sound: '/ɜː/', table: 1, rule: '[ur]+d → /ɜː/' },
  { word: 'crumble', ipa: '/ˈkrʌm.bəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (mb) → /ʌ/' },
  { word: 'crumple', ipa: '/ˈkrʌm.pəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (mp) → /ʌ/' },
  { word: 'cuttle', ipa: '/ˈkʌ.təl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (tt) → /ʌ/' },
  { word: 'fuddle', ipa: '/ˈfʌ.dəl/', sound: '/ʌ/', table: 1, rule: '[u]+2 PA (dd) → /ʌ/' },
  { word: 'hurdle', ipa: '/ˈhɜː.dəl/', sound: '/ɜː/', table: 1, rule: '[ur]+d → /ɜː/' },
  { word: 'hurtle', ipa: '/ˈhɜː.təl/', sound: '/ɜː/', table: 1, rule: '[ur]+t → /ɜː/' },
  { word: 'hustle', ipa: '/ˈhʌ.səl/', sound: '/ʌ/', table: 1, rule: '[u]+3 PA → /ʌ/; [stle] bỏ /t/ → /səl/', highlightNote: 'Âm [t] câm: [stle] đọc /səl/' },
  { word: 'gurgle', ipa: '/ˈɡɜː.ɡəl/', sound: '/ɜː/', table: 1, rule: '[ur]+g → /ɜː/' },

  // Bảng từ 2 (Trang 468 — 20 từ)
  { word: 'juggle', ipa: '/ˈdʒʌ.ɡəl/', sound: '/ʌ/', table: 2, rule: '[u]+2 PA (gg) → /ʌ/' },
  { word: 'knuckle', ipa: '/ˈnʌ.kəl/', sound: '/ʌ/', table: 2, rule: '[kn] bỏ [k] → /n/; [u]+ck → /ʌ/' },
  { word: 'jungle', ipa: '/ˈdʒʌŋ.ɡəl/', sound: '/ʌ/', table: 2, rule: '[u]+ng → /ʌ/; [n]+[g]→/ŋ/' },
  { word: 'jumble', ipa: '/ˈdʒʌm.bəl/', sound: '/ʌ/', table: 2, rule: '[u]+mb → /ʌ/' },
  { word: 'muddle', ipa: '/ˈmʌ.dəl/', sound: '/ʌ/', table: 2, rule: '[u]+dd → /ʌ/' },
  { word: 'muffle', ipa: '/ˈmʌ.fəl/', sound: '/ʌ/', table: 2, rule: '[u]+ff → /ʌ/' },
  { word: 'muscle', ipa: '/ˈmʌ.səl/', sound: '/ʌ/', table: 2, rule: '[u]+sc → /ʌ/; [scle] bỏ [c] → /səl/', highlightNote: 'Âm [c] câm: [scle] đọc /səl/' },
  { word: 'scruple', ipa: '/ˈskruː.pəl/', sound: '/uː/', table: 2, rule: '[r]+[u]+1 PA+[le] → /uː/' },
  { word: 'befuddle', ipa: '/bɪˈfʌ.dəl/', sound: '/ʌ/', table: 2, rule: '2 PA (dd) trước [le] → nhấn [fud] /ʌ/' },
  { word: 'corpuscle', ipa: '/kɔːˈpʌ.səl/', sound: '/ʌ/', table: 2, rule: '2 PA (sc) trước [le] → nhấn [pus] /ʌ/' },
  { word: 'crucible', ipa: '/ˈkruː.sɪ.bəl/', sound: '/uː/', table: 2, rule: '1 PA trước [le] → nhấn [cru]; [r]+[u]→/uː/' },
  { word: 'cubicle', ipa: '/ˈkjuː.bɪ.kəl/', sound: '/juː/', table: 2, rule: '1 PA trước [le] → nhấn [cu] → /kjuː/' },
  { word: 'fusible', ipa: '/ˈfjuː.zə.bəl/', sound: '/juː/', table: 2, rule: '1 PA trước [le] → nhấn [fu] → /fjuː/' },
  { word: 'gullible', ipa: '/ˈɡʌ.lə.bəl/', sound: '/ʌ/', table: 2, rule: '[u]+2 PA (ll) → /ʌ/' },
  { word: 'curricle', ipa: '/ˈkʌ.rɪ.kəl/', sound: '/ʌ/', table: 2, rule: 'Bẫy [rr] kép: [u]+[rr] đọc /ʌ/ (không đọc /ɜː/)', highlightNote: 'Bẫy [rr] kép → đọc /ˈkʌ.rɪ.kəl/' },
  { word: 'cuticle', ipa: '/ˈkjuː.tɪ.kəl/', sound: '/juː/', table: 2, rule: '1 PA trước [le] → nhấn [cu] → /kjuː/' },
  { word: 'multiple', ipa: '/ˈmʌl.tɪ.pəl/', sound: '/ʌ/', table: 2, rule: '1 PA trước [le] → nhấn [mul]; [u]+2 PA→/ʌ/' },
  { word: 'producible', ipa: '/prəˈdjuː.sə.bl/', sound: '/juː/', table: 2, rule: '1 PA trước [le] → nhấn [du] → /djuː/' },
  { word: 'reducible', ipa: '/rɪˈdjuː.sə.bl/', sound: '/juː/', table: 2, rule: '1 PA trước [le] → nhấn [du] → /djuː/' },
  { word: 'deductible', ipa: '/dɪˈdʌk.tɪ.bl/', sound: '/ʌ/', table: 2, rule: '1 PA trước [le] → nhấn [duc]; [u]+2 PA→/ʌ/' },
];

// =========================================================================
// CHẶNG 6 (Trang 469–471): Bài 141 — singular – particular (Đuôi [ula] & [n])
// =========================================================================
export const B141_CONSONANT_N_BRANCHES: BranchItem453[] = [
  {
    id: 'n-k-letter',
    label: '1. Âm /ŋ/ (mặt chữ)',
    sound: '/ŋ/',
    condition: '[n] đứng ngay trước chữ [k] trên mặt chữ',
    tone: 'rose',
    examples: [
      { word: 'think', ipa: '/θɪŋk/', note: '[n] + [k] → /ŋ/' },
      { word: 'bank', ipa: '/bæŋk/', note: '[n] + [k] → /ŋ/' },
      { word: 'drink', ipa: '/drɪŋk/', note: '[n] + [k] → /ŋ/' },
    ],
  },
  {
    id: 'n-gk-ipa',
    label: '2. Âm /ŋ/ (phiên âm)',
    sound: '/ŋ/',
    condition: '[n] đứng trước âm /ɡ/ hoặc /k/ trong phiên âm (gồm [c] đọc /k/, [g] đọc /ɡ/)',
    tone: 'amber',
    examples: [
      { word: 'singular', ipa: '/ˈsɪŋ.ɡjʊ.lə/', note: '[g]+[u] đọc /ɡ/ → [n] đọc /ŋ/' },
      { word: 'avuncular', ipa: '/əˈvʌŋ.kjʊ.lə/', note: '[c]+[u] đọc /k/ → [n] đọc /ŋ/' },
      { word: 'jungle', ipa: '/ˈdʒʌŋ.ɡəl/', note: '[g]+[l] đọc /ɡ/ → [n] đọc /ŋ/' },
    ],
  },
  {
    id: 'n-normal',
    label: '3. Âm /n/',
    sound: '/n/',
    condition: 'Tất cả các trường hợp còn lại (kể cả [n]+[g] khi [g] đọc /dʒ/)',
    tone: 'emerald',
    examples: [
      { word: 'peninsula', ipa: '/pɪˈnɪn.sjʊ.lə/', note: '[n] + s → giữ /n/' },
      { word: 'insular', ipa: '/ˈɪn.sjʊ.lə/', note: '[n] + s → giữ /n/' },
      { word: 'consular', ipa: '/ˈkɒn.sjʊ.lə/', note: '[n] + s → giữ /n/' },
    ],
  },
];

export const B141_MINDMAP: MindmapNode453[] = [
  {
    id: 'b141-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Dấu hiệu [ula]',
    detail: 'Từ chứa [ula] luôn đặt trọng âm ngay nguyên âm trước [ula] → âm [sin].',
    tone: 'rose',
  },
  {
    id: 'b141-2',
    step: '2',
    title: 'Âm [i]',
    rule: '[i] không ở quy luật /aɪ/ → /ɪ/',
    detail: 'Nguyên âm [i] trong [sin] đọc ngắn thành /ɪ/.',
    tone: 'amber',
  },
  {
    id: 'b141-3',
    step: '3',
    title: 'Âm [n]',
    rule: '[n] đứng trước [g] (/ɡ/) → /ŋ/',
    detail: '[g] đứng trước [u] nên giữ /ɡ/, kéo [n] chuyển sang âm mũi /ŋ/ → [sin] = /ˈsɪŋ/.',
    tone: 'emerald',
  },
  {
    id: 'b141-4',
    step: '4',
    title: 'Âm [ar]',
    rule: '[ar] cuối không nhấn đọc là /ə/',
    detail: '[ula] đọc /jʊ.lə/ → ghép trọn vẹn /ˈsɪŋ.ɡjʊ.lə/.',
    tone: 'indigo',
  },
];

export const B141_PRACTICE_WORDS: PracticeWord453[] = [
  // Bảng từ 1 (Trang 471 — 20 từ)
  { word: 'articular', ipa: '/ɑːˈtɪ.kjʊ.lə/', sound: '/ɪ/', table: 1, rule: 'Nhấn ngay trước [ula] → [ti] /ɪ/' },
  { word: 'nodular', ipa: '/ˈnɒ.djʊ.lə/', sound: '/ɒ/', table: 1, rule: 'Nhấn ngay trước [ula] → [no] /ɒ/' },
  { word: 'avuncular', ipa: '/əˈvʌŋ.kjʊ.lə/', sound: '/ʌ/', table: 1, rule: 'Nhấn [vun]; [n]+[c](/k/) → /ŋ/', highlightNote: '[n] trước /k/ đọc thành /ŋ/' },
  { word: 'binocular', ipa: '/bɪˈnɒ.kjʊ.lə/', sound: '/ɒ/', table: 1, rule: 'Nhấn ngay trước [ula] → [no] /ɒ/' },
  { word: 'curricular', ipa: '/kəˈrɪ.kjʊ.lə/', sound: '/ɪ/', table: 1, rule: 'Nhấn ngay trước [ula] → [ri] /ɪ/' },
  { word: 'peninsula', ipa: '/pɪˈnɪn.sjʊ.lə/', sound: '/ɪ/', table: 1, rule: 'Nhấn ngay trước [ula] → [nin] /ɪ/' },
  { word: 'circular', ipa: '/ˈsɜː.kjʊ.lə/', sound: '/ɜː/', table: 1, rule: 'Nhấn ngay trước [ula] → [cir] /ɜː/' },
  { word: 'consular', ipa: '/ˈkɒn.sjʊ.lə/', sound: '/ɒ/', table: 1, rule: 'Nhấn ngay trước [ula] → [con] /ɒ/' },
  { word: 'fibula', ipa: '/ˈfɪ.bjʊ.lə/', sound: '/ɪ/', table: 1, rule: 'Nhấn ngay trước [ula] → [fi] /ɪ/' },
  { word: 'pustular', ipa: '/ˈpʌs.tʃʊ.lə/', sound: '/ʌ/', table: 1, rule: 'Nhấn [pus] /ʌ/; [tu] không nhấn → /tʃʊ/' },
  { word: 'jocular', ipa: '/ˈdʒɒ.kjʊ.lə/', sound: '/ɒ/', table: 1, rule: 'Nhấn ngay trước [ula] → [jo] /ɒ/' },
  { word: 'curricula', ipa: '/kəˈrɪ.kjʊ.lə/', sound: '/ɪ/', table: 1, rule: 'Nhấn ngay trước [ula] → [ri] /ɪ/' },
  { word: 'fistula', ipa: '/ˈfɪs.tjʊ.lə/', sound: '/ɪ/', table: 1, rule: 'Nhấn ngay trước [ula] → [fis] /ɪ/' },
  { word: 'funicular', ipa: '/fjuːˈnɪ.kjʊ.lə/', sound: '/ɪ/', table: 1, rule: 'Nhấn ngay trước [ula] → [ni] /ɪ/' },
  { word: 'popular', ipa: '/ˈpɒ.pjʊ.lə/', sound: '/ɒ/', table: 1, rule: 'Nhấn ngay trước [ula] → [po] /ɒ/' },
  { word: 'modular', ipa: '/ˈmɒ.djʊ.lə/', sound: '/ɒ/', table: 1, rule: 'Nhấn ngay trước [ula] → [mo] /ɒ/' },
  { word: 'globular', ipa: '/ˈɡlɒ.bjʊ.lə/', sound: '/ɒ/', table: 1, rule: 'Nhấn ngay trước [ula] → [glo] /ɒ/' },
  { word: 'muscular', ipa: '/ˈmʌs.kjʊ.lə/', sound: '/ʌ/', table: 1, rule: 'Nhấn ngay trước [ula] → [mus] /ʌ/' },
  { word: 'insular', ipa: '/ˈɪn.sjʊ.lə/', sound: '/ɪ/', table: 1, rule: 'Nhấn ngay trước [ula] → [in] /ɪ/' },
  { word: 'ocular', ipa: '/ˈɒ.kjʊ.lə/', sound: '/ɒ/', table: 1, rule: 'Nhấn ngay trước [ula] → [o] /ɒ/' },

  // Bảng từ 2 (Trang 471 — 12 từ dài)
  { word: 'accumulative', ipa: '/əˈkjuː.mjʊ.lə.tɪv/', sound: '/juː/', table: 2, rule: 'Nhấn ngay trước [ula] → [cu] /kjuː/' },
  { word: 'monocular', ipa: '/məˈnɒ.kjʊ.lə/', sound: '/ɒ/', table: 2, rule: 'Nhấn ngay trước [ula] → [no] /ɒ/' },
  { word: 'cumulative', ipa: '/ˈkjuː.mjʊ.lə.tɪv/', sound: '/juː/', table: 2, rule: 'Nhấn ngay trước [ula] → [cu] /kjuː/' },
  { word: 'corpuscular', ipa: '/kɔːˈpʌs.kjʊ.lə/', sound: '/ʌ/', table: 2, rule: 'Nhấn ngay trước [ula] → [pus] /ʌ/' },
  { word: 'articulatory', ipa: '/ɑːˈtɪ.kjʊ.lə.tə.ri/', sound: '/ɪ/', table: 2, rule: 'Nhấn ngay trước [ula] → [ti] /ɪ/' },
  { word: 'perpendicular', ipa: '/ˌpɜː.pənˈdɪ.kjʊ.lə/', sound: '/ɪ/', table: 2, rule: 'Nhấn ngay trước [ula] → [di] /ɪ/; phụ [per] /ɜː/' },
  { word: 'tubercular', ipa: '/tjuːˈbɜː.kjʊ.lə/', sound: '/ɜː/', table: 2, rule: 'Nhấn ngay trước [ula] → [ber] /ɜː/' },
  { word: 'semicircular', ipa: '/ˌse.mɪˈsɜː.kjʊ.lə/', sound: '/ɜː/', table: 2, rule: 'Nhấn ngay trước [ula] → [cir] /ɜː/' },
  { word: 'particular', ipa: '/pəˈtɪ.kjʊ.lə/', sound: '/ɪ/', table: 2, rule: 'Nhấn ngay trước [ula] → [ti] /ɪ/' },
  { word: 'circulatory', ipa: '/ˈsɜː.kjʊ.lə.tə.ri/', sound: '/ɜː/', table: 2, rule: 'Nhấn ngay trước [ula] → [cir] /ɜː/' },
  { word: 'crepuscular', ipa: '/krɪˈpʌs.kjʊ.lə/', sound: '/ʌ/', table: 2, rule: 'Nhấn ngay trước [ula] → [pus] /ʌ/' },
  { word: 'ventricular', ipa: '/venˈtrɪ.kjʊ.lə/', sound: '/ɪ/', table: 2, rule: 'Nhấn ngay trước [ula] → [tri] /ɪ/' },
];

// =========================================================================
// CHẶNG 7 (Trang 472–473): Bài 142 — suffix – paradox (Đuôi [x] & Quiz)
// =========================================================================
export const B142_FINAL_X_VOWELS: FinalXVowel453[] = [
  {
    ending: '[ax]',
    ipa: '/æks/',
    examples: [
      { word: 'syntax', ipa: '/ˈsɪn.tæks/' },
      { word: 'climax', ipa: '/ˈklaɪ.mæks/' },
    ],
  },
  {
    ending: '[ex]',
    ipa: '/eks/',
    examples: [
      { word: 'index', ipa: '/ˈɪn.deks/' },
      { word: 'complex', ipa: '/ˈkɒm.pleks/' },
    ],
  },
  {
    ending: '[ix]',
    ipa: '/ɪks/',
    examples: [
      { word: 'suffix', ipa: '/ˈsʌ.fɪks/' },
      { word: 'matrix', ipa: '/ˈmeɪ.trɪks/' },
    ],
  },
  {
    ending: '[ox]',
    ipa: '/ɒks/',
    examples: [
      { word: 'paradox', ipa: '/ˈpæ.rə.dɒks/' },
      { word: 'orthodox', ipa: '/ˈɔː.θə.dɒks/' },
    ],
  },
  {
    ending: '[ux]',
    ipa: '/ʌks/',
    examples: [
      { word: 'influx', ipa: '/ˈɪn.flʌks/' },
      { word: 'reflux', ipa: '/ˈriː.flʌks/' },
    ],
  },
];

export const B142_MINDMAP: MindmapNode453[] = [
  {
    id: 'b142-1',
    step: '1',
    title: 'Trọng âm',
    rule: 'Dấu hiệu [x] ở cuối từ',
    detail: 'Từ 2 hoặc 3 âm tiết trở lên tận cùng bằng [x] → trọng âm rơi ngay âm đầu tiên [pa].',
    tone: 'rose',
  },
  {
    id: 'b142-2',
    step: '2',
    title: 'Âm [pa]',
    rule: '[a] không ở quy luật /eɪ/ → /æ/',
    detail: 'Âm đầu [pa] nhận trọng âm đọc /ˈpæ/.',
    tone: 'amber',
  },
  {
    id: 'b142-3',
    step: '3',
    title: 'Âm [x]',
    rule: '[x] đứng cuối đọc là /ks/',
    detail: '[x] đứng sau trọng âm (cuối từ) luôn đọc bật rõ thành /ks/.',
    tone: 'emerald',
  },
  {
    id: 'b142-4',
    step: '4',
    title: 'Âm [o]',
    rule: '[o] đi với [k] → [o] đọc là /ɒ/',
    detail: 'Vì [x] = /ks/ có âm /k/ nên [o] giữ /ɒ/ (thêm dấu huyền) → ghép thành /ˈpæ.rə.dɒks/.',
    tone: 'indigo',
  },
];

export const P453_473_RAPID_QUIZ: RapidQuiz453[] = [
  {
    id: 'q453-1',
    word: 'exhort vs explore',
    ipa: '/ɪɡˈzɔːt/ vs /ɪkˈsplɔː/',
    question: 'Vì sao [x] trong "exhort" đọc /ɡˈz/, còn trong "explore" lại đọc /kˈs/?',
    options: [
      'exhort có [h] câm nên [x] kẹp giữa 2 nguyên âm; explore sau [x] là phụ âm [p]',
      'Vì exhort có 2 âm tiết còn explore có 3 âm tiết',
      'Vì chữ [x] đứng trước [o] luôn đọc /ɡˈz/',
      'Vì explore là từ ngoại lệ của Phần XI',
    ],
    correct: 'exhort có [h] câm nên [x] kẹp giữa 2 nguyên âm; explore sau [x] là phụ âm [p]',
    explain: 'Sơ đồ [x] Trang 453: [x] trước trọng âm + giữa 2 nguyên âm → /ɡˈz/; không giữa 2 nguyên âm → /kˈs/.',
  },
  {
    id: 'q453-2',
    word: 'importing vs imposing',
    ipa: '/ɪmˈpɔː.tɪŋ/ vs /ɪmˈpəʊ.zɪŋ/',
    question: 'Nguyên âm [o] trong "importing" và "imposing" lần lượt đọc là gì?',
    options: ['/ɔː/ và /əʊ/', '/ɒ/ và /ɔː/', '/əʊ/ và /ɒ/', 'Cả hai đều /ɔː/'],
    correct: '/ɔː/ và /əʊ/',
    explain: 'importing có cụm [or] (không sau w) → /ɔː/; imposing có [o] + 1 PA (s) + [ing] → /əʊ/ (và [s]→/z/).',
  },
  {
    id: 'q453-3',
    word: 'import [v] vs import [n]',
    ipa: '/ɪmˈpɔːt/ vs /ˈɪm.pɔːt/',
    question: 'Trong 4 cặp từ 2 cách đọc (import, impress, impact, imprint), động từ và danh từ khác nhau thế nào?',
    options: [
      'Động từ nhấn âm 2 · Danh từ nhấn âm 1',
      'Động từ nhấn âm 1 · Danh từ nhấn âm 2',
      'Động từ đọc [im] là /aɪm/',
      'Cả hai đọc giống hệt nhau',
    ],
    correct: 'Động từ nhấn âm 2 · Danh từ nhấn âm 1',
    explain: 'Trang 457: import/impress/impact/imprint — khi là động từ [v] nhấn âm 2, khi là danh từ [n] chuyển về âm 1.',
  },
  {
    id: 'q453-4',
    word: 'authentic',
    ipa: '/ɔːˈθen.tɪk/',
    question: 'Cụm [au] trong "authentic" (không nhấn trọng âm) đọc thành âm nào?',
    options: ['/ɔː/ (thêm dấu huyền)', '/ə/ (giảm về âm ơ)', '/aʊ/', '/æ/'],
    correct: '/ɔː/ (thêm dấu huyền)',
    explain: 'Bài 138: Cụm [au] dù nhấn hay KHÔNG nhấn trọng âm đều đọc /ɔː/ (chỉ khác dấu sắc vs dấu huyền; trừ 3 ngoại lệ because, draught, laugh).',
  },
  {
    id: 'q453-5',
    word: 'moderator',
    ipa: '/ˈmɒ.də.reɪ.tə/',
    question: 'Từ 4 âm tiết trở lên tận cùng bằng [ator] (như moderator, fornicator) đặt trọng âm ở đâu?',
    options: [
      'Cách [ator] 1 âm tiết',
      'Ngay tại âm [a] của [ator]',
      'Ngay sát trước [ator]',
      'Luôn ở âm tiết thứ hai',
    ],
    correct: 'Cách [ator] 1 âm tiết',
    explain: 'Bài 139: Từ 4+ âm tiết có [ator] → trọng âm cách [ator] 1 âm tiết (còn từ 3 âm tiết như creator nhấn âm 2).',
  },
  {
    id: 'q453-6',
    word: 'bustle vs burgle',
    ipa: '/ˈbʌ.səl/ vs /ˈbɜː.ɡəl/',
    question: 'Chữ [t] trong "bustle" và cụm [ur] trong "burgle" đọc thế nào?',
    options: [
      'Chữ [t] bị câm ([stle]→/səl/); [ur]+PA → /ɜː/',
      'Chữ [t] đọc rõ /t/; [ur] đọc /ʌ/',
      'Chữ [t] đọc /tʃ/; [ur] đọc /jʊə/',
      'Cả hai từ đều đọc /ʌ/',
    ],
    correct: 'Chữ [t] bị câm ([stle]→/səl/); [ur]+PA → /ɜː/',
    explain: 'Phần XII · Bài 140: [stle] bỏ phụ âm /t/ → /səl/ (bustle, hustle); [ur]+phụ âm (trừ R) → /ɜː/.',
  },
  {
    id: 'q453-7',
    word: 'singular',
    ipa: '/ˈsɪŋ.ɡjʊ.lə/',
    question: 'Trong từ "singular" (Bài 141), vì sao chữ [n] lại đọc thành /ŋ/?',
    options: [
      'Vì [n] đứng trước [g] mà [g] giữ nguyên âm /ɡ/',
      'Vì mọi từ có [ula] đều biến [n] thành /ŋ/',
      'Vì [n] đứng sau nguyên âm [i]',
      'Vì [n] đứng ở âm tiết không nhấn',
    ],
    correct: 'Vì [n] đứng trước [g] mà [g] giữ nguyên âm /ɡ/',
    explain: 'Sơ đồ [n] Trang 470: [n] đứng trước [k] mặt chữ hoặc trước âm /ɡ, k/ trong phiên âm sẽ chuyển thành /ŋ/.',
  },
  {
    id: 'q453-8',
    word: 'paradox',
    ipa: '/ˈpæ.rə.dɒks/',
    question: 'Theo Bài 142, từ có chữ [x] ở cuối từ ("suffix", "paradox") đặt trọng âm ở đâu và đọc [ox] ra sao?',
    options: [
      'Nhấn âm đầu tiên · [ox] đọc /ɒks/ (thêm dấu huyền)',
      'Nhấn ngay âm chứa [x] · [ox] đọc /əʊks/',
      'Nhấn âm thứ hai · [ox] đọc /əks/',
      'Nhấn âm đầu tiên · [ox] đọc /əks/',
    ],
    correct: 'Nhấn âm đầu tiên · [ox] đọc /ɒks/ (thêm dấu huyền)',
    explain: 'Bài 142: Từ 2–3+ âm tiết có [x] ở cuối luôn nhấn âm đầu tiên; [ax, ex, ix, ox, ux] đọc /æks, eks, ɪks, ɒks, ʌks/ kèm dấu huyền.',
  },
];
