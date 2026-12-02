export interface PracticeWord411 {
  word: string;
  ipa: string;
  sound: string;
  stressHint: string;
  table: 1 | 2 | 3;
  highlightNote?: string;
}

export interface MindmapNode411 {
  step: number;
  label: string;
  rule: string;
  detail: string;
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface BranchItem411 {
  id: string;
  sound: string;
  title: string;
  condition: string;
  formula: string;
  examples: { word: string; ipa: string; note?: string }[];
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface ExceptionWord411 {
  word: string;
  ipa: string;
  note: string;
}

export interface QuizQuestion411 {
  word: string;
  ipa: string;
  prompt: string;
  options: string[];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 411–412 · BÀI 123 TIẾP & TH (SƠ ĐỒ [g] & ĐUÔI [ent])
// =========================================================================

export const B123_CONSONANT_G_BRANCHES: BranchItem411[] = [
  {
    id: 'g-dz',
    sound: '/dʒ/',
    title: 'Nhánh 1 · Đọc là /dʒ/',
    condition: 'Khi [g] đứng ngay trước [e, i, y]',
    formula: '[g] + [e, i, y] → /dʒ/',
    examples: [
      { word: 'detergent', ipa: '/dɪˈtɜː.dʒənt/', note: '[g]+[e] → [gent] /dʒənt/' },
      { word: 'divergent', ipa: '/daɪˈvɜː.dʒənt/', note: '[g]+[e] → /dʒ/' },
      { word: 'regiment', ipa: '/ˈre.dʒɪ.mənt/', note: '[g]+[i] → /dʒ/' },
    ],
    tone: 'rose',
  },
  {
    id: 'g-hard',
    sound: '/ɡ/',
    title: 'Nhánh 2 · Giữ nguyên /ɡ/',
    condition: 'Tất cả các trường hợp còn lại (trước a, o, u, phụ âm, cuối từ)',
    formula: '[g] + [a, o, u, PA] → /ɡ/',
    examples: [
      { word: 'negligent', ipa: '/ˈneɡ.lɪ.dʒənt/', note: '[g] trước [l]→/ɡ/; [g] trước [e]→/dʒ/' },
      { word: 'regular', ipa: '/ˈre.ɡjʊ.lə/', note: '[g]+[u] → /ɡ/' },
      { word: 'disgorge', ipa: '/dɪsˈɡɔːdʒ/', note: '[g] đầu→/ɡ/; [ge] cuối→/dʒ/' },
    ],
    tone: 'amber',
  },
  {
    id: 'g-exc',
    sound: 'Ngoại lệ',
    title: 'Nhánh 3 · Ngoại lệ [g]+[e, i] vẫn đọc /ɡ/',
    condition: 'Các từ gốc Germanic quen thuộc dù đi với [e, i] vẫn giữ /ɡ/',
    formula: 'get · begin · forget → giữ /ɡ/',
    examples: [
      { word: 'get', ipa: '/ɡet/', note: '[g]+[e] ngoại lệ đọc /ɡ/' },
      { word: 'begin', ipa: '/bɪˈɡɪn/', note: '[g]+[i] ngoại lệ đọc /ɡ/' },
      { word: 'forget', ipa: '/fəˈɡet/', note: '[g]+[e] ngoại lệ đọc /ɡ/' },
    ],
    tone: 'emerald',
  },
];

export const B123_MINDMAP: MindmapNode411[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: 'Dấu hiệu trọng âm [ent]',
    detail: 'Trước [ent] có 2 phụ âm [rg] → trọng âm rơi ngay trước [ent] là âm [ter].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [er]',
    rule: '[er] + phụ âm (trừ R)',
    detail: 'Sau [er] là phụ âm [g] (khác R) → cả [er] đọc /ɜː/ (khác deterrent có [rr] đọc /e/).',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [g]',
    rule: '[g] + [e], [g] đọc là /dʒ/',
    detail: '[g] đứng trước [e] → đọc /dʒ/, ghép đuôi [gent] đọc /dʒənt/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [t]',
    rule: '[t] thuộc trường hợp giữ nguyên',
    detail: '[de] không nhấn đọc /dɪ/ (huyền) + /ˈtɜː/ + /dʒənt/ → /dɪˈtɜː.dʒənt/.',
    tone: 'indigo',
  },
];

export const B123_PRACTICE_WORDS: PracticeWord411[] = [
  // Bảng ① (Trang 412 · 20 từ đuôi [ent])
  { word: 'element', ipa: '/ˈe.lɪ.mənt/', sound: '/e/', stressHint: '1 PA [m] trước [ent] → cách 1 âm nhấn [e]', table: 1 },
  { word: 'eminent', ipa: '/ˈe.mɪ.nənt/', sound: '/e/', stressHint: '1 PA [n] → cách 1 âm nhấn [e]', table: 1 },
  { word: 'evident', ipa: '/ˈe.vɪ.dənt/', sound: '/e/', stressHint: '1 PA [d] → cách 1 âm nhấn [e]', table: 1 },
  { word: 'exigent', ipa: '/ˈek.sɪ.dʒənt/', sound: '/e/', stressHint: '1 PA [g] → cách 1 âm nhấn [ex], [g]+e → /dʒ/', table: 1 },
  { word: 'effluent', ipa: '/ˈe.flʊ.ənt/', sound: '/e/', stressHint: 'NA [u] trước [ent] → cách 1 âm nhấn [ef]', table: 1 },
  { word: 'avertent', ipa: '/əˈvɜː.tənt/', sound: '/ɜː/', stressHint: '2 PA [rt] trước [ent] → nhấn ngay [ver] /ɜː/', table: 1 },
  { word: 'eloquent', ipa: '/ˈe.ləʊ.kwənt/', sound: '/e/', stressHint: '1 cụm [qu] → cách 1 âm nhấn [e]', table: 1 },
  { word: 'esculent', ipa: '/ˈes.kjʊ.lənt/', sound: '/e/', stressHint: '1 PA [l] → cách 1 âm nhấn [es]', table: 1 },
  { word: 'impotent', ipa: '/ˈɪm.pə.tənt/', sound: 'Khác', stressHint: '1 PA [t] → cách 1 âm nhấn [im] /ɪ/', table: 1 },
  { word: 'accident', ipa: '/ˈæk.sɪ.dənt/', sound: 'Khác', stressHint: '1 PA [d] → cách 1 âm nhấn [ac] /æ/, [cc]+i → /ks/', table: 1 },
  { word: 'redolent', ipa: '/ˈre.dəʊ.lənt/', sound: '/e/', stressHint: '1 PA [l] → cách 1 âm nhấn [re]', table: 1 },
  { word: 'regiment', ipa: '/ˈre.dʒɪ.mənt/', sound: '/e/', stressHint: '1 PA [m] → cách 1 âm nhấn [re], [g]+i → /dʒ/', table: 1 },
  { word: 'reverent', ipa: '/ˈre.və.rənt/', sound: '/e/', stressHint: '1 PA [r] → cách 1 âm nhấn [re]', table: 1 },
  { word: 'sediment', ipa: '/ˈse.dɪ.mənt/', sound: '/e/', stressHint: '1 PA [m] → cách 1 âm nhấn [se]', table: 1 },
  { word: 'appetent', ipa: '/ˈæ.pɪ.tənt/', sound: 'Khác', stressHint: '1 PA [t] → cách 1 âm nhấn [ap] /æ/', table: 1 },
  { word: 'deferent', ipa: '/ˈde.fə.rənt/', sound: '/e/', stressHint: '1 PA [r] → cách 1 âm nhấn [de]', table: 1 },
  { word: 'dependent', ipa: '/dɪˈpen.dənt/', sound: '/e/', stressHint: '2 PA [nd] trước [ent] → nhấn ngay [pen]', table: 1 },
  { word: 'indulgent', ipa: '/ɪnˈdʌl.dʒənt/', sound: 'Khác', stressHint: '2 PA [lg] trước [ent] → nhấn ngay [dul] /ʌ/', table: 1 },
  { word: 'negligent', ipa: '/ˈneɡ.lɪ.dʒənt/', sound: '/e/', stressHint: '1 PA [g] → cách 1 âm nhấn [neg] (/ɡ/ & /dʒ/)', table: 1 },
  { word: 'demulcent', ipa: '/dɪˈmʌl.sənt/', sound: 'Khác', stressHint: '2 PA [lc] trước [ent] → nhấn ngay [mul] /ʌ/', table: 1 },

  // Bảng ② (Trang 412 · 19 từ độc nhất chuyên luyện [er] /ɜː/ vs /e/, khử ô detergent lặp trong sách)
  { word: 'conferment', ipa: '/kənˈfɜː.mənt/', sound: '/ɜː/', stressHint: '2 PA [rm] → nhấn [fer] ([er]+PA [m] → /ɜː/)', table: 2 },
  { word: 'convergent', ipa: '/kənˈvɜː.dʒənt/', sound: '/ɜː/', stressHint: '2 PA [rg] → nhấn [ver] ([er]+PA [g] → /ɜː/)', table: 2 },
  { word: 'deferment', ipa: '/dɪˈfɜː.mənt/', sound: '/ɜː/', stressHint: '2 PA [rm] → nhấn [fer] → /ɜː/', table: 2 },
  { word: 'detergent', ipa: '/dɪˈtɜː.dʒənt/', sound: '/ɜː/', stressHint: '2 PA [rg] → nhấn [ter] ([er]+PA [g] → /ɜː/)', table: 2 },
  { word: 'divergent', ipa: '/daɪˈvɜː.dʒənt/', sound: '/ɜː/', stressHint: '2 PA [rg] → nhấn [ver] → /ɜː/', table: 2 },
  { word: 'discernment', ipa: '/dɪˈsɜːn.mənt/', sound: '/ɜː/', stressHint: '3 PA [rnm] → nhấn [cern] → /ɜː/', table: 2 },
  { word: 'emergent', ipa: '/ɪˈmɜː.dʒənt/', sound: '/ɜː/', stressHint: '2 PA [rg] → nhấn [mer] → /ɜː/', table: 2 },
  { word: 'impertinent', ipa: '/ɪmˈpɜː.tɪ.nənt/', sound: '/ɜː/', stressHint: '1 PA [n] → cách 1 âm nhấn [per] ([er]+PA [t] → /ɜː/)', table: 2 },
  { word: 'referent', ipa: '/ˈre.fə.rənt/', sound: '/e/', stressHint: '1 PA [r] → cách 1 âm nhấn [re] /e/', table: 2 },
  { word: 'interment', ipa: '/ɪnˈtɜː.mənt/', sound: '/ɜː/', stressHint: '2 PA [rm] → nhấn [ter] → /ɜː/', table: 2 },
  { word: 'permanent', ipa: '/ˈpɜː.mə.nənt/', sound: '/ɜː/', stressHint: '1 PA [n] → cách 1 âm nhấn [per] ([er]+PA [m] → /ɜː/)', table: 2 },
  { word: 'pertinent', ipa: '/ˈpɜː.tɪ.nənt/', sound: '/ɜː/', stressHint: '1 PA [n] → cách 1 âm nhấn [per] ([er]+PA [t] → /ɜː/)', table: 2 },
  { word: 'preferment', ipa: '/prɪˈfɜː.mənt/', sound: '/ɜː/', stressHint: '2 PA [rm] → nhấn [fer] → /ɜː/', table: 2 },
  { word: 'deterrent', ipa: '/dɪˈte.rənt/', sound: '/e/', stressHint: '2 PA [rr] kép → nhấn [te], TH(3) đọc /e/!', table: 2, highlightNote: 'Bẫy [rr] kép: [e] đọc /e/ thay vì /ɜː/' },
  { word: 'different', ipa: '/ˈdɪ.fə.rənt/', sound: 'Khác', stressHint: '1 PA [r] → cách 1 âm nhấn [dif] /ɪ/', table: 2 },
  { word: 'efferent', ipa: '/ˈe.fe.rənt/', sound: '/e/', stressHint: '1 PA [r] → cách 1 âm nhấn [ef] /e/', table: 2 },
  { word: 'effervescent', ipa: '/ˌe.fəˈve.sənt/', sound: '/e/', stressHint: '2 PA [sc] → nhấn [ve] /e/, phụ [ef]', table: 2 },
  { word: 'experiment', ipa: '/ɪkˈspe.rɪ.mənt/', sound: '/e/', stressHint: '1 PA [m] → cách 1 âm nhấn [pe] ([er]+i → /e/)', table: 2, highlightNote: '[er]+i rơi vào TH(3) đọc /e/' },
  { word: 'merriment', ipa: '/ˈme.rɪ.mənt/', sound: '/e/', stressHint: '1 PA [m] → cách 1 âm nhấn [mer] ([rr] kép → /e/)', table: 2, highlightNote: 'Bẫy [rr] kép → /e/' },
];

// =========================================================================
// CHẶNG 2 · TRANG 413–415 · BÀI 124 (invite – infringe)
// =========================================================================

export const B124_MINDMAP: MindmapNode411[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: '[in] – Trọng âm ở âm (2)',
    detail: 'Từ 2 âm tiết có tiền tố [in] ở đầu → trọng âm rơi vào âm tiết thứ hai [vi].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [i]',
    rule: '[i] + 1 phụ âm (trừ R) + [e]',
    detail: 'Sau [i] có 1 PA [t] + [e] (TH 1) → [i] đọc là /aɪ/ → [vite] đọc /ˈvaɪt/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [in]',
    rule: '[in] đọc là /ɪn/',
    detail: 'Tiền tố [in] không nhấn trọng âm đọc nhẹ /ɪn/ (thêm dấu huyền).',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [n, v]',
    rule: 'Phụ âm [n, v] giữ nguyên',
    detail: 'Ghép hoàn chỉnh: /ɪn/ (huyền) + /ˈvaɪt/ → /ɪnˈvaɪt/.',
    tone: 'indigo',
  },
];

export const B124_EXCEPTIONS: ExceptionWord411[] = [
  { word: 'income', ipa: '/ˈɪŋ.kʌm/', note: 'Bảng ngoại lệ Trang 414 · nhấn âm 1' },
  { word: 'increase', ipa: '/ˈɪŋ.kriːs/', note: 'Danh từ "sự tăng" nhấn âm 1 (Trang 414)' },
  { word: 'info', ipa: '/ˈɪn.fəʊ/', note: 'Đuôi [o] nhấn ngay trước → âm 1 (Trang 414)' },
  { word: 'injure', ipa: '/ˈɪn.dʒə/', note: 'Động từ ngoại lệ nhấn âm 1 (Trang 414)' },
  { word: 'insight', ipa: '/ˈɪn.saɪt/', note: 'Ngoại lệ mục 1 (Trang 413) · nhấn âm 1' },
  { word: 'instant', ipa: '/ˈɪn.stənt/', note: 'Ngoại lệ mục 1 (Trang 413) · nhấn âm 1' },
  { word: 'instinct', ipa: '/ˈɪn.stɪŋkt/', note: 'Ngoại lệ mục 1 (Trang 413) · nhấn âm 1' },
];

export const B124_PRACTICE_WORDS: PracticeWord411[] = [
  // Bảng ① (Trang 415)
  { word: 'inane', ipa: '/ɪˈneɪn/', sound: '/eɪ/', stressHint: '[a]+1 PA+[e] → /eɪ/; [in]+[n] gộp → /ɪˈn/', table: 1, highlightNote: 'Gặp [n] kế tiếp: [in] gọn thành /ɪ/' },
  { word: 'incite', ipa: '/ɪnˈsaɪt/', sound: '/aɪ/', stressHint: '[i]+1 PA+[e] → /aɪ/, [c]+i → /s/', table: 1 },
  { word: 'indite', ipa: '/ɪnˈdaɪt/', sound: '/aɪ/', stressHint: '[i]+1 PA+[e] → /aɪ/', table: 1 },
  { word: 'incline', ipa: '/ɪnˈklaɪn/', sound: '/aɪ/', stressHint: '[i]+1 PA+[e] → /aɪ/', table: 1 },
  { word: 'include', ipa: '/ɪnˈkluːd/', sound: 'Khác', stressHint: '[u] sau [l] + [de] → /uː/', table: 1 },
  { word: 'induce', ipa: '/ɪnˈdjuːs/', sound: 'Khác', stressHint: '[u]+1 PA+[e] → /juː/, [c]+e → /s/', table: 1 },
  { word: 'induct', ipa: '/ɪnˈdʌkt/', sound: '/ʌ/', stressHint: '[u]+2 PA [ct] → /ʌ/', table: 1 },
  { word: 'incur', ipa: '/ɪnˈkɜː/', sound: '/ɜː/', stressHint: '[ur] cuối từ nhấn → /ɜː/', table: 1 },
  { word: 'indulge', ipa: '/ɪnˈdʌldʒ/', sound: '/ʌ/', stressHint: '[u]+2 PA [lg] → /ʌ/, [ge] → /dʒ/', table: 1 },
  { word: 'indeed', ipa: '/ɪnˈdiːd/', sound: 'Khác', stressHint: '[ee] → /iː/', table: 1 },
  { word: 'inept', ipa: '/ɪˈnept/', sound: '/e/', stressHint: '[e]+2 PA [pt] → /e/', table: 1 },
  { word: 'inert', ipa: '/ɪˈnɜːt/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/', table: 1 },
  { word: 'infect', ipa: '/ɪnˈfekt/', sound: '/e/', stressHint: '[e]+2 PA [ct] → /e/', table: 1 },
  { word: 'infer', ipa: '/ɪnˈfɜː/', sound: '/ɜː/', stressHint: '[er] cuối từ nhấn → /ɜː/', table: 1 },
  { word: 'infest', ipa: '/ɪnˈfest/', sound: '/e/', stressHint: '[e]+2 PA [st] → /e/', table: 1 },
  { word: 'inflate', ipa: '/ɪnˈfleɪt/', sound: '/eɪ/', stressHint: '[a]+1 PA+[e] → /eɪ/', table: 1 },
  { word: 'inflect', ipa: '/ɪnˈflekt/', sound: '/e/', stressHint: '[e]+2 PA [ct] → /e/', table: 1 },
  { word: 'inflict', ipa: '/ɪnˈflɪkt/', sound: '/ɪ/', stressHint: '[i]+2 PA [ct] → /ɪ/', table: 1 },
  { word: 'infringe', ipa: '/ɪnˈfrɪndʒ/', sound: '/ɪ/', stressHint: '[i]+2 PA [ng] → /ɪ/, [ge] → /dʒ/', table: 1 },
  { word: 'infuse', ipa: '/ɪnˈfjuːz/', sound: 'Khác', stressHint: '[u]+1 PA+[e] → /juː/, [s]→/z/', table: 1 },

  // Bảng ② (Trang 415)
  { word: 'ingest', ipa: '/ɪnˈdʒest/', sound: '/e/', stressHint: '[g]+e → /dʒ/, [e]+2 PA [st] → /e/', table: 2 },
  { word: 'inhale', ipa: '/ɪnˈheɪl/', sound: '/eɪ/', stressHint: '[a]+1 PA+[e] → /eɪ/', table: 2 },
  { word: 'inject', ipa: '/ɪnˈdʒekt/', sound: '/e/', stressHint: '[e]+2 PA [ct] → /e/', table: 2 },
  { word: 'innate', ipa: '/ɪˈneɪt/', sound: '/eɪ/', stressHint: '[a]+1 PA+[e] → /eɪ/, [nn] gộp /n/', table: 2 },
  { word: 'inquest', ipa: '/ˈɪŋ.kwest/', sound: '/ɪ/', stressHint: 'Danh từ ngoại lệ nhấn âm 1!', table: 2, highlightNote: 'Ngoại lệ ngay trong Bảng ②: nhấn âm 1' },
  { word: 'inside', ipa: '/ɪnˈsaɪd/', sound: '/aɪ/', stressHint: '[i]+1 PA+[e] → /aɪ/', table: 2 },
  { word: 'insist', ipa: '/ɪnˈsɪst/', sound: '/ɪ/', stressHint: '[i]+2 PA [st] → /ɪ/', table: 2 },
  { word: 'instead', ipa: '/ɪnˈsted/', sound: '/e/', stressHint: '[ea] nhóm đọc ngắn /e/', table: 2 },
  { word: 'instil', ipa: '/ɪnˈstɪl/', sound: '/ɪ/', stressHint: '[i]+1 PA cuối → /ɪ/', table: 2 },
  { word: 'instruct', ipa: '/ɪnˈstrʌkt/', sound: '/ʌ/', stressHint: '[u]+2 PA [ct] → /ʌ/', table: 2 },
  { word: 'intact', ipa: '/ɪnˈtækt/', sound: 'Khác', stressHint: '[a]+2 PA [ct] → /æ/', table: 2 },
  { word: 'intend', ipa: '/ɪnˈtend/', sound: '/e/', stressHint: '[e]+2 PA [nd] → /e/', table: 2 },
  { word: 'intense', ipa: '/ɪnˈtens/', sound: '/e/', stressHint: '[e]+2 PA [ns] → /e/', table: 2 },
  { word: 'intent', ipa: '/ɪnˈtent/', sound: '/e/', stressHint: '[e]+2 PA [nt] → /e/', table: 2 },
  { word: 'inter', ipa: '/ɪnˈtɜː/', sound: '/ɜː/', stressHint: '[er] cuối từ nhấn → /ɜː/', table: 2 },
  { word: 'intrude', ipa: '/ɪnˈtruːd/', sound: 'Khác', stressHint: '[u] sau [r] + [de] → /uː/', table: 2 },
  { word: 'invade', ipa: '/ɪnˈveɪd/', sound: '/eɪ/', stressHint: '[a]+1 PA+[e] → /eɪ/', table: 2 },
  { word: 'invent', ipa: '/ɪnˈvent/', sound: '/e/', stressHint: '[e]+2 PA [nt] → /e/', table: 2 },
  { word: 'inverse', ipa: '/ɪnˈvɜːs/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 2 },
  { word: 'invest', ipa: '/ɪnˈvest/', sound: '/e/', stressHint: '[e]+2 PA [st] → /e/', table: 2 },
];

// =========================================================================
// CHẶNG 3 · TRANG 416–418 · BÀI 125 (disperse – diverging)
// =========================================================================

export const B125_ER_SUMMARY_BRANCHES: BranchItem411[] = [
  {
    id: 'er-1',
    sound: '/ɜː/',
    title: '1. Âm /ɜː/',
    condition: '[er] + phụ âm (trừ R)',
    formula: '[er] + PA (≠ r) → /ɜː/',
    examples: [
      { word: 'disperse', ipa: '/dɪˈspɜːs/', note: '[er]+[s] → /ɜː/' },
      { word: 'diverging', ipa: '/daɪˈvɜː.dʒɪŋ/', note: '[er]+[g] → /ɜː/' },
      { word: 'discern', ipa: '/dɪˈsɜːn/', note: '[er]+[n] → /ɜː/' },
    ],
    tone: 'rose',
  },
  {
    id: 'er-2',
    sound: '/ɪə/',
    title: '2. Âm /ɪə/',
    condition: '[er] + nguyên âm (ia, ie, io, iu, e)',
    formula: '[er] + nguyên âm → /ɪə/',
    examples: [
      { word: 'material', ipa: '/məˈtɪə.ri.əl/', note: '[er]+[ia] → /ɪə/' },
      { word: 'interior', ipa: '/ɪnˈtɪə.rɪ.ə/', note: '[er]+[io] → /ɪə/' },
      { word: 'here', ipa: '/hɪə/', note: '[er]+[e] → /ɪə/' },
    ],
    tone: 'amber',
  },
  {
    id: 'er-3',
    sound: '/e/',
    title: '3. Âm /e/',
    condition: 'Trường hợp còn lại (đặc biệt [err] kép)',
    formula: '[er] còn lại → /e/',
    examples: [
      { word: 'deterrent', ipa: '/dɪˈte.rənt/', note: '[er]+[r] kép → /e/' },
      { word: 'merriment', ipa: '/ˈme.rɪ.mənt/', note: '[er]+[r] kép → /e/' },
      { word: 'heritage', ipa: '/ˈhe.rɪ.tɪdʒ/', note: '[er]+[i] → /e/' },
    ],
    tone: 'emerald',
  },
];

export const B125_MINDMAP: MindmapNode411[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: '[di-ing] – trọng âm ở âm (2)',
    detail: 'Từ 3 âm tiết có [di] + nguyên âm + [ing] → trọng âm rơi vào âm tiết thứ 2 là [ver].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [er]',
    rule: '[er] + phụ âm (trừ R)',
    detail: 'Sau [er] là phụ âm [g] → [er] đọc thành /ɜː/ → [ver] đọc /ˈvɜː/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [g]',
    rule: '[g] + [i], [g] đọc là /dʒ/',
    detail: '[g] đứng trước [i] (gốc diverge + ing) → đọc /dʒ/ → [ging] đọc /dʒɪŋ/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [di]',
    rule: '[di] đọc là /dɪ/ hoặc /daɪ/',
    detail: 'Đọc nhẹ [di] ở đầu (sách ghi /dɪˈvɜː.dʒɪŋ/, từ điển UK còn dùng /daɪˈvɜː.dʒɪŋ/).',
    tone: 'indigo',
  },
];

export const B125_PRACTICE_WORDS: PracticeWord411[] = [
  // Bảng ① (Trang 418 · 20 mục [di/dis] 2 âm tiết, gồm 2 cặp Danh/Động từ)
  { word: 'disarm', ipa: '/dɪsˈɑːm/', sound: '/ɑː/', stressHint: '[ar]+PA [m] → /ɑː/', table: 1 },
  { word: 'divorce', ipa: '/dɪˈvɔːs/', sound: '/ɔː/', stressHint: '[or]+PA [c] → /ɔː/', table: 1 },
  { word: 'discard (n)', ipa: '/ˈdɪs.kɑːd/', sound: 'Danh từ âm 1', stressHint: 'Danh từ nhấn âm 1 /ˈdɪs/', table: 1, highlightNote: 'Cặp đổi trọng âm: Danh từ nhấn âm 1' },
  { word: 'discard (v)', ipa: '/dɪˈskɑːd/', sound: '/ɑː/', stressHint: 'Động từ nhấn âm 2 [card] → /ɑː/', table: 1, highlightNote: 'Động từ nhấn âm 2' },
  { word: 'discern', ipa: '/dɪˈsɜːn/', sound: '/ɜː/', stressHint: '[er]+PA [n] → /ɜː/, [sc]+e → /s/', table: 1 },
  { word: 'discharge', ipa: '/dɪsˈtʃɑːdʒ/', sound: '/ɑː/', stressHint: '[ar]+PA [g] → /ɑː/', table: 1 },
  { word: 'discord (n)', ipa: '/ˈdɪs.kɔːd/', sound: 'Danh từ âm 1', stressHint: 'Danh từ nhấn âm 1 /ˈdɪs/', table: 1, highlightNote: 'Cặp đổi trọng âm: Danh từ nhấn âm 1' },
  { word: 'discord (v)', ipa: '/dɪˈskɔːd/', sound: '/ɔː/', stressHint: 'Động từ nhấn âm 2 [cord] → /ɔː/', table: 1, highlightNote: 'Động từ nhấn âm 2' },
  { word: 'discourse', ipa: '/dɪˈskɔːs/', sound: '/ɔː/', stressHint: '[our] → /ɔː/', table: 1 },
  { word: 'disjoin', ipa: '/dɪsˈdʒɔɪn/', sound: 'Khác', stressHint: '[oi] → /ɔɪ/', table: 1 },
  { word: 'disgorge', ipa: '/dɪsˈɡɔːdʒ/', sound: '/ɔː/', stressHint: '[or]+PA [g] → /ɔː/', table: 1 },
  { word: 'disperse', ipa: '/dɪˈspɜːs/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 1 },
  { word: 'distort', ipa: '/dɪˈstɔːt/', sound: '/ɔː/', stressHint: '[or]+PA [t] → /ɔː/', table: 1 },
  { word: 'disturb', ipa: '/dɪˈstɜːb/', sound: '/ɜː/', stressHint: '[ur]+PA [b] → /ɜː/', table: 1 },
  { word: 'distraught', ipa: '/dɪˈstrɔːt/', sound: '/ɔː/', stressHint: '[augh] → /ɔː/', table: 1 },
  { word: 'disburse', ipa: '/dɪsˈbɜːs/', sound: '/ɜː/', stressHint: '[ur]+PA [s] → /ɜː/', table: 1 },
  { word: 'diverse', ipa: '/daɪˈvɜːs/', sound: '/ɜː/', stressHint: '[er]+PA [s] → /ɜː/', table: 1 },
  { word: 'diverge', ipa: '/daɪˈvɜːdʒ/', sound: '/ɜː/', stressHint: '[er]+PA [g] → /ɜː/', table: 1 },
  { word: 'divert', ipa: '/daɪˈvɜːt/', sound: '/ɜː/', stressHint: '[er]+PA [t] → /ɜː/', table: 1 },
  { word: 'disport', ipa: '/dɪˈspɔːt/', sound: '/ɔː/', stressHint: '[or]+PA [t] → /ɔː/', table: 1 },

  // Bảng ② (Trang 418 · 20 từ 3 âm tiết dạng [di/dis] + NA + [er])
  { word: 'diffuser', ipa: '/dɪˈfjuː.zə/', sound: 'Khác', stressHint: 'nhấn âm 2 [fu] /juː/, [er] cuối → /ə/', table: 2 },
  { word: 'digester', ipa: '/dɪˈdʒes.tə/', sound: 'Khác', stressHint: 'nhấn âm 2 [ges] /dʒes/', table: 2 },
  { word: 'diluter', ipa: '/daɪˈljuː.tə/', sound: 'Khác', stressHint: 'nhấn âm 2 [lu]', table: 2 },
  { word: 'disarmer', ipa: '/dɪˈsɑː.mə/', sound: '/ɑː/', stressHint: 'nhấn âm 2 [sar] → /ɑː/', table: 2 },
  { word: 'disaster', ipa: '/dɪˈzɑː.stə/', sound: '/ɑː/', stressHint: 'nhấn âm 2 [za] → /ɑː/, [s] giữa 2 NA → /z/', table: 2 },
  { word: 'disclaimer', ipa: '/dɪsˈkleɪ.mə/', sound: 'Khác', stressHint: 'nhấn âm 2 [clai] → /eɪ/', table: 2 },
  { word: 'discover', ipa: '/dɪˈskʌ.və/', sound: 'Khác', stressHint: 'nhấn âm 2 [co] ([o] nhóm /ʌ/)', table: 2 },
  { word: 'dismember', ipa: '/dɪˈsmem.bə/', sound: 'Khác', stressHint: 'nhấn âm 2 [mem] → /e/', table: 2 },
  { word: 'disorder', ipa: '/dɪˈsɔː.də/', sound: '/ɔː/', stressHint: 'nhấn âm 2 [sor] → /ɔː/', table: 2 },
  { word: 'dispatcher', ipa: '/dɪˈspæ.tʃə/', sound: 'Khác', stressHint: 'nhấn âm 2 [pa] → /æ/', table: 2 },
  { word: 'dispenser', ipa: '/dɪˈspen.sə/', sound: 'Khác', stressHint: 'nhấn âm 2 [pen] → /e/', table: 2 },
  { word: 'disperser', ipa: '/dɪˈspɜː.sə/', sound: '/ɜː/', stressHint: 'nhấn âm 2 [per] → /ɜː/', table: 2 },
  { word: 'displacer', ipa: '/dɪsˈpleɪ.sə/', sound: 'Khác', stressHint: 'nhấn âm 2 [pla] → /eɪ/', table: 2 },
  { word: 'dissenter', ipa: '/dɪˈsen.tə/', sound: 'Khác', stressHint: 'nhấn âm 2 [sen] → /e/', table: 2 },
  { word: 'disposer', ipa: '/dɪˈspəʊ.zə/', sound: 'Khác', stressHint: 'nhấn âm 2 [po] → /əʊ/', table: 2 },
  { word: 'distemper', ipa: '/dɪˈstem.pə/', sound: 'Khác', stressHint: 'nhấn âm 2 [tem] → /e/', table: 2 },
  { word: 'distiller', ipa: '/dɪˈstɪ.lə/', sound: 'Khác', stressHint: 'nhấn âm 2 [ti] → /ɪ/', table: 2 },
  { word: 'distorter', ipa: '/dɪˈstɔː.tə/', sound: '/ɔː/', stressHint: 'nhấn âm 2 [tor] → /ɔː/', table: 2 },
  { word: 'divider', ipa: '/dɪˈvaɪ.də/', sound: 'Khác', stressHint: 'nhấn âm 2 [vi] → /aɪ/', table: 2 },
  { word: 'diviner', ipa: '/dɪˈvaɪ.nə/', sound: 'Khác', stressHint: 'nhấn âm 2 [vi] → /aɪ/', table: 2 },
];

// =========================================================================
// CHẶNG 4 · TRANG 419–421 · BÀI 126 (endearing – early · CHỐT PHẦN IX)
// =========================================================================

export const B126_EAR_BRANCHES: BranchItem411[] = [
  {
    id: 'ear-3',
    sound: '/ɜː/',
    title: 'Trường hợp 1 · [ear] + phụ âm (trừ R)',
    condition: 'Sau [ear] có thêm phụ âm đứng sau → cả cụm [ear] đọc /ɜː/',
    formula: '[ear] + PA (≠ r) → /ɜː/',
    examples: [
      { word: 'early', ipa: '/ˈɜː.li/', note: '[ear]+[l] → /ɜː/' },
      { word: 'learn', ipa: '/lɜːn/', note: '[ear]+[n] → /ɜː/' },
      { word: 'search', ipa: '/sɜːtʃ/', note: '[ear]+[ch] → /ɜː/' },
    ],
    tone: 'rose',
  },
  {
    id: 'ear-ia',
    sound: '/ɪə/',
    title: 'Trường hợp 2 · [ear] + nguyên âm (hoặc cuối từ)',
    condition: 'Sau [ear] là nguyên âm hoặc kết thúc luôn bằng [ear] → đọc /ɪə/',
    formula: '[ear] + NA / cuối từ → /ɪə/',
    examples: [
      { word: 'endearing', ipa: '/ɪnˈdɪə.rɪŋ/', note: '[ear]+[i] → /ɪə/' },
      { word: 'appear', ipa: '/əˈpɪə/', note: '[ear] cuối từ → /ɪə/' },
      { word: 'dear', ipa: '/dɪə/', note: '[ear] cuối từ → /ɪə/' },
    ],
    tone: 'amber',
  },
  {
    id: 'ear-ea',
    sound: '/eə/',
    title: 'Nhóm ngoại lệ /eə/ (4 từ quen thuộc)',
    condition: '4 từ đơn có [ear] ở cuối nhưng đọc thành /eə/ (Trang 420)',
    formula: 'bear · pear · swear · wear → /eə/',
    examples: [
      { word: 'bear', ipa: '/beə/', note: 'con gấu / chịu đựng' },
      { word: 'pear', ipa: '/peə/', note: 'quả lê' },
      { word: 'wear', ipa: '/weə/', note: 'mặc (cùng swear /sweə/)' },
    ],
    tone: 'emerald',
  },
];

export const B126_MINDMAP: MindmapNode411[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: '[en-ing] – trọng âm ở âm (2)',
    detail: 'Từ 3 âm tiết có tiền tố [en] ở đầu → trọng âm rơi vào âm tiết thứ hai [dear].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [ear]',
    rule: '[ear] + nguyên âm',
    detail: 'Ngay sau [ear] là nguyên âm [i] (ing) → [ear] đọc /ɪə/ → [dear] đọc /ˈdɪə/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [ng]',
    rule: '[ng] đọc là /ŋ/',
    detail: 'Đuôi [ring] không nhấn đọc nhẹ /rɪŋ/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [en]',
    rule: '[en] đọc là /ɪn/',
    detail: '[e] không nhấn ở tiền tố [en] đọc /ɪn/ (huyền) → /ɪnˈdɪə.rɪŋ/.',
    tone: 'indigo',
  },
];

export const B126_EXCEPTIONS: ExceptionWord411[] = [
  { word: 'beard', ipa: '/bɪəd/', note: 'Dù [ear]+[d] vẫn đọc /ɪə/ (không đọc /ɜː/)' },
  { word: 'hearken', ipa: '/ˈhɑː.kən/', note: '[ear] ngoại lệ đọc /ɑː/' },
  { word: 'heart', ipa: '/hɑːt/', note: 'Trái tim — [ear] ngoại lệ đọc /ɑː/' },
  { word: 'hearty', ipa: '/ˈhɑː.ti/', note: 'Gốc heart + [y] → giữ /ɑː/' },
];

export const B126_PRACTICE_WORDS: PracticeWord411[] = [
  // Bảng ① (Trang 421 · 20 từ [ear] /ɜː/ vs /ɪə/)
  { word: 'learn', ipa: '/lɜːn/', sound: '/ɜː/', stressHint: '[ear]+PA [n] → /ɜː/', table: 1 },
  { word: 'dear', ipa: '/dɪə/', sound: '/ɪə/', stressHint: '[ear] cuối từ → /ɪə/', table: 1 },
  { word: 'dearth', ipa: '/dɜːθ/', sound: '/ɜː/', stressHint: '[ear]+PA [th] → /ɜː/', table: 1 },
  { word: 'earth', ipa: '/ɜːθ/', sound: '/ɜː/', stressHint: '[ear]+PA [th] → /ɜː/', table: 1 },
  { word: 'fear', ipa: '/fɪə/', sound: '/ɪə/', stressHint: '[ear] cuối từ → /ɪə/', table: 1 },
  { word: 'ear', ipa: '/ɪə/', sound: '/ɪə/', stressHint: '[ear] cuối từ → /ɪə/', table: 1 },
  { word: 'earl', ipa: '/ɜːl/', sound: '/ɜː/', stressHint: '[ear]+PA [l] → /ɜː/', table: 1 },
  { word: 'hear', ipa: '/hɪə/', sound: '/ɪə/', stressHint: '[ear] cuối từ → /ɪə/', table: 1 },
  { word: 'near', ipa: '/nɪə/', sound: '/ɪə/', stressHint: '[ear] cuối từ → /ɪə/', table: 1 },
  { word: 'early', ipa: '/ˈɜː.li/', sound: '/ɜː/', stressHint: '[ear]+PA [l] → /ɜː/', table: 1 },
  { word: 'earn', ipa: '/ɜːn/', sound: '/ɜː/', stressHint: '[ear]+PA [n] → /ɜː/', table: 1 },
  { word: 'search', ipa: '/sɜːtʃ/', sound: '/ɜː/', stressHint: '[ear]+PA [ch] → /ɜː/', table: 1 },
  { word: 'heard', ipa: '/hɜːd/', sound: '/ɜː/', stressHint: '[ear]+PA [d] → /ɜː/', table: 1 },
  { word: 'hearse', ipa: '/hɜːs/', sound: '/ɜː/', stressHint: '[ear]+PA [s] → /ɜː/', table: 1 },
  { word: 'shear', ipa: '/ʃɪə/', sound: '/ɪə/', stressHint: '[ear] cuối từ → /ɪə/', table: 1 },
  { word: 'year', ipa: '/jɪə/', sound: '/ɪə/', stressHint: '[ear] cuối từ → /ɪə/', table: 1 },
  { word: 'pearl', ipa: '/pɜːl/', sound: '/ɜː/', stressHint: '[ear]+PA [l] → /ɜː/', table: 1 },
  { word: 'rear', ipa: '/rɪə/', sound: '/ɪə/', stressHint: '[ear] cuối từ → /ɪə/', table: 1 },
  { word: 'yearn', ipa: '/jɜːn/', sound: '/ɜː/', stressHint: '[ear]+PA [n] → /ɜː/', table: 1 },
  { word: 'yearning', ipa: '/ˈjɜː.nɪŋ/', sound: '/ɜː/', stressHint: '[ear]+PA [n] → /ɜː/', table: 1 },

  // Bảng ② (Trang 421 · 20 từ nhiều âm tiết chứa [ear])
  { word: 'bleary', ipa: '/ˈblɪə.ri/', sound: '/ɪə/', stressHint: '[ear]+[y] (NA) → /ɪə/', table: 2 },
  { word: 'appear', ipa: '/əˈpɪə/', sound: '/ɪə/', stressHint: 'tiền tố [a] nhấn âm 2 · [ear] cuối → /ɪə/', table: 2 },
  { word: 'endear', ipa: '/ɪnˈdɪə/', sound: '/ɪə/', stressHint: 'tiền tố [en] nhấn âm 2 · [ear] cuối → /ɪə/', table: 2 },
  { word: 'rehearse', ipa: '/rɪˈhɜːs/', sound: '/ɜː/', stressHint: 'tiền tố [re] nhấn âm 2 · [ear]+PA [s] → /ɜː/', table: 2 },
  { word: 'deary', ipa: '/ˈdɪə.ri/', sound: '/ɪə/', stressHint: '[ear]+[y] → /ɪə/', table: 2 },
  { word: 'clearance', ipa: '/ˈklɪə.rəns/', sound: '/ɪə/', stressHint: '[ear]+[a] (NA) → /ɪə/', table: 2 },
  { word: 'earthquake', ipa: '/ˈɜːθ.kweɪk/', sound: '/ɜː/', stressHint: '[ear]+PA [th] → /ɜː/', table: 2 },
  { word: 'earning', ipa: '/ˈɜː.nɪŋ/', sound: '/ɜː/', stressHint: '[ear]+PA [n] → /ɜː/', table: 2 },
  { word: 'earlier', ipa: '/ˈɜː.lɪ.ə/', sound: '/ɜː/', stressHint: '[ear]+PA [l] → /ɜː/', table: 2 },
  { word: 'disappear', ipa: '/ˌdɪ.səˈpɪə/', sound: '/ɪə/', stressHint: 'nhấn chính [pear] /ɪə/, nhấn phụ [dis]', table: 2 },
  { word: 'nearby', ipa: '/ˈnɪə.baɪ/', sound: '/ɪə/', stressHint: 'gốc near /ɪə/ + by', table: 2 },
  { word: 'earliest', ipa: '/ˈɜː.lɪ.ɪst/', sound: '/ɜː/', stressHint: '[ear]+PA [l] → /ɜː/', table: 2 },
  { word: 'rehearsal', ipa: '/rɪˈhɜː.səl/', sound: '/ɜː/', stressHint: '[ear]+PA [s] → /ɜː/', table: 2 },
  { word: 'research', ipa: '/rɪˈsɜːtʃ/', sound: '/ɜː/', stressHint: '[ear]+PA [ch] → /ɜː/', table: 2 },
  { word: 'researcher', ipa: '/rɪˈsɜː.tʃə/', sound: '/ɜː/', stressHint: '[ear]+PA [ch] → /ɜː/', table: 2 },
  { word: 'searching', ipa: '/ˈsɜː.tʃɪŋ/', sound: '/ɜː/', stressHint: '[ear]+PA [ch] → /ɜː/', table: 2 },
  { word: 'appearing', ipa: '/əˈpɪə.rɪŋ/', sound: '/ɪə/', stressHint: '[ear]+[i] (NA) → /ɪə/', table: 2 },
  { word: 'rehearsing', ipa: '/rɪˈhɜː.sɪŋ/', sound: '/ɜː/', stressHint: '[ear]+PA [s] → /ɜː/', table: 2 },
  { word: 'appearance', ipa: '/əˈpɪə.rəns/', sound: '/ɪə/', stressHint: '[ear]+[a] (NA) → /ɪə/', table: 2 },
  { word: 'researching', ipa: '/rɪˈsɜː.tʃɪŋ/', sound: '/ɜː/', stressHint: '[ear]+PA [ch] → /ɜː/', table: 2 },
];

// =========================================================================
// CHẶNG 5 · TRANG 422–426 · MỞ KHÓA PHẦN X [ir] · BÀI 127 (circular – tubercular)
// =========================================================================

export const B127_MINDMAP: MindmapNode411[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: 'Dấu hiệu trọng âm [ula]',
    detail: 'Từ chứa cụm [ula] → trọng âm luôn rơi vào nguyên âm ngay trước [ula] là [cir].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [ir]',
    rule: '[ir] + phụ âm (trừ R)',
    detail: 'Sau [ir] là phụ âm [c] → cả [ir] đọc thành /ɜː/ → [cir] đọc /ˈsɜː/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [c]',
    rule: '[c] đọc là /s/ và /k/',
    detail: '[c] đầu + [i] → /s/; [c] thứ 2 + [u] → /k/. [u] không nhấn có thể đọc /jʊ/ hoặc /ə/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [ar]',
    rule: '[ar] đọc là /ə/',
    detail: '[ar] cuối không nhấn đọc /ə/ → /ˈsɜː.kjʊ.lə/ (hoặc /ˈsɜː.kə.lə/).',
    tone: 'indigo',
  },
];

export const B127_PRACTICE_WORDS: PracticeWord411[] = [
  // Bảng ① (Trang 425 · 24 từ chứa [ula])
  { word: 'angular', ipa: '/ˈæŋ.ɡjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [an] → /æ/, [n]+g→/ŋ/', table: 1 },
  { word: 'annular', ipa: '/ˈæ.njʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [an] → /æ/', table: 1 },
  { word: 'calculable', ipa: '/ˈkæl.kjʊ.lə.bl/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [cal] → /æ/', table: 1 },
  { word: 'dracula', ipa: '/ˈdræ.kjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [dra] → /æ/', table: 1 },
  { word: 'glandular', ipa: '/ˈɡlæn.djʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [glan] → /æ/', table: 1 },
  { word: 'granular', ipa: '/ˈɡræ.njʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [gra] → /æ/', table: 1 },
  { word: 'adulatory', ipa: '/ˈæ.dʒə.lə.tə.ri/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [a] → /æ/', table: 1 },
  { word: 'scapula', ipa: '/ˈskæ.pjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [sca] → /æ/', table: 1 },
  { word: 'tabular', ipa: '/ˈtæ.bjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [ta] → /æ/', table: 1 },
  { word: 'tarantula', ipa: '/təˈræn.tjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [ran] → /æ/', table: 1 },
  { word: 'vascular', ipa: '/ˈvæs.kjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [vas] → /æ/', table: 1 },
  { word: 'oracular', ipa: '/əˈræ.kjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [ra] → /æ/', table: 1 },
  { word: 'spatula', ipa: '/ˈspæ.tjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [spa] → /æ/', table: 1 },
  { word: 'irregular', ipa: '/ɪˈre.ɡjʊ.lə/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [re] → /e/', table: 1 },
  { word: 'molecular', ipa: '/məʊˈle.kjʊ.lə/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [le] → /e/', table: 1 },
  { word: 'cellular', ipa: '/ˈse.ljʊ.lə/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [ce] → /e/', table: 1 },
  { word: 'nebula', ipa: '/ˈne.bjʊ.lə/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [ne] → /e/', table: 1 },
  { word: 'nebular', ipa: '/ˈne.bjʊ.lə/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [ne] → /e/', table: 1 },
  { word: 'regular', ipa: '/ˈre.ɡjʊ.lə/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [re] → /e/', table: 1 },
  { word: 'regulative', ipa: '/ˈre.ɡjʊ.lə.tɪv/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [re] → /e/', table: 1 },
  { word: 'specular', ipa: '/ˈspe.kjʊ.lə/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [spe] → /e/', table: 1 },
  { word: 'speculative', ipa: '/ˈspe.kjʊ.lə.tɪv/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [spe] → /e/', table: 1 },
  { word: 'secular', ipa: '/ˈse.kjʊ.lə/', sound: '/e/', stressHint: 'nhấn ngay trước [ula] tại [se] → /e/', table: 1 },
  { word: 'vesicular', ipa: '/vɪˈsɪ.kjʊ.lə/', sound: 'Khác', stressHint: 'nhấn ngay trước [ula] tại [si] → /ɪ/', table: 1 },

  // Bảng ② (Trang 426 · 9 từ siêu dài chứa [ula])
  { word: 'triangular', ipa: '/traɪˈæŋ.ɡjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [an] → /æ/', table: 2 },
  { word: 'vernacular', ipa: '/vəˈnæ.kjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [na] → /æ/', table: 2 },
  { word: 'vocabulary', ipa: '/vəʊˈkæ.bjʊ.lə.ri/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [ca] → /æ/', table: 2 },
  { word: 'rectangular', ipa: '/rekˈtæŋ.ɡjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [tan] → /æ/', table: 2 },
  { word: 'spectacular', ipa: '/spekˈtæ.kjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [ta] → /æ/', table: 2 },
  { word: 'quadrangular', ipa: '/kwɒˈdræŋ.ɡjʊ.lə/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [dran] → /æ/', table: 2 },
  { word: 'calculative', ipa: '/ˈkæl.kjʊ.lə.tɪv/', sound: '/æ/', stressHint: 'nhấn ngay trước [ula] tại [cal] → /æ/', table: 2 },
  { word: 'extracellular', ipa: '/ˌeks.trəˈse.ljʊ.lə/', sound: '/e/', stressHint: 'nhấn chính [ce] trước [ula], nhấn phụ [ex]', table: 2 },
  { word: 'equiangular', ipa: '/ˌiː.kwɪˈæŋ.ɡjʊ.lə/', sound: '/æ/', stressHint: 'nhấn chính [an] trước [ula], nhấn phụ [e]', table: 2 },

  // Bảng ③ (Trang 426 · 20 từ ôn tiền tố [dis] + NA + [ing])
  { word: 'disarming', ipa: '/dɪˈsɑː.mɪŋ/', sound: '[dis]-ing', stressHint: '[dis]+NA+[ing] nhấn âm 2 [sar] → /ɑː/', table: 3 },
  { word: 'discharging', ipa: '/dɪsˈtʃɑː.dʒɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [char] → /ɑː/', table: 3 },
  { word: 'discarding', ipa: '/dɪˈskɑː.dɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [car] → /ɑː/', table: 3 },
  { word: 'discerning', ipa: '/dɪˈsɜː.nɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [cer] → /ɜː/', table: 3 },
  { word: 'disclosing', ipa: '/dɪsˈkləʊ.zɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [clo] → /əʊ/', table: 3 },
  { word: 'discounting', ipa: '/dɪˈskaʊn.tɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [coun] → /aʊ/', table: 3 },
  { word: 'disgusting', ipa: '/dɪsˈɡʌs.tɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [gus] → /ʌ/', table: 3 },
  { word: 'distorting', ipa: '/dɪˈstɔː.tɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [tor] → /ɔː/', table: 3 },
  { word: 'disgracing', ipa: '/dɪsˈɡreɪ.sɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [gra] → /eɪ/', table: 3 },
  { word: 'disdaining', ipa: '/dɪsˈdeɪ.nɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [dai] → /eɪ/', table: 3 },
  { word: 'disguising', ipa: '/dɪsˈɡaɪ.zɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [gui] → /aɪ/', table: 3 },
  { word: 'discussing', ipa: '/dɪˈskʌ.sɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [cus] → /ʌ/', table: 3 },
  { word: 'disliking', ipa: '/dɪˈslaɪ.kɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [li] → /aɪ/', table: 3 },
  { word: 'dismounting', ipa: '/dɪˈsmaʊn.tɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [moun] → /aʊ/', table: 3 },
  { word: 'dismaying', ipa: '/dɪˈsmeɪ.ɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [may] → /eɪ/', table: 3 },
  { word: 'dismissing', ipa: '/dɪˈsmɪ.sɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [mi] → /ɪ/', table: 3 },
  { word: 'distracting', ipa: '/dɪˈstræk.tɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [trac] → /æ/', table: 3 },
  { word: 'dislodging', ipa: '/dɪˈslɒ.dʒɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [lo] → /ɒ/', table: 3 },
  { word: 'dispatching', ipa: '/dɪˈspæ.tʃɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [pa] → /æ/', table: 3 },
  { word: 'dispelling', ipa: '/dɪˈspe.lɪŋ/', sound: '[dis]-ing', stressHint: 'nhấn âm 2 [pe] → /e/', table: 3 },
];

// =========================================================================
// CHẶNG 6 · TRANG 427–429 · BÀI 128 (require – retiring · [ir] → /aɪə/)
// =========================================================================

export const B128_IR_BRANCHES: BranchItem411[] = [
  {
    id: 'ir-pa',
    sound: '/ɜː/',
    title: 'Trường hợp 1 · [ir] + phụ âm (trừ R)',
    condition: 'Sau [ir] là 1 phụ âm khác R → cả cụm [ir] đọc /ɜː/',
    formula: '[ir] + PA (≠ r) → /ɜː/',
    examples: [
      { word: 'circular', ipa: '/ˈsɜː.kjʊ.lə/', note: '[ir]+[c] → /ɜː/' },
      { word: 'rebirth', ipa: '/rɪˈbɜːθ/', note: '[ir]+[th] → /ɜː/' },
      { word: 'first', ipa: '/fɜːst/', note: '[ir]+[st] → /ɜː/' },
    ],
    tone: 'rose',
  },
  {
    id: 'ir-end',
    sound: '/ɜː/',
    title: 'Trường hợp 2 · [ir] đứng cuối từ nhấn',
    condition: 'Từ kết thúc luôn bằng [ir] được nhấn → cả [ir] đọc /ɜː/',
    formula: '[ir] cuối từ → /ɜː/',
    examples: [
      { word: 'sir', ipa: '/sɜː/', note: '[ir] cuối từ → /ɜː/' },
      { word: 'stir', ipa: '/stɜː/', note: '[ir] cuối từ → /ɜː/' },
      { word: 'fir', ipa: '/fɜː/', note: '[ir] cuối từ → /ɜː/' },
    ],
    tone: 'amber',
  },
  {
    id: 'ir-na',
    sound: '/aɪə/',
    title: 'Trường hợp 3 · [ir] + nguyên âm',
    condition: 'Ngay sau [ir] là nguyên âm ([e], [ing]...) → đọc /aɪə/',
    formula: '[ir] + nguyên âm → /aɪə/',
    examples: [
      { word: 'require', ipa: '/rɪˈkwaɪə/', note: '[ir]+[e] → /aɪə/, [qu]→/kw/' },
      { word: 'retiring', ipa: '/rɪˈtaɪə.rɪŋ/', note: '[ir]+[ing] → /aɪə/' },
      { word: 'enquiring', ipa: '/ɪnˈkwaɪə.rɪŋ/', note: '[ir]+[ing] → /aɪə/' },
    ],
    tone: 'emerald',
  },
];

export const B128_MINDMAP: MindmapNode411[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: '[re] – Trọng âm ở âm (2)',
    detail: 'Từ 2 âm tiết có tiền tố [re] ở đầu → trọng âm ở âm tiết thứ hai [qui].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [ir]',
    rule: '[ir] + nguyên âm',
    detail: 'Sau [ir] là nguyên âm [e] (TH 3) → [ir] đọc là /aɪə/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [qu]',
    rule: '[qu] đọc là /kw/',
    detail: '[qu] đứng đầu/giữa từ đọc /kw/ → [quire] đọc /ˈkwaɪə/ (chú ý [que] cuối đọc /k/).',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [re]',
    rule: '[e] không nhấn, [e] đọc là /ɪ/',
    detail: 'Ghép 2 âm tiết: /rɪ/ (huyền) + /ˈkwaɪə/ → /rɪˈkwaɪə/.',
    tone: 'indigo',
  },
];

export const B128_PRACTICE_WORDS: PracticeWord411[] = [
  // Bảng ① (Trang 429)
  { word: 'rebirth', ipa: '/rɪˈbɜːθ/', sound: '/ɜː/', stressHint: '[ir]+PA [th] → /ɜː/', table: 1 },
  { word: 'require', ipa: '/rɪˈkwaɪə/', sound: '/aɪə/', stressHint: '[ir]+[e] → /aɪə/, [qu] → /kw/', table: 1 },
  { word: 'requiring', ipa: '/rɪˈkwaɪə.rɪŋ/', sound: '/aɪə/', stressHint: '[re]+NA+[ing] nhấn âm 2 · [ir]+[i] → /aɪə/', table: 1 },
  { word: 'respire', ipa: '/rɪˈspaɪə/', sound: '/aɪə/', stressHint: '[ir]+[e] → /aɪə/', table: 1 },
  { word: 'reusing', ipa: '/rɪˈjuː.zɪŋ/', sound: '/juː/', stressHint: '[u]+1 PA+[ing] → /juː/', table: 1 },
  { word: 'retire', ipa: '/rɪˈtaɪə/', sound: '/aɪə/', stressHint: '[ir]+[e] → /aɪə/', table: 1 },
  { word: 'retiring', ipa: '/rɪˈtaɪə.rɪŋ/', sound: '/aɪə/', stressHint: '[ir]+[ing] → /aɪə/', table: 1 },
  { word: 'rewire', ipa: '/rɪˈwaɪə/', sound: '/aɪə/', stressHint: '[ir]+[e] → /aɪə/', table: 1 },
  { word: 'rewiring', ipa: '/rɪˈwaɪə.rɪŋ/', sound: '/aɪə/', stressHint: '[ir]+[ing] → /aɪə/', table: 1 },
  { word: 'resume', ipa: '/rɪˈzjuːm/', sound: '/juː/', stressHint: '[u]+1 PA+[e] → /juː/, [s] giữa 2 NA → /z/', table: 1 },
  { word: 'resuming', ipa: '/rɪˈzjuː.mɪŋ/', sound: '/juː/', stressHint: '[u]+1 PA+[ing] → /juː/', table: 1 },
  { word: 'retune', ipa: '/rɪˈtjuːn/', sound: '/juː/', stressHint: '[u]+1 PA+[e] → /juː/', table: 1 },
  { word: 'rebuff', ipa: '/rɪˈbʌf/', sound: '/ʌ/', stressHint: '[u]+2 PA [ff] → /ʌ/', table: 1 },
  { word: 'rebuking', ipa: '/rɪˈbjuː.kɪŋ/', sound: '/juː/', stressHint: '[u]+1 PA+[ing] → /juː/', table: 1 },
  { word: 'rebut', ipa: '/rɪˈbʌt/', sound: '/ʌ/', stressHint: '[u]+1 PA cuối → /ʌ/', table: 1 },
  { word: 'rebuke', ipa: '/rɪˈbjuːk/', sound: '/juː/', stressHint: '[u]+1 PA+[e] → /juː/', table: 1 },
  { word: 'recite', ipa: '/rɪˈsaɪt/', sound: 'Khác', stressHint: '[i]+1 PA+[e] → /aɪ/, [c]+i → /s/', table: 1 },
  { word: 'reciting', ipa: '/rɪˈsaɪ.tɪŋ/', sound: 'Khác', stressHint: '[i]+1 PA+[ing] → /aɪ/', table: 1 },
  { word: 'recluse', ipa: '/rɪˈkluːs/', sound: 'Khác', stressHint: '[u] sau [l] + [se] → /uː/', table: 1 },
  { word: 'retuning', ipa: '/rɪˈtjuː.nɪŋ/', sound: '/juː/', stressHint: '[u]+1 PA+[ing] → /juː/', table: 1 },

  // Bảng ② (Trang 429)
  { word: 'recline', ipa: '/rɪˈklaɪn/', sound: 'Khác', stressHint: '[i]+1 PA+[e] → /aɪ/', table: 2 },
  { word: 'reclining', ipa: '/rɪˈklaɪ.nɪŋ/', sound: 'Khác', stressHint: '[i]+1 PA+[ing] → /aɪ/', table: 2 },
  { word: 'rebuild', ipa: '/rɪˈbɪld/', sound: 'Khác', stressHint: 'gốc build ([ui]→/ɪ/)', table: 2 },
  { word: 'rebuffing', ipa: '/rɪˈbʌ.fɪŋ/', sound: '/ʌ/', stressHint: '[u]+2 PA [ff] → /ʌ/', table: 2 },
  { word: 'rebuilt', ipa: '/rɪˈbɪlt/', sound: 'Khác', stressHint: 'gốc built ([ui]→/ɪ/)', table: 2 },
  { word: 'rebutting', ipa: '/rɪˈbʌ.tɪŋ/', sound: '/ʌ/', stressHint: '[u]+2 PA [tt] → /ʌ/', table: 2 },
  { word: 'recruit', ipa: '/rɪˈkruːt/', sound: 'Khác', stressHint: '[ui] sau [r] → /uː/', table: 2 },
  { word: 'recruiting', ipa: '/rɪˈkruː.tɪŋ/', sound: 'Khác', stressHint: '[ui] sau [r] → /uː/', table: 2 },
  { word: 'repulse', ipa: '/rɪˈpʌls/', sound: '/ʌ/', stressHint: '[u]+2 PA [ls] → /ʌ/', table: 2 },
  { word: 'repulsing', ipa: '/rɪˈpʌl.sɪŋ/', sound: '/ʌ/', stressHint: '[u]+2 PA [ls] → /ʌ/', table: 2 },
  { word: 'result', ipa: '/rɪˈzʌlt/', sound: '/ʌ/', stressHint: '[u]+2 PA [lt] → /ʌ/, [s] giữa 2 NA → /z/', table: 2 },
  { word: 'resulting', ipa: '/rɪˈzʌl.tɪŋ/', sound: '/ʌ/', stressHint: '[u]+2 PA [lt] → /ʌ/', table: 2 },
  { word: 'reduce', ipa: '/rɪˈdjuːs/', sound: '/juː/', stressHint: '[u]+1 PA+[e] → /juː/', table: 2 },
  { word: 'reducing', ipa: '/rɪˈdjuː.sɪŋ/', sound: '/juː/', stressHint: '[u]+1 PA+[ing] → /juː/', table: 2 },
  { word: 'refuse', ipa: '/rɪˈfjuːz/', sound: '/juː/', stressHint: '[u]+1 PA+[e] → /juː/, [s]→/z/', table: 2 },
  { word: 'refusing', ipa: '/rɪˈfjuː.zɪŋ/', sound: '/juː/', stressHint: '[u]+1 PA+[ing] → /juː/', table: 2 },
  { word: 'refute', ipa: '/rɪˈfjuːt/', sound: '/juː/', stressHint: '[u]+1 PA+[e] → /juː/', table: 2 },
  { word: 'refuting', ipa: '/rɪˈfjuː.tɪŋ/', sound: '/juː/', stressHint: '[u]+1 PA+[ing] → /juː/', table: 2 },
  { word: 'repute', ipa: '/rɪˈpjuːt/', sound: '/juː/', stressHint: '[u]+1 PA+[e] → /juː/', table: 2 },
  { word: 'reuse', ipa: '/rɪˈjuːz/', sound: '/juː/', stressHint: '[u]+1 PA+[e] → /juː/', table: 2 },
];

// =========================================================================
// CHẶNG 7 · TRANG 430–431 · BÀI 129 (enquiring – encoder) + QUIZ 8 CÂU
// =========================================================================

export const B129_MINDMAP: MindmapNode411[] = [
  {
    step: 1,
    label: 'Trọng âm',
    rule: '[en-ing] – Trọng âm ở âm (2)',
    detail: 'Từ 3 âm tiết dạng [en] + nguyên âm + [ing] → trọng âm rơi vào âm tiết thứ hai [qui].',
    tone: 'rose',
  },
  {
    step: 2,
    label: 'Âm [ir]',
    rule: '[ir] + nguyên âm',
    detail: 'Sau [ir] là [ing] → [ir] đọc là /aɪə/.',
    tone: 'amber',
  },
  {
    step: 3,
    label: 'Âm [qu]',
    rule: '[qu] đọc là /kw/',
    detail: 'Ghép [qu] + /aɪə/ → /ˈkwaɪə/ → [quiring] đọc /ˈkwaɪə.rɪŋ/.',
    tone: 'emerald',
  },
  {
    step: 4,
    label: 'Âm [en]',
    rule: '[e] không nhấn, [e] đọc là /ɪ/',
    detail: 'Tiền tố [en] không nhấn đọc nhẹ /ɪn/ (huyền) → /ɪnˈkwaɪə.rɪŋ/.',
    tone: 'indigo',
  },
];

export const B129_EXCEPTIONS: ExceptionWord411[] = [
  { word: 'enter', ipa: '/ˈen.tə/', note: 'Động từ rất quen thuộc — nhấn âm 1 /ˈen/' },
  { word: 'entrance', ipa: '/ˈen.trəns/', note: 'Danh từ "lối vào" — nhấn âm 1 /ˈen/' },
  { word: 'entry', ipa: '/ˈen.tri/', note: 'Từ 2 âm tiết đuôi [y] — nhấn âm 1 /ˈen/' },
  { word: 'endgame', ipa: '/ˈend.ɡeɪm/', note: 'Từ ghép (end + game) — nhấn âm 1 /ˈend/' },
];

export const P411_431_RAPID_QUIZ: QuizQuestion411[] = [
  {
    word: 'negligent',
    ipa: '/ˈneɡ.lɪ.dʒənt/',
    prompt: 'Trong từ "negligent", hai chữ [g] đọc giống hay khác nhau?',
    options: [
      'Khác nhau: [g] đầu + [l] → /ɡ/; [g] sau + [e] → /dʒ/',
      'Giống nhau: cả hai đều đọc /ɡ/',
      'Giống nhau: cả hai đều đọc /dʒ/',
    ],
    correct: 'Khác nhau: [g] đầu + [l] → /ɡ/; [g] sau + [e] → /dʒ/',
    explain: 'Theo sơ đồ Phụ âm [g] (Trang 411): [g]+[e, i, y] → /dʒ/; trường hợp còn lại (trước [l]) giữ /ɡ/.',
  },
  {
    word: 'invite',
    ipa: '/ɪnˈvaɪt/',
    prompt: 'Tại sao "invite" nhấn âm 2 và đọc /aɪ/, còn "income" lại nhấn âm 1?',
    options: [
      'invite theo quy luật [in] 2 âm tiết + [i]+1 PA+[e]; income là 1 trong 4 ngoại lệ Trang 414',
      'invite có đuôi [te]',
      'income là từ 3 âm tiết',
    ],
    correct: 'invite theo quy luật [in] 2 âm tiết + [i]+1 PA+[e]; income là 1 trong 4 ngoại lệ Trang 414',
    explain: 'Bài 124: từ 2 âm tiết có [in] đầu nhấn âm 2 (invite, infringe), trừ nhóm ngoại lệ (income, increase [n], info, injure, insight, instant, instinct).',
  },
  {
    word: 'discard',
    ipa: '/ˈdɪs.kɑːd/ vs /dɪˈskɑːd/',
    prompt: 'Khi chuyển từ Danh từ sang Động từ (Trang 418), trọng âm của "discard" thay đổi thế nào?',
    options: [
      'Danh từ nhấn âm 1 /ˈdɪs.kɑːd/ · Động từ nhấn âm 2 /dɪˈskɑːd/',
      'Cả Danh từ và Động từ đều nhấn âm 2',
      'Danh từ nhấn âm 2 · Động từ nhấn âm 1',
    ],
    correct: 'Danh từ nhấn âm 1 /ˈdɪs.kɑːd/ · Động từ nhấn âm 2 /dɪˈskɑːd/',
    explain: 'Trang 418 nêu rõ 2 cặp chuyển trọng âm: discard [n]/[v] và discord [n]/[v] — Danh từ nhấn âm 1, Động từ nhấn âm 2.',
  },
  {
    word: 'early',
    ipa: '/ˈɜː.li/',
    prompt: 'So với "endearing" (/ɪnˈdɪə.rɪŋ/), vì sao cụm [ear] trong "early" đọc là /ɜː/?',
    options: [
      'Vì early là [ear] + phụ âm [l] → /ɜː/, còn endearing là [ear] + nguyên âm [i] → /ɪə/',
      'Vì early là ngoại lệ giống heart',
      'Vì early có đuôi [ly]',
    ],
    correct: 'Vì early là [ear] + phụ âm [l] → /ɜː/, còn endearing là [ear] + nguyên âm [i] → /ɪə/',
    explain: 'Bài 126 (Trang 419): [ear]+PA (trừ R) → /ɜː/ (early, learn, earth, search); [ear]+NA hoặc cuối từ → /ɪə/ (endearing, appear, dear).',
  },
  {
    word: 'heart',
    ipa: '/hɑːt/',
    prompt: 'Nhóm ngoại lệ [ear] trên Trang 420 gồm "bear, pear, swear, wear" đọc /eə/ — còn "heart, hearty, hearken" đọc thành âm gì?',
    options: ['/ɑː/ (ngoại lệ đặc biệt)', '/ɜː/ (như earth)', '/ɪə/ (như beard)'],
    correct: '/ɑː/ (ngoại lệ đặc biệt)',
    explain: 'Trang 420 liệt kê 4 ngoại lệ riêng của [ear]: beard (/bɪəd/) và bộ ba hearken, heart, hearty (/ɑː/).',
  },
  {
    word: 'vocabulary',
    ipa: '/vəʊˈkæ.bjʊ.lə.ri/',
    prompt: 'Nhờ dấu hiệu nào của Bài 127 (Trang 423–426) mà ta biết ngay "vocabulary" nhấn ở [ca]?',
    options: [
      'Từ có chứa [ula] → trọng âm rơi ngay trước [ula] là âm [ca]',
      'Từ kết thúc bằng [y] → nhấn âm đầu tiên',
      'Từ có tiền tố [vo]',
    ],
    correct: 'Từ có chứa [ula] → trọng âm rơi ngay trước [ula] là âm [ca]',
    explain: 'Bài 127: mọi từ chứa [ula] đều nhấn ngay trước [ula] (circular, regular, molecular, spectacular, vocabulary, triangular).',
  },
  {
    word: 'require',
    ipa: '/rɪˈkwaɪə/',
    prompt: 'Trong Phần X (Bài 127–128), vì sao [ir] trong "circular" đọc /ɜː/ còn trong "require" đọc /aɪə/?',
    options: [
      'circular là [ir] + phụ âm [c] → /ɜː/; require là [ir] + nguyên âm [e] → /aɪə/',
      'require có cụm [qu] nên đổi âm',
      'circular có 3 âm tiết',
    ],
    correct: 'circular là [ir] + phụ âm [c] → /ɜː/; require là [ir] + nguyên âm [e] → /aɪə/',
    explain: 'Quy luật Phần X [ir]: [ir]+PA (trừ R) hoặc cuối từ → /ɜː/ (circular, rebirth); [ir]+nguyên âm → /aɪə/ (require, retiring, enquiring).',
  },
  {
    word: 'entrance',
    ipa: '/ˈen.trəns/',
    prompt: 'Trong 4 từ sau bắt đầu bằng [en], từ nào KHÔNG nhấn âm 2 theo quy luật Bài 129?',
    options: ['entrance (/ˈen.trəns/)', 'enquiring (/ɪnˈkwaɪə.rɪŋ/)', 'encoder (/ɪnˈkəʊ.də/)'],
    correct: 'entrance (/ˈen.trəns/)',
    explain: 'Trang 431 liệt kê 4 ngoại lệ của [en] nhấn âm 1: enter, entrance, entry, endgame.',
  },
];
