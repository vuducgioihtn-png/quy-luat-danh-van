export interface MindmapBranch321 {
  id: string;
  label: string;
  rule: string;
  detail: string;
}

export interface BranchRule321 {
  id: string;
  sound: string;
  condition: string;
  examples: { word: string; ipa: string; highlight: string }[];
  note?: string;
}

export interface WordItem321 {
  word: string;
  ipa: string;
  table: 1 | 2;
  category: string;
  categoryLabel: string;
  note?: string;
  highlight?: boolean;
}

export interface RapidQuiz321 {
  word: string;
  ipa: string;
  prompt: string;
  options: string[];
  correct: string;
  explanation: string;
}

// =========================================================================
// CHẶNG 1 (Trang 321): THỰC HÀNH BÀI 94 — 33 TỪ ĐUÔI [ate] CHỨA [u]
// =========================================================================

export const B94_PRACTICE_WORDS: WordItem321[] = [
  // Bảng từ 1 (18 từ duy nhất — sách in mutilate & illuminate 2 lần)
  { word: 'culminate', ipa: '/ˈkʌl.mɪ.neɪt/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[u]+lm (2 PA) → /ʌ/' },
  { word: 'cultivate', ipa: '/ˈkʌl.tɪ.veɪt/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[u]+lt (2 PA) → /ʌ/' },
  { word: 'fumigate', ipa: '/ˈfjuː.mɪ.geɪt/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)', note: '[u]+1 PA [m] → /juː/' },
  { word: 'duplicate', ipa: '/ˈdjuː.plɪ.kət/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)', note: 'In đỏ trong sách: Danh/Tính từ đọc [ate]→/ət/; Động từ đọc /eɪt/', highlight: true },
  { word: 'mutilate', ipa: '/ˈmjuː.tɪ.leɪt/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'numerate', ipa: '/ˈnjuː.mə.reɪt/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'illuminate', ipa: '/ɪˈluː.mɪ.neɪt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sách ghi cả 2 biến thể Anh/Mỹ: /ɪˈluː.mɪ.neɪt/ & /ɪˈljuː.mɪ.neɪt/', highlight: true },
  { word: 'ruminate', ipa: '/ˈruː.mɪ.neɪt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [r] → /uː/' },
  { word: 'repudiate', ipa: '/rɪˈpjuː.dɪ.eɪt/', table: 1, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'cruciate', ipa: '/ˈkruː.ʃɪ.eɪt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [r] → /uː/; [c]+ia → /ʃ/' },
  { word: 'elucidate', ipa: '/ɪˈluː.sɪ.deɪt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [l] → /uː/; [c]+i → /s/' },
  { word: 'hallucinate', ipa: '/həˈluː.sɪ.neɪt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [l] → /uː/' },
  { word: 'lubricate', ipa: '/ˈluː.brɪ.keɪt/', table: 1, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Cụm [br] + sau [l] → /uː/' },
  { word: 'enunciate', ipa: '/ɪˈnʌn.sɪ.eɪt/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[u]+nc (2 PA) → /ʌ/' },
  { word: 'fluctuate', ipa: '/ˈflʌk.tjʊ.eɪt/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[u]+ct (2 PA) → /ʌ/' },
  { word: 'fulminate', ipa: '/ˈfʌl.mɪ.neɪt/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'penultimate', ipa: '/pɪˈnʌl.tɪ.mət/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: 'Tính từ → [ate] đọc /ət/' },
  { word: 'ultimate', ipa: '/ˈʌl.tɪ.mət/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: 'Tính từ → [ate] đọc /ət/' },

  // Bảng từ 2 (15 từ)
  { word: 'remunerate', ipa: '/rɪˈmjuː.nə.reɪt/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'adulterate', ipa: '/əˈdʌl.tə.reɪt/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'calumniate', ipa: '/kəˈlʌm.nɪ.eɪt/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'vituperate', ipa: '/vɪˈtjuː.pə.reɪt/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'recuperate', ipa: '/rɪˈkjuː.pə.reɪt/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'surrogate', ipa: '/ˈsʌ.rə.gət/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[u]+rr (2 PA) → /ʌ/; Danh/Tính từ → /ət/' },
  { word: 'punctuate', ipa: '/ˈpʌŋk.tjʊ.eɪt/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[n] trước [c] đọc /ŋ/' },
  { word: 'rusticate', ipa: '/ˈrʌs.tɪ.keɪt/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'subjugate', ipa: '/ˈsʌb.dʒʊ.geɪt/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'sublimate', ipa: '/ˈsʌ.blɪ.mət/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'suffocate', ipa: '/ˈsʌ.fə.keɪt/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'supplicate', ipa: '/ˈsʌ.plɪ.keɪt/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'communicate', ipa: '/kəˈmjuː.nɪ.keɪt/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'enumerate', ipa: '/ɪˈnjuː.mə.reɪt/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'triumvirate', ipa: '/traɪˈʌm.vɪ.rət/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: 'Danh từ → [ate] đọc /ət/' },
];

// =========================================================================
// CHẶNG 2 (Trang 322–324): BÀI 95 — fugitive · seductive ([ive] & [g])
// =========================================================================

export const B95_CONSONANT_G_BRANCHES: BranchRule321[] = [
  {
    id: 'dz',
    sound: '/dʒ/',
    condition: '[g] + [e, i, y]',
    examples: [
      { word: 'fugitive', ipa: '/ˈfjuː.dʒɪ.tɪv/', highlight: 'g + i → /dʒ/' },
      { word: 'gerundive', ipa: '/dʒɪˈrʌn.dɪv/', highlight: 'g + e → /dʒ/' },
    ],
  },
  {
    id: 'g',
    sound: '/g/',
    condition: 'Trường hợp còn lại',
    examples: [
      { word: 'gullibility', ipa: '/ˌgʌ.lɪˈbɪ.lɪ.ti/', highlight: 'g + u → /g/' },
      { word: 'gullet', ipa: '/ˈgʌ.lɪt/', highlight: 'g + u → /g/' },
    ],
  },
  {
    id: 'exc',
    sound: 'Ngoại lệ /g/',
    condition: '3 từ kinh điển: get, begin, forget',
    examples: [
      { word: 'begin', ipa: '/bɪˈgɪn/', highlight: 'g + i nhưng vẫn /g/' },
      { word: 'forget', ipa: '/fəˈget/', highlight: 'g + e nhưng vẫn /g/' },
    ],
    note: 'Học thuộc bộ ba ngoại lệ get · begin · forget!',
  },
];

export const B95_MINDMAP: MindmapBranch321[] = [
  { id: '1', label: '1. Trọng âm', rule: 'Quy luật dấu hiệu [ive]', detail: '1 PA [t] trước [ive] → cách 1 âm ở [fu] (fugitive). 2 PA [ct] → ngay trước [ive] ở [duc] (seductive). Riêng [sive] luôn ngay trước.' },
  { id: '2', label: '2. Âm [u]', rule: '[u] ở quy luật đọc là /juː/', detail: 'Sau [u] chỉ có 1 PA [g] (không đứng sau r, l, tr, ch, j) → đọc /juː/.' },
  { id: '3', label: '3. Âm [g]', rule: '[g] + [i], [g] đọc là /dʒ/', detail: 'Theo sơ đồ phụ âm [g], đứng trước [i] nên [gi] đọc /dʒɪ/ thêm dấu huyền.' },
  { id: '4', label: '4. Âm [ive]', rule: '[ive] đọc là /ɪv/', detail: 'Đuôi [ive] không nhấn trọng âm luôn đọc gọn /ɪv/.' },
];

export const B95_PRACTICE_WORDS: WordItem321[] = [
  // Bảng từ 1 (20 từ — tất cả [u] + ≥2 PA → /ʌ/)
  { word: 'compulsive', ipa: '/kəmˈpʌl.sɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'conductive', ipa: '/kənˈdʌk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'conjunctive', ipa: '/kənˈdʒʌŋk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'constructive', ipa: '/kənˈstrʌk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'consumptive', ipa: '/kənˈsʌm.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[p] đọc lướt nhẹ /kənˈsʌm.tɪv/' },
  { word: 'convulsive', ipa: '/kənˈvʌl.sɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'deductive', ipa: '/dɪˈdʌk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'destructive', ipa: '/dɪˈstrʌk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'disjunctive', ipa: '/dɪsˈdʒʌŋk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'disruptive', ipa: '/dɪsˈrʌp.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'eruptive', ipa: '/ɪˈrʌp.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'impulsive', ipa: '/ɪmˈpʌl.sɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'gerundive', ipa: '/dʒɪˈrʌn.dɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[g]+e → /dʒ/; nd (2 PA) → nhấn [run]' },
  { word: 'inductive', ipa: '/ɪnˈdʌk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'instructive', ipa: '/ɪnˈstrʌk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'obstructive', ipa: '/əbˈstrʌk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'percussive', ipa: '/pəˈkʌ.sɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'productive', ipa: '/prəˈdʌk.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'presumptive', ipa: '/prɪˈzʌm.tɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)', note: '[s] giữa 2 NA → /z/' },
  { word: 'propulsive', ipa: '/prəˈpʌl.sɪv/', table: 1, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },

  // Bảng từ 2 (20 từ trộn cả /ʌ/, /uː/ và /juː/)
  { word: 'reductive', ipa: '/rɪˈdʌk.tɪv/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'repulsive', ipa: '/rɪˈpʌl.sɪv/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'seductive', ipa: '/sɪˈdʌk.tɪv/', table: 2, category: 'caret', categoryLabel: '/ʌ/ ([u] + ≥2 PA)' },
  { word: 'conducive', ipa: '/kənˈdjuːsɪv/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)', note: '[c]+i → /s/; [u]+1 PA → /juː/' },
  { word: 'abusive', ipa: '/əˈbjuː.sɪv/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)', note: 'Đuôi [sive] giữ /sɪv/!' },
  { word: 'putative', ipa: '/ˈpjuː.tə.tɪv/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)', note: '1 PA [t] trước [ive] → cách 1 âm ở [pu]' },
  { word: 'conclusive', ipa: '/kənˈkluː.sɪv/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [l] → /uː/' },
  { word: 'elusive', ipa: '/ɪˈluː.sɪv/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [l] → /uː/' },
  { word: 'delusive', ipa: '/dɪˈluː.sɪv/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'diffusive', ipa: '/dɪˈfjuː.sɪv/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'effusive', ipa: '/ɪˈfjuː.sɪv/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'inclusive', ipa: '/ɪnˈkluː.sɪv/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'exclusive', ipa: '/ɪksˈkluː.sɪv/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'fugitive', ipa: '/ˈfjuː.dʒɪ.tɪv/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)', highlight: true },
  { word: 'illusive', ipa: '/ɪˈluː.sɪv/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)' },
  { word: 'obtrusive', ipa: '/əbˈtruː.sɪv/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [tr] → /uː/' },
  { word: 'intrusive', ipa: '/ɪnˈtruː.sɪv/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Sau [tr] → /uː/' },
  { word: 'lucrative', ipa: '/ˈluː.krə.tɪv/', table: 2, category: 'uu', categoryLabel: '/uː/ (sau r, l, tr, ch, j)', note: 'Cụm [cr] + sau [l] → /uː/', highlight: true },
  { word: 'nutritive', ipa: '/ˈnjuː.trɪ.tɪv/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
  { word: 'punitive', ipa: '/ˈpjuː.nɪ.tɪv/', table: 2, category: 'juu', categoryLabel: '/juː/ (còn lại)' },
];

// =========================================================================
// CHẶNG 3 (Trang 325–327): BÀI 96 — community · frumenty ([ty])
// =========================================================================

export const B96_MINDMAP: MindmapBranch321[] = [
  { id: '1', label: '1. Trọng âm', rule: 'Quy luật dấu hiệu [ty]', detail: "Từ có [ty] ở cuối → trọng âm (') luôn cách [ty] 1 âm tiết (community → [mu], frumenty → [fru])." },
  { id: '2', label: '2. Âm [u]', rule: '[u] ở quy luật đọc là /juː/', detail: 'community có [u]+1 PA [n] → /juː/; còn frumenty có [u] sau [r] → /uː/.' },
  { id: '3', label: '3. Âm [o]', rule: '[o] không nhấn, đọc là /ə/', detail: 'Âm [co] đầu không nhấn đọc /kə/; [i, y] không nhấn đọc /i/ thêm dấu huyền.' },
  { id: '4', label: '4. Âm [c]', rule: '[c] đọc là /k/', detail: 'Đứng trước [o] nên [c] đọc là /k/ → /kəˈmjuː.nɪ.ti/.' },
];

export const B96_PRACTICE_WORDS: WordItem321[] = [
  // Bảng từ 1 (24 từ [ty])
  { word: 'impunity', ipa: '/ɪmˈpjuː.nɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'mutability', ipa: '/ˌmjuː.təˈbɪ.lɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/', note: 'Trọng âm phụ (,mjuː)' },
  { word: 'mutuality', ipa: '/ˌmjuː.tjʊˈæ.lɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/', note: 'Trọng âm phụ (,mjuː)' },
  { word: 'puberty', ipa: '/ˈpjuː.bə.ti/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'opportunity', ipa: '/ˌɒ.pəˈtjuː.nɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/', note: 'Phụ (,ɒ) · Chính (ˈtjuː)' },
  { word: 'unity', ipa: '/ˈjuː.nɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'culpability', ipa: '/ˌkʌl.pəˈbɪ.lɪ.ti/', table: 1, category: 'caret', categoryLabel: '/ʌ/', note: '[u]+lp (2 PA) → phụ (,kʌl)' },
  { word: 'functionality', ipa: '/ˌfʌŋk.ʃəˈnæ.lɪ.ti/', table: 1, category: 'caret', categoryLabel: '/ʌ/', note: 'Phụ (,fʌŋk) · Chính (ˈnæ)' },
  { word: 'gullibility', ipa: '/ˌgʌ.lɪˈbɪ.lɪ.ti/', table: 1, category: 'caret', categoryLabel: '/ʌ/', note: '[u]+ll (2 PA) → phụ (,gʌ)' },
  { word: 'multiplicity', ipa: '/ˌmʌl.tɪˈplɪ.sɪ.ti/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'profundity', ipa: '/prəˈfʌn.dɪ.ti/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'punctuality', ipa: '/ˌpʌŋk.tjʊˈæ.lɪ.ti/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'rotundity', ipa: '/rəʊˈtʌn.dɪ.ti/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'subjectivity', ipa: '/ˌsʌb.dʒekˈtɪ.vɪ.ti/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'subtlety', ipa: '/ˈsʌ.təl.ti/', table: 1, category: 'caret', categoryLabel: '/ʌ/', note: 'Chú ý chữ [b] CÂM → /ˈsʌ.təl.ti/', highlight: true },
  { word: 'crudity', ipa: '/ˈkruː.dɪ.ti/', table: 1, category: 'uu', categoryLabel: '/uː/', note: 'Sau [r] → /uː/' },
  { word: 'luminosity', ipa: '/ˌluː.mɪˈnɒ.sɪ.ti/', table: 1, category: 'uu', categoryLabel: '/uː/', note: 'Sau [l] → phụ (,luː)' },
  { word: 'importunity', ipa: '/ˌɪm.pɔːˈtjuː.nɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'nudity', ipa: '/ˈnjuː.dɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'credulity', ipa: '/krɪˈdjuː.lɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'usability', ipa: '/ˌjuː.zəˈbɪ.lɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/', note: '[s] giữa 2 NA → /z/' },
  { word: 'disunity', ipa: '/ˌdɪsˈjuː.nɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'immunity', ipa: '/ɪˈmjuː.nɪ.ti/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'salubrity', ipa: '/səˈluː.brɪ.ti/', table: 1, category: 'uu', categoryLabel: '/uː/', note: 'Sau [l] + [br] → /uː/', highlight: true },

  // Bảng từ 2 (8 từ ôn tập [sion/tion/xion])
  { word: 'expression', ipa: '/ɪkˈspre.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [ion]' },
  { word: 'extension', ipa: '/ɪkˈsten.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [ion]' },
  { word: 'flexion', ipa: '/ˈflek.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [ion]' },
  { word: 'impression', ipa: '/ɪmˈpre.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [ion]' },
  { word: 'objection', ipa: '/əbˈdʒek.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [ion]' },
  { word: 'infection', ipa: '/ɪnˈfek.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [ion]' },
  { word: 'ingestion', ipa: '/ɪnˈdʒes.tʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [ion]', note: '[stion] → /stʃən/' },
  { word: 'inflexion', ipa: '/ɪnˈflek.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [ion]' },
];

// =========================================================================
// CHẶNG 4 (Trang 328–330): BÀI 97 — industrial · diluvial ([ia, ien, io, iu])
// =========================================================================

export const B97_MINDMAP: MindmapBranch321[] = [
  { id: '1', label: '1. Trọng âm', rule: 'Quy luật dấu hiệu [ia]', detail: "Từ chứa [ia, ien, io, iu] → trọng âm (') nằm NGAY TRƯỚC nó (industrial → [du], diluvial → [lu])." },
  { id: '2', label: '2. Âm [u]', rule: '[u] + 2 phụ âm → /ʌ/', detail: 'industrial có [u]+str → /ʌ/; còn diluvial có [u] sau [l] + 1 PA [v] → /uː/.' },
  { id: '3', label: '3. Âm [ia]', rule: '[ia] không đứng sau [s, g, c, t]', detail: 'Đứng sau [r] và [v] (không thuộc s, g, c, t) → đọc tách 2 âm /i.ə/ (/tri.əl/, /vi.əl/).' },
  { id: '4', label: '4. Âm [s]', rule: '[s] giữ nguyên', detail: '[s] đứng trước phụ âm [t] nên giữ nguyên /s/ → /ɪnˈdʌs.tri.əl/.' },
];

export const B97_PRACTICE_WORDS: WordItem321[] = [
  // Bảng từ 1 (15 từ [ia] chứa [u])
  { word: 'peculiar', ipa: '/pɪˈkjuː.lɪ.ə/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'petunia', ipa: '/pəˈtjuː.nɪ.ə/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'Russia', ipa: '/ˈrʌ.ʃə/', table: 1, category: 'caret', categoryLabel: '/ʌ/', note: '[u]+ss (2 PA) → /ʌ/; PA+[s]+ia → /ʃə/' },
  { word: 'suppliant', ipa: '/ˈsʌp.lɪ.ənt/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'alluvia', ipa: '/əˈluː.vɪ.ə/', table: 1, category: 'uu', categoryLabel: '/uː/', note: 'Sau [l] → /uː/' },
  { word: 'alluvial', ipa: '/əˈluː.vɪ.əl/', table: 1, category: 'uu', categoryLabel: '/uː/' },
  { word: 'crucial', ipa: '/ˈkruː.ʃəl/', table: 1, category: 'uu', categoryLabel: '/uː/', note: 'Sau [r] → /uː/; [c]+ia → /ʃ/', highlight: true },
  { word: 'effluvia', ipa: '/ɪˈfluː.vɪ.ə/', table: 1, category: 'uu', categoryLabel: '/uː/' },
  { word: 'fluvial', ipa: '/ˈfluː.vɪ.əl/', table: 1, category: 'uu', categoryLabel: '/uː/' },
  { word: 'fustian', ipa: '/ˈfʌs.tʃən/', table: 1, category: 'caret', categoryLabel: '/ʌ/', note: '[stian] → /stʃən/' },
  { word: 'industrial', ipa: '/ɪnˈdʌs.trɪ.əl/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'prussia', ipa: '/ˈprʌ.ʃə/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'enthusiast', ipa: '/ɪnˈθjuː.zɪ.æst/', table: 1, category: 'juu', categoryLabel: '/juː/', note: '[s] giữa 2 NA → /z/' },
  { word: 'lilliputian', ipa: '/ˌlɪ.lɪˈpjuː.ʃən/', table: 1, category: 'juu', categoryLabel: '/juː/', note: '[t]+ia → /ʃ/' },
  { word: 'enthusiastic', ipa: '/ɪnˌθjuː.zɪˈæs.tɪk/', table: 1, category: 'juu', categoryLabel: '/juː/', note: 'Đuôi [ic] kéo trọng âm chính về [æs], phụ (,θjuː)', highlight: true },

  // Bảng từ 2 (20 từ ôn [ion/ial/ian/ia])
  { word: 'perception', ipa: '/pəˈsep.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'obsession', ipa: '/əbˈse.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'oppression', ipa: '/əˈpre.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'pension', ipa: '/ˈpen.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'rebellion', ipa: '/rɪˈbe.lɪ.ən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'perfection', ipa: '/pəˈfek.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'possession', ipa: '/pəˈze.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'precession', ipa: '/prɪˈse.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'receptionist', ipa: '/rɪˈsep.ʃə.nɪst/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'redemption', ipa: '/rɪˈdem.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'reflection', ipa: '/rɪˈflek.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'recession', ipa: '/rɪˈse.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'regression', ipa: '/rɪˈgre.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'rejection', ipa: '/rɪˈdʒek.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'repression', ipa: '/rɪˈpre.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'retention', ipa: '/rɪˈten.ʃən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'medial', ipa: '/ˈmiː.dɪ.əl/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'median', ipa: '/ˈmiː.dɪ.ən/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'mediating', ipa: '/ˈmiː.dɪ.eɪ.tɪŋ/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
  { word: 'Slovenia', ipa: '/sləʊˈviː.nɪ.ə/', table: 2, category: 'review', categoryLabel: 'Ôn [io / ia]' },
];

// =========================================================================
// CHẶNG 5 (Trang 331–333): BÀI 98 — pronunciation ([io], phụ âm [c])
// =========================================================================

export const B98_CONSONANT_C_BRANCHES: BranchRule321[] = [
  {
    id: 'sh',
    sound: '/ʃ/',
    condition: '[c] + [ia, ie, io]',
    examples: [
      { word: 'crucial', ipa: '/ˈkruː.ʃəl/', highlight: 'c + ia → /ʃ/' },
      { word: 'special', ipa: '/ˈspe.ʃəl/', highlight: 'c + ia → /ʃ/' },
    ],
    note: 'NGOẠI LỆ QUAN TRỌNG: Trong "pronunciation", dù [c] đứng trước [ia] nhưng [c] VẪN đọc là /s/ (/prəˌnʌn.siˈeɪ.ʃən/)!',
  },
  {
    id: 's',
    sound: '/s/',
    condition: '[c] + [e, i, y]',
    examples: [
      { word: 'pronunciation', ipa: '/prəˌnʌn.siˈeɪ.ʃən/', highlight: 'Ngoại lệ c + ia → /s/' },
      { word: 'elucidation', ipa: '/ɪˌluː.sɪˈdeɪ.ʃən/', highlight: 'c + i → /s/' },
    ],
  },
  {
    id: 'k',
    sound: '/k/',
    condition: 'Trường hợp còn lại',
    examples: [
      { word: 'communication', ipa: '/kəˌmjuː.nɪˈkeɪ.ʃən/', highlight: 'c + o/a → /k/' },
      { word: 'execution', ipa: '/ˌek.sɪˈkjuː.ʃən/', highlight: 'c + u → /k/' },
    ],
  },
  {
    id: 'ch',
    sound: '/tʃ/',
    condition: 'Một số từ gốc Ý',
    examples: [
      { word: 'cello', ipa: '/ˈtʃe.ləʊ/', highlight: 'gốc Ý' },
      { word: 'cappuccino', ipa: '/ˌkæ.pʊˈtʃiː.nəʊ/', highlight: 'gốc Ý' },
    ],
  },
];

export const B98_MINDMAP: MindmapBranch321[] = [
  { id: '1', label: '1. Trọng âm chính', rule: 'Quy luật dấu hiệu [io]', detail: "Đuôi [io] kéo trọng âm chính (') vào [a] ngay trước [tion] → /ˈeɪ.ʃən/." },
  { id: '2', label: '2. Trọng âm phụ', rule: '[u] - cách trọng âm chính 1 âm', detail: "Lùi cách âm chính [a] 1 âm tiết → trọng âm phụ (,) rơi vào [nun]." },
  { id: '3', label: '3. Âm [a]', rule: '[a] + 1 phụ âm (trừ R) + [io]', detail: '[a] + t + io nên [a] đọc /eɪ/ → [ation] đọc /ˈeɪ.ʃən/.' },
  { id: '4', label: '4. Âm [u]', rule: '[u] + 2 phụ âm → /ʌ/', detail: '[u] đứng trước 2 PA [nc] nên đọc /ʌ/ → [nun] đọc /ˌnʌn/. Riêng [c] là ngoại lệ đọc /s/!' },
];

export const B98_PRACTICE_WORDS: WordItem321[] = [
  // Bảng từ 1 (15 từ dài)
  { word: 'communication', ipa: '/kəˌmjuː.nɪˈkeɪ.ʃən/', table: 1, category: 'juu', categoryLabel: '[u] → /juː/', note: 'Phụ (,mjuː) · Chính (ˈkeɪ)' },
  { word: 'absolution', ipa: '/ˌæb.səˈluː.ʃən/', table: 1, category: 'uu', categoryLabel: '[u] → /uː/', note: 'Sau [l] → chính (ˈluː)' },
  { word: 'accumulation', ipa: '/əˌkjuː.mjʊˈleɪ.ʃən/', table: 1, category: 'juu', categoryLabel: '[u] → /juː/', note: 'Phụ (,kjuː) · Chính (ˈleɪ)' },
  { word: 'attribution', ipa: '/ˌæ.trɪˈbjuː.ʃən/', table: 1, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'constitution', ipa: '/ˌkɒn.stɪˈtjuː.ʃən/', table: 1, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'constitutional', ipa: '/ˌkɒn.stɪˈtjuː.ʃə.nl/', table: 1, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'crucifixion', ipa: '/ˌkruː.sɪˈfɪk.ʃən/', table: 1, category: 'uu', categoryLabel: '[u] → /uː/', note: 'Sau [r] → phụ (,kruː)' },
  { word: 'contribution', ipa: '/ˌkɒn.trɪˈbjuː.ʃən/', table: 1, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'convolution', ipa: '/ˌkɒn.vəˈluː.ʃən/', table: 1, category: 'uu', categoryLabel: '[u] → /uː/' },
  { word: 'devolution', ipa: '/ˌde.vəˈluː.ʃən/', table: 1, category: 'uu', categoryLabel: '[u] → /uː/' },
  { word: 'disillusion', ipa: '/ˌdɪ.sɪˈluː.ʒən/', table: 1, category: 'uu', categoryLabel: '[u] → /uː/', note: 'NA + [s] + io → /ʒən/', highlight: true },
  { word: 'destitution', ipa: '/ˌdes.tɪˈtjuː.ʃən/', table: 1, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'diminution', ipa: '/ˌdɪ.mɪˈnjuː.ʃən/', table: 1, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'dissolution', ipa: '/ˌdɪ.səˈluː.ʃən/', table: 1, category: 'uu', categoryLabel: '[u] → /uː/' },
  { word: 'distribution', ipa: '/ˌdɪs.trɪˈbjuː.ʃən/', table: 1, category: 'juu', categoryLabel: '[u] → /juː/' },

  // Bảng từ 2 (15 từ dài)
  { word: 'institution', ipa: '/ˌɪns.tɪˈtjuː.ʃən/', table: 2, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'duplication', ipa: '/ˌdjuː.plɪˈkeɪ.ʃən/', table: 2, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'fumigation', ipa: '/ˌfjuː.mɪˈgeɪ.ʃən/', table: 2, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'elucidation', ipa: '/ɪˌluː.sɪˈdeɪ.ʃən/', table: 2, category: 'uu', categoryLabel: '[u] → /uː/' },
  { word: 'elocution', ipa: '/ˌe.ləˈkjuː.ʃən/', table: 2, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'evolution', ipa: '/ˌiː.vəˈluː.ʃən/', table: 2, category: 'uu', categoryLabel: '[u] → /uː/' },
  { word: 'involution', ipa: '/ˌɪn.vəˈluː.ʃən/', table: 2, category: 'uu', categoryLabel: '[u] → /uː/' },
  { word: 'execution', ipa: '/ˌek.sɪˈkjuː.ʃən/', table: 2, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'revolution', ipa: '/ˌre.vəˈluː.ʃən/', table: 2, category: 'uu', categoryLabel: '[u] → /uː/' },
  { word: 'lubrication', ipa: '/ˌluː.brɪˈkeɪ.ʃən/', table: 2, category: 'uu', categoryLabel: '[u] → /uː/' },
  { word: 'rumination', ipa: '/ˌruː.mɪˈneɪ.ʃən/', table: 2, category: 'uu', categoryLabel: '[u] → /uː/' },
  { word: 'substitution', ipa: '/ˌsʌb.stɪˈtjuː.ʃən/', table: 2, category: 'juu', categoryLabel: '[u] → /juː/', note: 'Có cả 2 âm [u]: phụ (,sʌb) /ʌ/ & chính (ˈtjuː) /juː/', highlight: true },
  { word: 'prostitution', ipa: '/ˌprɒ.stɪˈtjuː.ʃən/', table: 2, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'prosecution', ipa: '/ˌprɒ.sɪˈkjuː.ʃən/', table: 2, category: 'juu', categoryLabel: '[u] → /juː/' },
  { word: 'resolution', ipa: '/ˌre.zəˈluː.ʃən/', table: 2, category: 'uu', categoryLabel: '[u] → /uː/', note: '[s] giữa 2 NA → /z/' },
];

// =========================================================================
// CHẶNG 6 (Trang 334–336): BÀI 99 — resuming · resulting ([re] & [s])
// =========================================================================

export const B99_CONSONANT_S_BRANCHES: BranchRule321[] = [
  {
    id: 'sh',
    sound: '/ʃ/',
    condition: 'Phụ âm + [s] + [u, ia, io]',
    examples: [
      { word: 'obsessive', ipa: '/əbˈse.sɪv/', highlight: 'so sánh: repulsion → /ʃ/' },
      { word: 'expression', ipa: '/ɪkˈspre.ʃən/', highlight: 'ss + io → /ʃ/' },
    ],
  },
  {
    id: 'zh',
    sound: '/ʒ/',
    condition: 'Nguyên âm + [s] + [u, ia, io]',
    examples: [
      { word: 'disillusion', ipa: '/ˌdɪ.sɪˈluː.ʒən/', highlight: 'u + s + io → /ʒ/' },
      { word: 'usual', ipa: '/ˈjuː.ʒʊ.əl/', highlight: 'u + s + u → /ʒ/' },
    ],
  },
  {
    id: 'z',
    sound: '/z/',
    condition: '[s] ở giữa 2 nguyên âm',
    examples: [
      { word: 'resuming', ipa: '/rɪˈzjuː.mɪŋ/', highlight: 'e + s + u → /z/' },
      { word: 'resulting', ipa: '/rɪˈzʌl.tɪŋ/', highlight: 'e + s + u → /z/' },
    ],
    note: 'Cả resuming và resulting đều có [s] nằm giữa e và u nhưng [u] nhấn trọng âm nên [s] vào nhánh (3) → /z/!',
  },
  {
    id: 's',
    sound: '/s/',
    condition: 'Trường hợp còn lại',
    examples: [
      { word: 'repulse', ipa: '/rɪˈpʌls/', highlight: 'l + s → /s/' },
      { word: 'recluse', ipa: '/rɪˈkluːs/', highlight: 'giữ /s/' },
    ],
  },
];

export const B99_MINDMAP: MindmapBranch321[] = [
  { id: '1', label: '1. Trọng âm', rule: '[re - ing], trọng âm ở âm (2)', detail: 'Từ 2 âm tiết có [re] đầu hoặc 3 âm tiết [re]+NA+[ing] → trọng âm rơi vào âm thứ 2.' },
  { id: '2', label: '2. Âm [u]', rule: '[u] ở quy luật đọc là /juː/', detail: 'resuming có [u]+1 PA [m] → /juː/; còn resulting có [u]+2 PA [lt] → /ʌ/.' },
  { id: '3', label: '3. Âm [s]', rule: '[s] ở giữa 2 nguyên âm → /z/', detail: 'e + [s] + u → /z/ nên đọc /rɪˈzjuː.mɪŋ/ và /rɪˈzʌl.tɪŋ/.' },
  { id: '4', label: '4. Âm [r, m]', rule: 'Phụ âm [r, m] giữ nguyên', detail: 'Tiền tố [re] không nhấn đọc /rɪ/ thêm dấu huyền.' },
];

export const B99_PRACTICE_WORDS: WordItem321[] = [
  // Bảng từ 1 (28 từ tiền tố [re])
  { word: 'rebuff', ipa: '/rɪˈbʌf/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'rebuffing', ipa: '/rɪˈbʌ.fɪŋ/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'rebutting', ipa: '/rɪˈbʌ.tɪŋ/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'refunding', ipa: '/riːˈfʌn.dɪŋ/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'replug', ipa: '/riˈplʌg/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'replugging', ipa: '/riˈplʌgɪŋ/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'repulse', ipa: '/rɪˈpʌls/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'repulsing', ipa: '/rɪˈpʌlsɪŋ/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'result', ipa: '/rɪˈzʌlt/', table: 1, category: 'caret', categoryLabel: '/ʌ/', note: '[s] giữa 2 NA → /z/' },
  { word: 'resulting', ipa: '/rɪˈzʌl.tɪŋ/', table: 1, category: 'caret', categoryLabel: '/ʌ/' },
  { word: 'rebuke', ipa: '/rɪˈbjuːk/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'rebuking', ipa: '/rɪˈbjuːkɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'recluse', ipa: '/rɪˈkluːs/', table: 1, category: 'uu', categoryLabel: '/uː/', note: 'Sau [l] → /uː/' },
  { word: 'recruit', ipa: '/rɪˈkruːt/', table: 1, category: 'uu', categoryLabel: '/uː/', note: 'Sau [r] → /uː/' },
  { word: 'recruiting', ipa: '/rɪˈkruːtɪŋ/', table: 1, category: 'uu', categoryLabel: '/uː/' },
  { word: 'reduce', ipa: '/rɪˈdjuːs/', table: 1, category: 'juu', categoryLabel: '/juː/', note: '[c]+e → /s/' },
  { word: 'reducing', ipa: '/rɪˈdjuːsɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'refuse', ipa: '/rɪˈfjuːz/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'refusing', ipa: '/rɪˈfjuːzɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'refuting', ipa: '/rɪˈfjuːtɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'repute', ipa: '/rɪˈpjuːt/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'resume', ipa: '/rɪˈzjuːm/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'resuming', ipa: '/rɪˈzjuːmɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'retune', ipa: '/rɪˈtjuːn/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'retuning', ipa: '/rɪˈtjuːnɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'reuse', ipa: '/riːˈjuːz/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'reusing', ipa: '/riːˈjuːzɪŋ/', table: 1, category: 'juu', categoryLabel: '/juː/' },
  { word: 'refuge', ipa: '/ˈre.fjuːdʒ/', table: 1, category: 'juu', categoryLabel: 'Ngoại lệ nhấn âm 1', note: 'In đỏ trong sách: Ngoại lệ nhấn âm 1 /ˈre.fjuːdʒ/!', highlight: true },

  // Bảng từ 2 (9 từ ôn tập [ic/ical])
  { word: 'impractical', ipa: '/ɪmˈpræk.tɪ.kəl/', table: 2, category: 'review', categoryLabel: 'Ôn [ic / ical]' },
  { word: 'mathematical', ipa: '/ˌmæ.θɪˈmæ.tɪ.kəl/', table: 2, category: 'review', categoryLabel: 'Ôn [ic / ical]' },
  { word: 'magmatic', ipa: '/mægˈmæ.tɪk/', table: 2, category: 'review', categoryLabel: 'Ôn [ic / ical]' },
  { word: 'syntactical', ipa: '/sɪnˈtæk.tɪ.kəl/', table: 2, category: 'review', categoryLabel: 'Ôn [ic / ical]' },
  { word: 'panoramic', ipa: '/ˌpæ.nəˈræ.mɪk/', table: 2, category: 'review', categoryLabel: 'Ôn [ic / ical]' },
  { word: 'pragmatic', ipa: '/prægˈmæ.tɪk/', table: 2, category: 'review', categoryLabel: 'Ôn [ic / ical]' },
  { word: 'chromatic', ipa: '/krəʊˈmæ.tɪk/', table: 2, category: 'review', categoryLabel: 'Ôn [ic / ical]' },
  { word: 'gigantic', ipa: '/dʒaɪˈgæn.tɪk/', table: 2, category: 'review', categoryLabel: 'Ôn [ic / ical]' },
  { word: 'mechanical', ipa: '/mɪˈkæ.nɪ.kəl/', table: 2, category: 'review', categoryLabel: 'Ôn [ic / ical]' },
];

// =========================================================================
// CHẶNG 7 (Trang 337–339): BÀI 100 — budget · cruet ([et] & 3 ngoại lệ)
// =========================================================================

export const B100_MINDMAP: MindmapBranch321[] = [
  { id: '1', label: '1. Trọng âm', rule: '[et] - từ có 2 âm tiết', detail: "Từ 2 âm tiết có [et] ở cuối → trọng âm (') ở âm tiết ĐẦU TIÊN (trừ 3 ngoại lệ: forget, regret, duet)." },
  { id: '2', label: '2. Âm [u]', rule: '[u] + 2 phụ âm → /ʌ/', detail: 'budget có [u]+dg (2 PA) → /ʌ/; còn cruet có [u] sau [r] + nguyên âm [e] → /uː/.' },
  { id: '3', label: '3. Âm [g]', rule: '[g] + [e], [g] đọc là /dʒ/', detail: '[dget] phiên âm /ddʒɪt/, hai âm /dd/ giống nhau gộp lấy 1 âm /d/ → /ˈbʌ.dʒɪt/.' },
  { id: '4', label: '4. Âm [e]', rule: '[e] không nhấn, đọc là /ɪ/', detail: 'Đuôi [et] không nhấn thường đọc gọn /ɪt/ (hoặc /ət/ trong claret).' },
];

export const B100_EXCEPTIONS = [
  { word: 'forget', ipa: '/fəˈget/', note: 'Ngoại lệ [et] nhấn âm 2 · [g]+e vẫn đọc /g/' },
  { word: 'regret', ipa: '/rɪˈgret/', note: 'Tiền tố [re] kéo trọng âm sang âm 2' },
  { word: 'duet', ipa: '/djuˈet/', note: 'Ngoại lệ [et] nhấn âm 2' },
];

export const B100_PRACTICE_WORDS: WordItem321[] = [
  // Bảng từ 1 (20 từ [u] + [et])
  { word: 'bucket', ipa: '/ˈbʌ.kɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'sunset', ipa: '/ˈsʌn.set/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'strumpet', ipa: '/ˈstrʌm.pɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'dulcet', ipa: '/ˈdʌl.sɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]', note: '[c]+e → /s/' },
  { word: 'budget', ipa: '/ˈbʌ.dʒɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]', note: '[dge] → /dʒ/' },
  { word: 'buffet', ipa: '/ˈbʌ.fɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]', note: 'Nghĩa "đánh mạnh" đọc /ˈbʌ.fɪt/' },
  { word: 'bullet', ipa: '/ˈbʊ.lɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]', note: 'Lưu ý đặc biệt: [u] đọc /ʊ/ (/ˈbʊ.lɪt/)!', highlight: true },
  { word: 'gullet', ipa: '/ˈgʌ.lɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'crumpet', ipa: '/ˈkrʌm.pɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'cutlet', ipa: '/ˈkʌt.lɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'junket', ipa: '/ˈdʒʌŋ.kɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]', note: '[n] trước [k] → /ŋ/' },
  { word: 'punnet', ipa: '/ˈpʌ.nɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'musket', ipa: '/ˈmʌs.kɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'mullet', ipa: '/ˈmʌ.lɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'nugget', ipa: '/ˈnʌ.gɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]', note: '[gg] giữ nguyên âm /g/', highlight: true },
  { word: 'plummet', ipa: '/ˈplʌ.mɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'puppet', ipa: '/ˈpʌ.pɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'russet', ipa: '/ˈrʌ.sɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'trumpet', ipa: '/ˈtrʌm.pɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },
  { word: 'turret', ipa: '/ˈtʌ.rɪt/', table: 1, category: 'u-et', categoryLabel: '[u] + ... + [et]' },

  // Bảng từ 2 (20 từ ôn [a] → /æ/ + [et])
  { word: 'casket', ipa: '/ˈkæs.kɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'claret', ipa: '/ˈklæ.rət/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'gasket', ipa: '/ˈgæs.kɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'bracket', ipa: '/ˈbræ.kɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'anklet', ipa: '/ˈæŋ.klɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'asset', ipa: '/ˈæ.set/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'basket', ipa: '/ˈbæs.kɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'blanket', ipa: '/ˈblæŋ.kɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'dragnet', ipa: '/ˈdræg.net/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'jacket', ipa: '/ˈdʒæ.kɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'facet', ipa: '/ˈfæ.sɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]', note: '[c]+e → /s/' },
  { word: 'hamlet', ipa: '/ˈhæm.lɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'magnet', ipa: '/ˈmæg.nɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'racket', ipa: '/ˈræ.kɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'gadget', ipa: '/ˈgæ.dʒɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]', note: '[dge] → /dʒ/' },
  { word: 'lancet', ipa: '/ˈlæn.sɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'packet', ipa: '/ˈpæ.kɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'pallet', ipa: '/ˈpæ.lɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'planet', ipa: '/ˈplæ.nɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
  { word: 'tablet', ipa: '/ˈtæ.blɪt/', table: 2, category: 'a-et', categoryLabel: 'Ôn [a]→/æ/ + [et]' },
];

// =========================================================================
// CHẶNG 8 (Trang 340–341): BÀI 101 — compute · conclude ([u]+1 PA+[e]) + QUIZ
// =========================================================================

export const B101_MINDMAP: MindmapBranch321[] = [
  { id: '1', label: '1. Trọng âm', rule: '[u] + 1 phụ âm (trừ l, r) + [e]', detail: 'Từ 2 âm tiết có [u]+1 PA (trừ l, r)+[e] ở cuối → trọng âm ở âm tiết thứ 2 (compute, conclude).' },
  { id: '2', label: '2. Âm [u]', rule: '[u] ở quy luật đọc là /juː/', detail: 'compute có [u] sau [p] → /juː/; còn conclude có [u] sau [l] → /uː/.' },
  { id: '3', label: '3. Âm [c]', rule: '[c] ở quy luật đọc là /k/', detail: 'Đứng trước [o] nên [c] đọc /k/.' },
  { id: '4', label: '4. Âm [o]', rule: '[o] không nhấn, đọc là /ə/', detail: 'Âm [com / con] đầu không nhấn đọc nhẹ /kəm/ hoặc /kən/.' },
];

export const B101_ULE_WORDS: { word: string; ipa: string; note?: string }[] = [
  { word: 'ampule', ipa: '/ˈæm.pjuːl/' },
  { word: 'ferrule', ipa: '/ˈfe.ruːl/', note: 'Sau [r] → /uː/' },
  { word: 'globule', ipa: '/ˈglɒ.bjuːl/' },
  { word: 'module', ipa: '/ˈmɒ.djuːl/' },
  { word: 'granule', ipa: '/ˈgræ.njuːl/' },
  { word: 'nodule', ipa: '/ˈnɒ.djuːl/' },
  { word: 'prelude', ipa: '/ˈpre.ljuːd/', note: 'Đuôi [ude] nhưng nhấn âm 1' },
  { word: 'schedule', ipa: '/ˈske.djuːl/', note: 'Anh–Anh /ˈʃe.djuːl/ hoặc /ˈske.djuːl/' },
];

export const B101_EXCEPTIONS: { word: string; ipa: string; note?: string }[] = [
  { word: 'tribute', ipa: '/ˈtrɪ.bjuːt/' },
  { word: 'commune', ipa: '/ˈkɒ.mjuːn/' },
  { word: 'costume', ipa: '/ˈkɒs.tjuːm/' },
  { word: 'tribune', ipa: '/ˈtrɪ.bjuːn/' },
  { word: 'deluge', ipa: '/ˈde.ljuːdʒ/' },
  { word: 'neptune', ipa: '/ˈnep.tjuːn/' },
  { word: 'statute', ipa: '/ˈstæ.tjuːt/' },
  { word: 'produce', ipa: '/ˈprɒ.djuːs/', note: 'Danh từ "nông sản" nhấn âm 1' },
  { word: 'minute', ipa: '/ˈmɪ.nət/', note: 'Danh từ "phút" → [u] đọc /ə/ hoặc /ɪ/' },
  { word: 'volume', ipa: '/ˈvɒ.ljʊm/' },
  { word: 'lettuce', ipa: '/ˈle.tɪs/', note: '[u] đọc /ɪ/ cực hay thi!' },
  { word: 'refuge', ipa: '/ˈre.fjuːdʒ/' },
];

export const P321_341_RAPID_QUIZ: RapidQuiz321[] = [
  {
    word: 'fugitive',
    ipa: '/ˈfjuː.dʒɪ.tɪv/',
    prompt: 'Trong từ "fugitive" (Bài 95), trọng âm rơi ở đâu và [g] đọc thế nào?',
    options: ['Nhấn âm 1 [fu] · [g]→/dʒ/', 'Nhấn âm 2 [gi] · [g]→/g/', 'Nhấn âm 1 [fu] · [g]→/g/'],
    correct: 'Nhấn âm 1 [fu] · [g]→/dʒ/',
    explanation: 'Trước [ive] chỉ có 1 PA [t] → trọng âm cách 1 âm ở [fu] (/ˈfjuː/); [g] đứng trước [i] đọc /dʒ/.',
  },
  {
    word: 'frumenty',
    ipa: '/ˈfruː.mən.ti/',
    prompt: 'So với "community" (/kəˈmjuː.nɪ.ti/), nguyên âm [u] trong "frumenty" đọc là gì?',
    options: ['/uː/ (vì đứng sau [r])', '/juː/ (vì có 1 PA [m])', '/ʌ/ (vì có 2 PA)'],
    correct: '/uː/ (vì đứng sau [r])',
    explanation: 'Đuôi [ty] kéo trọng âm cách 1 âm về [fru]; vì [u] đứng sau [r] nên bỏ /j/ và đọc /uː/.',
  },
  {
    word: 'industrial',
    ipa: '/ɪnˈdʌs.trɪ.əl/',
    prompt: 'Vì sao cụm [ia] trong "industrial" đọc tách thành /ɪ.ə/ chứ không gộp thành /ə/?',
    options: ['Vì [ia] không đứng sau [s, g, c, t]', 'Vì [ia] nhấn trọng âm', 'Vì có tiền tố [in]'],
    correct: 'Vì [ia] không đứng sau [s, g, c, t]',
    explanation: 'Trước [ia] là phụ âm [r] (không thuộc nhóm [s, g, c, t]) nên [ia] đọc tách 2 âm /ɪ.ə/.',
  },
  {
    word: 'pronunciation',
    ipa: '/prəˌnʌn.siˈeɪ.ʃən/',
    prompt: 'Điểm ngoại lệ nổi tiếng nhất của từ "pronunciation" (Trang 332) là gì?',
    options: ['[c] trước [ia] vẫn đọc /s/ (không đọc /ʃ/)', 'Trọng âm chính rơi vào [nun]', '[u] đọc thành /juː/'],
    correct: '[c] trước [ia] vẫn đọc /s/ (không đọc /ʃ/)',
    explanation: 'Thông thường [c]+[ia] đọc /ʃ/ (như crucial), nhưng riêng "pronunciation" là ngoại lệ giữ nguyên /s/.',
  },
  {
    word: 'resuming',
    ipa: '/rɪˈzjuː.mɪŋ/',
    prompt: 'Trong "resuming", trọng âm và phụ âm [s] đọc như thế nào?',
    options: ['Nhấn âm 2 [su] · [s]→/z/', 'Nhấn âm 1 [re] · [s]→/s/', 'Nhấn âm 2 [su] · [s]→/ʃ/'],
    correct: 'Nhấn âm 2 [su] · [s]→/z/',
    explanation: 'Từ 3 âm tiết [re]+NA+[ing] nhấn âm 2; [s] đứng giữa 2 nguyên âm e–u đọc /z/; [u]+1 PA đọc /juː/.',
  },
  {
    word: 'budget',
    ipa: '/ˈbʌ.dʒɪt/',
    prompt: 'Từ 2 âm tiết có đuôi [et] như "budget" nhấn âm nào? Từ nào sau đây là NGOẠI LỆ nhấn âm 2?',
    options: ['Nhấn âm 1 · Ngoại lệ: forget, regret, duet', 'Nhấn âm 2 · Ngoại lệ: bucket, puppet', 'Nhấn âm 1 · Ngoại lệ: cruet, tablet'],
    correct: 'Nhấn âm 1 · Ngoại lệ: forget, regret, duet',
    explanation: 'Từ 2 âm tiết đuôi [et] nhấn âm 1 (budget, cruet, bucket…), trừ bộ ba ngoại lệ forget, regret, duet.',
  },
  {
    word: 'conclude',
    ipa: '/kənˈkluːd/',
    prompt: 'Theo Bài 101, từ 2 âm tiết có [u]+1 PA (trừ l, r)+[e] như "conclude" nhấn âm mấy và [u] đọc gì?',
    options: ['Nhấn âm 2 [clu] · [u]→/uː/ (sau [l])', 'Nhấn âm 1 [con] · [u]→/juː/', 'Nhấn âm 2 [clu] · [u]→/ʌ/'],
    correct: 'Nhấn âm 2 [clu] · [u]→/uː/ (sau [l])',
    explanation: 'Từ 2 âm tiết đuôi [u]+1 PA (trừ l, r)+[e] nhấn âm 2; vì [u] đứng sau [l] nên đọc /uː/ (/kənˈkluːd/).',
  },
  {
    word: 'module',
    ipa: '/ˈmɒ.djuːl/',
    prompt: 'Vì sao "module, granule, schedule" (Trang 341) nhấn âm 1 chứ không nhấn âm 2 như "compute"?',
    options: ['Vì kết thúc bằng [ule] (phụ âm l)', 'Vì có 2 phụ âm trước [u]', 'Vì là từ có [o]'],
    correct: 'Vì kết thúc bằng [ule] (phụ âm l)',
    explanation: 'Quy luật Bài 101 trừ [l, r]: các từ kết thúc bằng [ule] (module, ampule, granule, nodule, schedule…) nhấn âm thứ nhất!',
  },
];
