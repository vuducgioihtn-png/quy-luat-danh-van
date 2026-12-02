// Data for Printed Pages 521–542 (PDF pages 524–545, offset +3)
// Hoàn tất Phần XIII: Quy Luật Tổng Hợp (Bài 156 tiếp – Bài 163 · Kết thúc trọn bộ sách 13 Phần · 163 Bài)

export interface PracticeWord521 {
  word: string;
  ipa: string;
  table: 1 | 2 | 3;
  soundTag: string;
  ruleTip: string;
}

export interface MindmapNode521 {
  step: string;
  label: string;
  detail: string;
  tone: 'blue' | 'amber' | 'emerald' | 'slate';
}

export interface ExceptionWord521 {
  word: string;
  ipa: string;
  note: string;
}

export interface BranchItem521 {
  id: string;
  ipa: string;
  title: string;
  rule: string;
  examples: { word: string; ipa: string; highlight: string }[];
  tone: 'blue' | 'emerald' | 'amber' | 'slate';
}

export interface RapidQuiz521 {
  id: string;
  word: string;
  ipa: string;
  question: string;
  options: string[];
  correct: string;
  explain: string;
}

// ============================================================================
// CHẶNG 1 · TRANG 521–522 — BÀI 156 (TIẾP): surround – support & TH [ou]
// ============================================================================

export const B156_MINDMAP: MindmapNode521[] = [
  { step: '1', label: 'Trọng âm', detail: 'Quy luật dấu hiệu [su] ở đầu từ 2 âm tiết → nhấn âm 2 [round]', tone: 'blue' },
  { step: '2', label: 'Âm [ou]', detail: 'Quy luật chung [ou] đọc là /aʊ/ → /ˈraʊnd/', tone: 'amber' },
  { step: '3', label: 'Âm [rr]', detail: 'Hai phụ âm giống nhau [rr] đọc thành 1 âm /r/', tone: 'emerald' },
  { step: '4', label: 'Âm [u]', detail: '[u] không nhấn trọng âm đọc là /ə/ → /səˈraʊnd/', tone: 'slate' },
];

export const B156_OU_SHORT_U_WORDS: ExceptionWord521[] = [
  { word: 'country', ipa: '/ˈkʌn.tri/', note: '[ou] đọc /ʌ/ — từ thông dụng cần nhớ mặt chữ.' },
  { word: 'couple', ipa: '/ˈkʌ.pəl/', note: '[ou] đọc /ʌ/, đuôi [le] → /pəl/.' },
  { word: 'enough', ipa: '/ɪˈnʌf/', note: '[ou] đọc /ʌ/, cụm [gh] cuối từ đọc /f/.' },
  { word: 'rough', ipa: '/rʌf/', note: '[ou] đọc /ʌ/, [gh] → /f/.' },
  { word: 'cousin', ipa: '/ˈkʌ.zən/', note: '[ou] đọc /ʌ/, [s] giữa 2 nguyên âm → /z/.' },
  { word: 'southern', ipa: '/ˈsʌ.ðən/', note: '[ou] đọc /ʌ/, [th] đọc /ð/ (khác với south /saʊθ/).' },
  { word: 'double', ipa: '/ˈdʌ.bəl/', note: '[ou] đọc /ʌ/, đuôi [le] → /bəl/.' },
  { word: 'touch', ipa: '/tʌtʃ/', note: '[ou] đọc /ʌ/, [ch] → /tʃ/.' },
  { word: 'tough', ipa: '/tʌf/', note: '[ou] đọc /ʌ/, [gh] → /f/.' },
  { word: 'trouble', ipa: '/ˈtrʌ.bəl/', note: '[ou] đọc /ʌ/, đuôi [le] → /bəl/.' },
  { word: 'young', ipa: '/jʌŋ/', note: '[ou] đọc /ʌ/, [ng] → /ŋ/.' },
  { word: 'couplet', ipa: '/ˈkʌp.lɪt/', note: '[ou] đọc /ʌ/, gốc từ couple.' },
];

export const B156_PRACTICE_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 522 (20 từ)
  { word: 'doubt', ipa: '/daʊt/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/, câm [b]' },
  { word: 'found', ipa: '/faʊnd/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'couch', ipa: '/kaʊtʃ/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'blouse', ipa: '/blaʊz/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/, [se] → /z/' },
  { word: 'bounce', ipa: '/baʊns/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/, [ce] → /s/' },
  { word: 'crouch', ipa: '/kraʊtʃ/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'flounce', ipa: '/flaʊns/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'foul', ipa: '/faʊl/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'cloud', ipa: '/klaʊd/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'drought', ipa: '/draʊt/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/, câm [gh]' },
  { word: 'count', ipa: '/kaʊnt/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'doughty', ipa: '/ˈdaʊ.ti/', table: 1, soundTag: '/aʊ/', ruleTip: '2 âm tiết đuôi [y] · nhấn [dough] /aʊ/' },
  { word: 'about', ipa: '/əˈbaʊt/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [bout] /aʊ/' },
  { word: 'account', ipa: '/əˈkaʊnt/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [count] /aʊ/' },
  { word: 'around', ipa: '/əˈraʊnd/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [round] /aʊ/' },
  { word: 'arouse', ipa: '/əˈraʊz/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [rouse] /aʊ/' },
  { word: 'abound', ipa: '/əˈbaʊnd/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [bound] /aʊ/' },
  { word: 'announce', ipa: '/əˈnaʊns/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [nounce] /aʊ/' },
  { word: 'aloud', ipa: '/əˈlaʊd/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [loud] /aʊ/' },
  { word: 'amount', ipa: '/əˈmaʊnt/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [mount] /aʊ/' },
  // Bảng ② — Trang 522 (20 từ)
  { word: 'arousal', ipa: '/əˈraʊ.zəl/', table: 2, soundTag: '/aʊ/', ruleTip: 'Đuôi [sal] · nhấn [rou] /aʊ/' },
  { word: 'astound', ipa: '/əˈstaʊnd/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [stound]' },
  { word: 'befoul', ipa: '/bɪˈfaʊl/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [be] · nhấn âm 2 [foul]' },
  { word: 'bounty', ipa: '/ˈbaʊn.ti/', table: 2, soundTag: '/aʊ/', ruleTip: '2 âm tiết đuôi [ty] · nhấn [boun]' },
  { word: 'confound', ipa: '/kənˈfaʊnd/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [con] · nhấn âm 2 [found]' },
  { word: 'aground', ipa: '/əˈɡraʊnd/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [a] · nhấn âm 2 [ground]' },
  { word: 'carouse', ipa: '/kəˈraʊz/', table: 2, soundTag: '/aʊ/', ruleTip: 'Nhấn âm 2 [rouse] · [ou] → /aʊ/' },
  { word: 'demount', ipa: '/dɪˈmaʊnt/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [de] · nhấn âm 2 [mount]' },
  { word: 'devout', ipa: '/dɪˈvaʊt/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [de] · nhấn âm 2 [vout]' },
  { word: 'council', ipa: '/ˈkaʊn.səl/', table: 2, soundTag: '/aʊ/', ruleTip: '2 âm tiết đuôi [il] · nhấn [coun]' },
  { word: 'counsel', ipa: '/ˈkaʊn.səl/', table: 2, soundTag: '/aʊ/', ruleTip: '2 âm tiết · nhấn âm 1 [coun]' },
  { word: 'enshroud', ipa: '/ɪnˈʃraʊd/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [en] · nhấn âm 2 [shroud]' },
  { word: 'arousing', ipa: '/əˈraʊ.zɪŋ/', table: 2, soundTag: '/aʊ/', ruleTip: '[a]+NA+[ing] · nhấn âm 2 [rou]' },
  { word: 'county', ipa: '/ˈkaʊn.ti/', table: 2, soundTag: '/aʊ/', ruleTip: '2 âm tiết đuôi [ty] · nhấn [coun]' },
  { word: 'espouse', ipa: '/ɪˈspaʊz/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [e] · nhấn âm 2 [spouse]' },
  { word: 'expound', ipa: '/ɪkˈspaʊnd/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [ex] · nhấn âm 2 [pound]' },
  { word: 'accountant', ipa: '/əˈkaʊn.tənt/', table: 2, soundTag: '/aʊ/', ruleTip: 'Đuôi [ant] · nhấn [coun] /aʊ/' },
  { word: 'boundary', ipa: '/ˈbaʊn.də.ri/', table: 2, soundTag: '/aʊ/', ruleTip: 'Đuôi [ary] · nhấn [boun] /aʊ/' },
  { word: 'denounce', ipa: '/dɪˈnaʊns/', table: 2, soundTag: '/aʊ/', ruleTip: 'Tiền tố [de] · nhấn âm 2 [nounce]' },
  { word: 'abounding', ipa: '/əˈbaʊn.dɪŋ/', table: 2, soundTag: '/aʊ/', ruleTip: '[a]+NA+[ing] · nhấn âm 2 [boun]' },
];

// ============================================================================
// CHẶNG 2 · TRANG 523–525 — BÀI 157: pronouncing – espousing
// ============================================================================

export const B157_MINDMAP: MindmapNode521[] = [
  { step: '1', label: 'Trọng âm', detail: '3 âm tiết [pro] + nguyên âm + [ing] → nhấn âm tiết (2) [noun]', tone: 'blue' },
  { step: '2', label: 'Âm [ou]', detail: 'Quy luật chung [ou] đọc là /aʊ/ → /ˈnaʊn/', tone: 'amber' },
  { step: '3', label: 'Âm [c]', detail: '[c] đi với [i] → đọc là /s/ (/sɪŋ/)', tone: 'emerald' },
  { step: '4', label: 'Âm [pro]', detail: '[o] không nhấn trọng âm → đọc /ə/ (/prəˈnaʊn.sɪŋ/)', tone: 'slate' },
];

export const B157_EXCEPTIONS: ExceptionWord521[] = [
  { word: 'cough', ipa: '/kɒf/', note: '[ou] đọc /ɒ/, [gh] đọc /f/.' },
  { word: 'bought', ipa: '/bɔːt/', note: 'Cụm [ought] đọc /ɔːt/, câm [gh].' },
  { word: 'brought', ipa: '/brɔːt/', note: 'Cụm [ought] đọc /ɔːt/, câm [gh].' },
  { word: 'cousin', ipa: '/ˈkʌ.zn/', note: '[ou] đọc /ʌ/.' },
  { word: 'coupon', ipa: '/ˈkuː.pɒn/', note: '[ou] đọc /uː/ (gốc Pháp).' },
  { word: 'processing', ipa: '/ˈprəʊ.se.sɪŋ/', note: 'Nhấn âm 1 [pro] /ˈprəʊ/ thay vì âm 2.' },
  { word: 'group', ipa: '/ɡruːp/', note: '[ou] đọc /uː/.' },
  { word: 'acoustic', ipa: '/əˈkuː.stɪk/', note: '[ou] đọc /uː/, nhấn trước [ic].' },
];

export const B157_PRACTICE_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 525 (16 từ)
  { word: 'south', ipa: '/saʊθ/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/, [th] → /θ/' },
  { word: 'round', ipa: '/raʊnd/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'proud', ipa: '/praʊd/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'mouth', ipa: '/maʊθ/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/, [th] → /θ/' },
  { word: 'mouse', ipa: '/maʊs/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'pounce', ipa: '/paʊns/', table: 1, soundTag: '/aʊ/', ruleTip: '1 âm tiết · [ou] → /aʊ/' },
  { word: 'without', ipa: '/wɪˈðaʊt/', table: 1, soundTag: '/aʊ/', ruleTip: 'Nhấn âm 2 [out] · [th] → /ð/' },
  { word: 'voucher', ipa: '/ˈvaʊ.tʃə/', table: 1, soundTag: '/aʊ/', ruleTip: '2 âm tiết đuôi [er] · nhấn [vou]' },
  { word: 'thousand', ipa: '/ˈθaʊ.zənd/', table: 1, soundTag: '/aʊ/', ruleTip: 'Nhấn âm 1 [thou] · [ou] → /aʊ/' },
  { word: 'rebound', ipa: '/rɪˈbaʊnd/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [re] · nhấn âm 2 [bound]' },
  { word: 'redound', ipa: '/rɪˈdaʊnd/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [re] · nhấn âm 2 [dound]' },
  { word: 'renounce', ipa: '/rɪˈnaʊns/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [re] · nhấn âm 2 [nounce]' },
  { word: 'pronounce', ipa: '/prəˈnaʊns/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [pro] · nhấn âm 2 [nounce]' },
  { word: 'profound', ipa: '/prəˈfaʊnd/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [pro] · nhấn âm 2 [found]' },
  { word: 'surmount', ipa: '/səˈmaʊnt/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [su] · nhấn âm 2 [mount]' },
  { word: 'redoubt', ipa: '/rɪˈdaʊt/', table: 1, soundTag: '/aʊ/', ruleTip: 'Tiền tố [re] · nhấn âm 2 [doubt], câm [b]' },
  // Bảng ② — Trang 525 (24 từ — [su/re/pro] + NA + [ing])
  { word: 'surrounding', ipa: '/səˈraʊn.dɪŋ/', table: 2, soundTag: '/aʊ/', ruleTip: '[su]+NA+[ing] · nhấn âm 2 [roun]' },
  { word: 'surmounting', ipa: '/səˈmaʊn.tɪŋ/', table: 2, soundTag: '/aʊ/', ruleTip: '[su]+NA+[ing] · nhấn âm 2 [moun]' },
  { word: 'rebounding', ipa: '/rɪˈbaʊn.dɪŋ/', table: 2, soundTag: '/aʊ/', ruleTip: '[re]+NA+[ing] · nhấn âm 2 [boun]' },
  { word: 'propounding', ipa: '/prəˈpaʊn.dɪŋ/', table: 2, soundTag: '/aʊ/', ruleTip: '[pro]+NA+[ing] · nhấn âm 2 [poun]' },
  { word: 'resounding', ipa: '/rɪˈzaʊn.dɪŋ/', table: 2, soundTag: '/aʊ/', ruleTip: '[re]+NA+[ing] · nhấn âm 2 [soun]' },
  { word: 'renouncing', ipa: '/rɪˈnaʊn.sɪŋ/', table: 2, soundTag: '/aʊ/', ruleTip: '[re]+NA+[ing] · nhấn âm 2 [noun]' },
  { word: 'prostrating', ipa: '/prɒˈstreɪ.tɪŋ/', table: 2, soundTag: '/eɪ/', ruleTip: '[pro]+NA+[ing] · [a]+1PA+[i] → /eɪ/' },
  { word: 'protecting', ipa: '/prəˈtek.tɪŋ/', table: 2, soundTag: '/e/', ruleTip: '[pro]+NA+[ing] · [e]+2PA → /e/' },
  { word: 'proceeding', ipa: '/prəˈsiː.dɪŋ/', table: 2, soundTag: '/iː/', ruleTip: '[pro]+NA+[ing] · [ee] → /iː/' },
  { word: 'proclaiming', ipa: '/prəˈkleɪ.mɪŋ/', table: 2, soundTag: '/eɪ/', ruleTip: '[pro]+NA+[ing] · [ai] → /eɪ/' },
  { word: 'procuring', ipa: '/prəˈkjʊə.rɪŋ/', table: 2, soundTag: '/jʊə/', ruleTip: '[pro]+NA+[ing] · [ur]+i → /jʊə/' },
  { word: 'producing', ipa: '/prəˈdjuː.sɪŋ/', table: 2, soundTag: '/juː/', ruleTip: '[pro]+NA+[ing] · [u]+1PA+i → /juː/' },
  { word: 'professing', ipa: '/prəˈfe.sɪŋ/', table: 2, soundTag: '/e/', ruleTip: '[pro]+NA+[ing] · [e]+ss → /e/' },
  { word: 'progressing', ipa: '/prəʊˈɡre.sɪŋ/', table: 2, soundTag: '/e/', ruleTip: '[pro]+NA+[ing] · [e]+ss → /e/' },
  { word: 'projecting', ipa: '/prəˈdʒek.tɪŋ/', table: 2, soundTag: '/e/', ruleTip: '[pro]+NA+[ing] · [e]+2PA → /e/' },
  { word: 'prolonging', ipa: '/prəʊˈlɒ.ŋɪŋ/', table: 2, soundTag: '/ɒ/', ruleTip: '[pro]+NA+[ing] · [o]+ng → /ɒ/' },
  { word: 'promoting', ipa: '/prəˈməʊ.tɪŋ/', table: 2, soundTag: '/əʊ/', ruleTip: '[pro]+NA+[ing] · [o]+1PA+i → /əʊ/' },
  { word: 'propelling', ipa: '/prəˈpe.lɪŋ/', table: 2, soundTag: '/e/', ruleTip: '[pro]+NA+[ing] · [e]+ll → /e/' },
  { word: 'proposing', ipa: '/prəˈpəʊ.zɪŋ/', table: 2, soundTag: '/əʊ/', ruleTip: '[pro]+NA+[ing] · [o]+1PA+i → /əʊ/' },
  { word: 'prospecting', ipa: '/prəˈspek.tɪŋ/', table: 2, soundTag: '/e/', ruleTip: '[pro]+NA+[ing] · [e]+2PA → /e/' },
  { word: 'protruding', ipa: '/prəˈtruː.dɪŋ/', table: 2, soundTag: '/uː/', ruleTip: '[pro]+NA+[ing] · [r]+[u] → /uː/' },
  { word: 'provoking', ipa: '/prəˈvəʊ.kɪŋ/', table: 2, soundTag: '/əʊ/', ruleTip: '[pro]+NA+[ing] · [o]+1PA+i → /əʊ/' },
  { word: 'providing', ipa: '/prəˈvaɪ.dɪŋ/', table: 2, soundTag: '/aɪ/', ruleTip: '[pro]+NA+[ing] · [i]+1PA+i → /aɪ/' },
  { word: 'pronouncing', ipa: '/prəˈnaʊn.sɪŋ/', table: 2, soundTag: '/aʊ/', ruleTip: '[pro]+NA+[ing] · [ou] → /aʊ/' },
];

// ============================================================================
// CHẶNG 3 · TRANG 526–530 — BÀI 158: therapist – economist & Sơ đồ [th]
// ============================================================================

export const B158_TH_BRANCHES: BranchItem521[] = [
  {
    id: 'voiced',
    ipa: '/ð/',
    title: 'Nhánh 1: Đọc là /ð/ (hữu thanh — 4 dấu hiệu)',
    rule: 'Gồm 4 nhóm: (1) Từ chức năng (this, that, then, they...); (2) [rth] nằm giữa 2 nguyên âm (northern, worthy, further); (3) [ithm] đọc /ɪ.ðəm/ (rhythm); (4) [ther] ở cuối từ (father, mother, weather, together).',
    examples: [
      { word: 'weather', ipa: '/ˈwe.ðə/', highlight: 'Đuôi [ther] → /ð/' },
      { word: 'rhythm', ipa: '/ˈrɪ.ðəm/', highlight: '[ithm] → /ɪ.ðəm/' },
      { word: 'northern', ipa: '/ˈnɔː.ðən/', highlight: '[rth] giữa 2 NA → /ð/' },
      { word: 'breathe', ipa: '/briːð/', highlight: 'Động từ [the] → /ð/' },
    ],
    tone: 'emerald',
  },
  {
    id: 'voiceless',
    ipa: '/θ/',
    title: 'Nhánh 2: Đọc là /θ/ (vô thanh — Trường hợp còn lại)',
    rule: 'Khi [th] KHÔNG thuộc 4 dấu hiệu của nhánh /ð/ (đứng đầu danh/tính/động từ thường hoặc cuối từ không có [e]) → đọc là /θ/.',
    examples: [
      { word: 'therapist', ipa: '/ˈθe.rə.pɪst/', highlight: 'Không thuộc nhóm /ð/ → /θ/' },
      { word: 'bath', ipa: '/bɑːθ/', highlight: '[th] cuối danh từ → /θ/' },
      { word: 'author', ipa: '/ˈɔː.θə/', highlight: '[th] + [or] → /θ/' },
      { word: 'authentic', ipa: '/ɔːˈθen.tɪk/', highlight: '[th] giữa từ → /θ/' },
    ],
    tone: 'blue',
  },
  {
    id: 'both',
    ipa: '/θ/ & /ð/',
    title: 'Nhánh 3: Một số từ có 2 cách đọc (/θ/ hoặc /ð/)',
    rule: 'Một nhóm nhỏ từ trong tiếng Anh chấp nhận cả hai cách phát âm /θ/ và /ð/ tùy vùng miền hoặc ngữ cảnh (ví dụ: with, booth, smooth/soothe cần lưu ý biến thể).',
    examples: [
      { word: 'with', ipa: '/wɪð/ · /wɪθ/', highlight: 'Cả /ð/ và /θ/ đều gặp' },
      { word: 'booth', ipa: '/buːð/ · /buːθ/', highlight: 'Anh–Anh /ð/, Anh–Mỹ /θ/' },
      { word: 'either', ipa: '/ˈaɪ.ðə/', highlight: 'Đuôi [ther] luôn giữ /ð/' },
    ],
    tone: 'amber',
  },
];

export const B158_MINDMAP: MindmapNode521[] = [
  { step: '1', label: 'Trọng âm', detail: 'Đuôi [ist] · từ có 3 âm tiết → nhấn âm đầu tiên [the]', tone: 'blue' },
  { step: '2', label: 'Âm [e]', detail: '[er] ở trường hợp (3) của sơ đồ (không phải /ɜː/, /ɪə/) → đọc /e/', tone: 'amber' },
  { step: '3', label: 'Âm [th]', detail: '[th] không ở quy luật đọc /ð/ → đọc /θ/', tone: 'emerald' },
  { step: '4', label: 'Âm [ist]', detail: 'Đuôi [ist] luôn đọc là /ɪst/ → /ˈθe.rə.pɪst/', tone: 'slate' },
];

export const B158_EXCEPTIONS: ExceptionWord521[] = [
  { word: 'guitarist', ipa: '/ɡɪˈtɑː.rɪst/', note: '3 âm tiết nhưng nhấn âm 2 [tar] theo gốc guitar.' },
  { word: 'separatist', ipa: '/ˈse.pə.rə.tɪst/', note: '4 âm tiết nhưng nhấn âm 1 [se] thay vì âm 2.' },
  { word: 'positivist', ipa: '/ˈpɒ.zə.tɪ.vɪst/', note: '4 âm tiết nhưng nhấn âm 1 [po] theo gốc positive.' },
  { word: 'militarist', ipa: '/ˈmɪ.lɪ.tə.rɪst/', note: '4 âm tiết nhưng nhấn âm 1 [mi] theo gốc military.' },
];

export const B158_IST_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 529 (20 từ — 3 âm tiết)
  { word: 'activist', ipa: '/ˈæk.tɪ.vɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · nhấn âm 1 [ac] /æ/' },
  { word: 'botanist', ipa: '/ˈbɒ.tə.nɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · nhấn âm 1 [bo] /ɒ/' },
  { word: 'colonist', ipa: '/ˈkɒ.lə.nɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · nhấn âm 1 [co] /ɒ/' },
  { word: 'columnist', ipa: '/ˈkɒ.ləm.nɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · nhấn âm 1 [co] /ɒ/' },
  { word: 'communist', ipa: '/ˈkɒ.mjʊ.nɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · nhấn âm 1 [com] /ɒ/' },
  { word: 'terrorist', ipa: '/ˈte.rə.rɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [e]+rr → /e/' },
  { word: 'pluralist', ipa: '/ˈplʊə.rə.lɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [ur]+a → /ʊə/' },
  { word: 'formalist', ipa: '/ˈfɔː.mə.lɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [or]+PA → /ɔː/' },
  { word: 'herbalist', ipa: '/ˈhɜː.bə.lɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [er]+PA → /ɜː/' },
  { word: 'humorist', ipa: '/ˈhjuː.mə.rɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · nhấn âm 1 [hu] /juː/' },
  { word: 'journalist', ipa: '/ˈdʒɜː.nə.lɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [our]+PA → /ɜː/' },
  { word: 'mechanist', ipa: '/ˈme.kə.nɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [ch] → /k/' },
  { word: 'novelist', ipa: '/ˈnɒ.və.lɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · nhấn âm 1 [no] /ɒ/' },
  { word: 'optimist', ipa: '/ˈɒp.tɪ.mɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · nhấn âm 1 [op] /ɒ/' },
  { word: 'pharmacist', ipa: '/ˈfɑː.mə.sɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [ar]+PA → /ɑː/' },
  { word: 'physicist', ipa: '/ˈfɪ.zɪ.sɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [y] → /ɪ/' },
  { word: 'scientist', ipa: '/ˈsaɪ.ən.tɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [i]+NA → /aɪ/' },
  { word: 'socialist', ipa: '/ˈsəʊ.ʃə.lɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [o]+cia → /əʊ/' },
  { word: 'strategist', ipa: '/ˈstræ.tɪ.dʒɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · nhấn âm 1 [stra] /æ/' },
  { word: 'suffragist', ipa: '/ˈsʌ.frə.dʒɪst/', table: 1, soundTag: '3 âm tiết', ruleTip: '3 âm tiết [ist] · [u]+ff → /ʌ/' },
  // Bảng ② — Trang 529 (15 từ — ≥ 4 âm tiết)
  { word: 'ecologist', ipa: '/ɪˈkɒ.lə.dʒɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [g] trước [ist] · cách 1 âm → [co]' },
  { word: 'exclusivist', ipa: '/ɪksˈkluː.sɪ.vɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [v] trước [ist] · cách 1 âm → [clu]' },
  { word: 'paternalist', ipa: '/pəˈtɜː.nə.lɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [l] trước [ist] · cách 1 âm → [ter]' },
  { word: 'anatomist', ipa: '/əˈnæ.tə.mɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [m] trước [ist] · cách 1 âm → [na]' },
  { word: 'antagonist', ipa: '/ænˈtæ.ɡə.nɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [n] trước [ist] · cách 1 âm → [ta]' },
  { word: 'apologist', ipa: '/əˈpɒ.lə.dʒɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [g] trước [ist] · cách 1 âm → [po]' },
  { word: 'constructivist', ipa: '/kənˈstrʌk.tɪ.vɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [v] trước [ist] · cách 1 âm → [struc]' },
  { word: 'consumerist', ipa: '/kənˈsjuː.mə.rɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [r] trước [ist] · cách 1 âm → [su]' },
  { word: 'determinist', ipa: '/dɪˈtɜː.mɪ.nɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [n] trước [ist] · cách 1 âm → [ter]' },
  { word: 'ethologist', ipa: '/iˈθɒ.lə.dʒɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [g] trước [ist] · cách 1 âm → [tho]' },
  { word: 'evangelist', ipa: '/ɪˈvæn.dʒɪ.lɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [l] trước [ist] · cách 1 âm → [van]' },
  { word: 'geneticist', ipa: '/dʒɪˈne.tɪ.sɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [c] trước [ist] · cách 1 âm → [ne]' },
  { word: 'metallurgist', ipa: '/meˈtæ.lə.dʒɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '4 âm tiết · nhấn [ta] /æ/' },
  { word: 'philologist', ipa: '/fɪˈlɒ.lə.dʒɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [g] trước [ist] · cách 1 âm → [lo]' },
  { word: 'monopolist', ipa: '/məˈnɒ.pə.lɪst/', table: 2, soundTag: '≥ 4 âm tiết', ruleTip: '1 PA [l] trước [ist] · cách 1 âm → [no]' },
];

export const B158_TH_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 530: [th] đọc là /ð/ (32 từ)
  { word: 'breathe', ipa: '/briːð/', table: 1, soundTag: '/ð/', ruleTip: 'Động từ kết thúc [the] → /ð/' },
  { word: 'brother', ipa: '/ˈbrʌ.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'clothe', ipa: '/kləʊð/', table: 1, soundTag: '/ð/', ruleTip: 'Động từ kết thúc [the] → /ð/' },
  { word: 'bathe', ipa: '/beɪð/', table: 1, soundTag: '/ð/', ruleTip: 'Động từ kết thúc [the] → /ð/' },
  { word: 'bathing', ipa: '/ˈbeɪ.ðɪŋ/', table: 1, soundTag: '/ð/', ruleTip: 'Từ gốc bathe + [ing] → /ð/' },
  { word: 'bother', ipa: '/ˈbɒ.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'either', ipa: '/ˈaɪ.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'farther', ipa: '/ˈfɑː.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] + [rth] → /ð/' },
  { word: 'father', ipa: '/ˈfɑː.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'feather', ipa: '/ˈfe.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'further', ipa: '/ˈfɜː.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] + [rth] → /ð/' },
  { word: 'gather', ipa: '/ˈɡæ.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'leather', ipa: '/ˈle.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'mother', ipa: '/ˈmʌ.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'neither', ipa: '/ˈnaɪ.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'northern', ipa: '/ˈnɔː.ðən/', table: 1, soundTag: '/ð/', ruleTip: '[rth] giữa 2 nguyên âm → /ð/' },
  { word: 'another', ipa: '/əˈnʌ.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'other', ipa: '/ˈʌ.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'rather', ipa: '/ˈrɑː.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'rhythm', ipa: '/ˈrɪ.ðəm/', table: 1, soundTag: '/ð/', ruleTip: '[ithm/ythm] → /ɪ.ðəm/' },
  { word: 'scathe', ipa: '/skeɪð/', table: 1, soundTag: '/ð/', ruleTip: 'Động từ [the] → /ð/' },
  { word: 'writhe', ipa: '/raɪð/', table: 1, soundTag: '/ð/', ruleTip: 'Động từ [the] → /ð/' },
  { word: 'teethe', ipa: '/tiːð/', table: 1, soundTag: '/ð/', ruleTip: 'Động từ [the] → /ð/' },
  { word: 'weather', ipa: '/ˈwe.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'withdraw', ipa: '/wɪðˈdrɔː/', table: 1, soundTag: '/ð/', ruleTip: 'Từ chức năng with- → /ð/' },
  { word: 'within', ipa: '/wɪˈðɪn/', table: 1, soundTag: '/ð/', ruleTip: 'Từ chức năng with- → /ð/' },
  { word: 'without', ipa: '/wɪˈðaʊt/', table: 1, soundTag: '/ð/', ruleTip: 'Từ chức năng with- → /ð/' },
  { word: 'worthy', ipa: '/ˈwɜː.ði/', table: 1, soundTag: '/ð/', ruleTip: '[rth] giữa 2 nguyên âm → /ð/' },
  { word: 'southern', ipa: '/ˈsʌ.ðən/', table: 1, soundTag: '/ð/', ruleTip: '[th] giữa 2 nguyên âm → /ð/' },
  { word: 'together', ipa: '/təˈɡe.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  { word: 'although', ipa: '/ɔːlˈðəʊ/', table: 1, soundTag: '/ð/', ruleTip: 'Từ chức năng though → /ð/' },
  { word: 'altogether', ipa: '/ˌɔːl.təˈɡe.ðə/', table: 1, soundTag: '/ð/', ruleTip: 'Đuôi [ther] → /ð/' },
  // Bảng ② — Trang 530: [th] đọc là /θ/ (16 từ)
  { word: 'bath', ipa: '/bɑːθ/', table: 2, soundTag: '/θ/', ruleTip: 'Danh từ [th] cuối → /θ/' },
  { word: 'cloth', ipa: '/klɒθ/', table: 2, soundTag: '/θ/', ruleTip: 'Danh từ [th] cuối → /θ/' },
  { word: 'math', ipa: '/mæθ/', table: 2, soundTag: '/θ/', ruleTip: 'Danh từ [th] cuối → /θ/' },
  { word: 'author', ipa: '/ˈɔː.θə/', table: 2, soundTag: '/θ/', ruleTip: 'Không thuộc nhóm /ð/ → /θ/' },
  { word: 'lethal', ipa: '/ˈliː.θəl/', table: 2, soundTag: '/θ/', ruleTip: 'Không thuộc nhóm /ð/ → /θ/' },
  { word: 'breath', ipa: '/breθ/', table: 2, soundTag: '/θ/', ruleTip: 'Danh từ [th] cuối → /θ/' },
  { word: 'enthuse', ipa: '/ɪnˈθjuːz/', table: 2, soundTag: '/θ/', ruleTip: 'Không thuộc nhóm /ð/ → /θ/' },
  { word: 'athlete', ipa: '/ˈæθ.liːt/', table: 2, soundTag: '/θ/', ruleTip: '[th] trước phụ âm → /θ/' },
  { word: 'empathy', ipa: '/ˈem.pə.θi/', table: 2, soundTag: '/θ/', ruleTip: 'Đuôi [thy] → /θ/' },
  { word: 'athletic', ipa: '/æθˈle.tɪk/', table: 2, soundTag: '/θ/', ruleTip: '[th] trước phụ âm → /θ/' },
  { word: 'ethnic', ipa: '/ˈeθ.nɪk/', table: 2, soundTag: '/θ/', ruleTip: '[th] trước phụ âm → /θ/' },
  { word: 'healthy', ipa: '/ˈhel.θi/', table: 2, soundTag: '/θ/', ruleTip: 'Gốc health + [y] → /θ/' },
  { word: 'earthquake', ipa: '/ˈɜːθ.kweɪk/', table: 2, soundTag: '/θ/', ruleTip: 'Gốc earth → /θ/' },
  { word: 'authentic', ipa: '/ɔːˈθen.tɪk/', table: 2, soundTag: '/θ/', ruleTip: 'Không thuộc nhóm /ð/ → /θ/' },
  { word: 'cathedral', ipa: '/kəˈθiː.drəl/', table: 2, soundTag: '/θ/', ruleTip: 'Không thuộc nhóm /ð/ → /θ/' },
  { word: 'decathlon', ipa: '/dɪˈkæθ.lɒn/', table: 2, soundTag: '/θ/', ruleTip: '[th] trước phụ âm → /θ/' },
];

// ============================================================================
// CHẶNG 4 · TRANG 531–533 — BÀI 159: category – anniversary ([ary, ory])
// ============================================================================

export const B159_MINDMAP: MindmapNode521[] = [
  { step: '1', label: 'Trọng âm', detail: 'Trước [ary] có 2 phụ âm [rs] → nhấn ngay trước nó là [ver]', tone: 'blue' },
  { step: '2', label: 'Âm [er]', detail: '[er] + phụ âm [s] (trừ R) → [er] đọc là /ɜː/', tone: 'amber' },
  { step: '3', label: 'Âm [s]', detail: '[s] sau phụ âm [r] giữ nguyên là /s/', tone: 'emerald' },
  { step: '4', label: 'Âm [a]', detail: '[a] là trọng âm phụ (,) đọc /ˌæ/ → /ˌæ.nɪˈvɜː.sə.ri/', tone: 'slate' },
];

export const B159_EXCEPTIONS: ExceptionWord521[] = [
  { word: 'advisory', ipa: '/ədˈvaɪ.zə.ri/', note: 'Nhấn âm 2 [vi] /aɪ/ theo động từ advise.' },
  { word: 'voluntary', ipa: '/ˈvɒ.lən.tə.ri/', note: 'Trước [ary] có 2 PA [nt] nhưng nhấn âm 1 [vo].' },
  { word: 'legendary', ipa: '/ˈle.dʒən.də.ri/', note: 'Trước [ary] có 2 PA [nd] nhưng nhấn âm 1 [le].' },
  { word: 'necessary', ipa: '/ˈne.sɪ.sə.ri/', note: 'Trước [ary] có 2 PA [ss] nhưng nhấn âm 1 [ne].' },
];

export const B159_PRACTICE_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 533 (20 từ)
  { word: 'accessory', ipa: '/əkˈse.sə.ri/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: 'Trước [ory] có [ss] (2 PA) → nhấn [se]' },
  { word: 'budgetary', ipa: '/ˈbʌ.dʒɪ.tə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ary] → nhấn [bu]' },
  { word: 'compulsory', ipa: '/kəmˈpʌl.sə.ri/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [ls] trước [ory] → nhấn [pul]' },
  { word: 'directory', ipa: '/dɪˈrek.tə.ri/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [ct] trước [ory] → nhấn [rec]' },
  { word: 'corollary', ipa: '/kəˈrɒ.lə.ri/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [ll] trước [ary] → nhấn [ro]' },
  { word: 'coronary', ipa: '/ˈkɒ.rə.nə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [n] trước [ary] → nhấn [co]' },
  { word: 'customary', ipa: '/ˈkʌ.stə.mə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [m] trước [ary] → nhấn [cu]' },
  { word: 'dispensary', ipa: '/dɪsˈpen.sə.ri/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [ns] trước [ary] → nhấn [pen]' },
  { word: 'depositary', ipa: '/dɪˈpɒ.zɪ.tə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ary] → cách 1 âm [po]' },
  { word: 'dietary', ipa: '/ˈdaɪ.ə.tə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ary] → nhấn [di] /aɪ/' },
  { word: 'dormitory', ipa: '/ˈdɔː.mɪ.tri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ory] → nhấn [dor]' },
  { word: 'elementary', ipa: '/ˌe.lɪˈmen.tə.ri/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [nt] trước [ary] → nhấn [men]' },
  { word: 'February', ipa: '/ˈfe.brʊ.ə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: 'Nhấn âm 1 [Fe] /e/' },
  { word: 'infirmary', ipa: '/ɪnˈfɜː.mə.ri/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [rm] trước [ary] → nhấn [fir] /ɜː/' },
  { word: 'January', ipa: '/ˈdʒæ.njʊ.ə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: 'Nhấn âm 1 [Ja] /æ/' },
  { word: 'lavatory', ipa: '/ˈlæ.və.tə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ory] → nhấn [la]' },
  { word: 'military', ipa: '/ˈmɪ.lɪ.tə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ary] → nhấn [mi]' },
  { word: 'monetary', ipa: '/ˈmʌ.nɪ.tə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ary] → nhấn [mo] /ʌ/' },
  { word: 'ordinary', ipa: '/ˈɔː.də.nə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [n] trước [ary] → nhấn [or]' },
  { word: 'purgatory', ipa: '/ˈpɜː.ɡə.tə.ri/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ory] → nhấn [pur] /ɜː/' },
  // Bảng ② — Trang 533 (16 từ)
  { word: 'refractory', ipa: '/rɪˈfræk.tə.ri/', table: 2, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [ct] trước [ory] → nhấn [frac]' },
  { word: 'sanitary', ipa: '/ˈsæ.nɪ.tə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ary] → nhấn [sa]' },
  { word: 'secretary', ipa: '/ˈse.krə.tri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ary] → nhấn [se]' },
  { word: 'confirmatory', ipa: '/kənˈfɜː.mə.tə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: 'Nhấn [fir] /ɜː/ (gốc confirm)' },
  { word: 'solitary', ipa: '/ˈsɒ.lɪ.tə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ary] → nhấn [so]' },
  { word: 'temporary', ipa: '/ˈtem.pə.rə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [r] trước [ary] → nhấn [tem]' },
  { word: 'capillary', ipa: '/kəˈpɪ.lə.ri/', table: 2, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [ll] trước [ary] → nhấn [pi]' },
  { word: 'conservatory', ipa: '/kənˈsɜː.və.tri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: 'Nhấn [ser] /ɜː/ (gốc conserve)' },
  { word: 'accusatory', ipa: '/əˈkjuː.zə.tə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ory] → nhấn [cu] /juː/' },
  { word: 'actuary', ipa: '/ˈæk.tʃʊ.ə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: 'Nhấn âm 1 [ac] /æ/' },
  { word: 'category', ipa: '/ˈkæ.tɪ.ɡə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [g] trước [ory] → nhấn [ca]' },
  { word: 'vocabulary', ipa: '/vəʊˈkæ.b.lə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [l] trước [ary] → nhấn [ca] /æ/' },
  { word: 'anniversary', ipa: '/ˌæ.nɪˈvɜː.sə.ri/', table: 2, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [rs] trước [ary] → nhấn [ver]' },
  { word: 'auditory', ipa: '/ˈɔː.dɪ.tə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ory] → nhấn [au] /ɔː/' },
  { word: 'axillary', ipa: '/ækˈsɪ.lə.ri/', table: 2, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [ll] trước [ary] → nhấn [si]' },
  { word: 'defamatory', ipa: '/dɪˈfæ.mə.tə.ri/', table: 2, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [t] trước [ory] → nhấn [fa]' },
  // Bảng ③ — 3 từ mở rộng dưới cùng Trang 533
  { word: 'confirmatory (nâng cao)', ipa: '/kənˈfɜː.mə.tə.ri/', table: 3, soundTag: '1 PA → cách 1 âm', ruleTip: '5 âm tiết · nhấn [fir] /ɜː/' },
  { word: 'compensatory', ipa: '/kəmˈpen.sə.tə.ri/', table: 3, soundTag: '1 PA → cách 1 âm', ruleTip: '5 âm tiết · nhấn [pen] /e/' },
  { word: 'contributory', ipa: '/kənˈtrɪ.bjʊ.tə.ri/', table: 3, soundTag: '1 PA → cách 1 âm', ruleTip: '5 âm tiết · nhấn [tri] /ɪ/' },
];

// ============================================================================
// CHẶNG 5 · TRANG 534–535 — BÀI 160: QUY LUẬT [ee] → /iː/ & [eer] → /ɪə/
// ============================================================================

export const B160_PRACTICE_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 535 (20 từ)
  { word: 'beech', ipa: '/biːtʃ/', table: 1, soundTag: '/iː/', ruleTip: '[ee]+ch (trừ R) → /iː/' },
  { word: 'cheer', ipa: '/tʃɪə/', table: 1, soundTag: '/ɪə/', ruleTip: '[ee]+[r] → /ɪə/' },
  { word: 'breeze', ipa: '/briːz/', table: 1, soundTag: '/iː/', ruleTip: '[ee]+z → /iː/' },
  { word: 'agree', ipa: '/əˈɡriː/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'beehive', ipa: '/ˈbiː.haɪv/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'beeline', ipa: '/ˈbiː.laɪn/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'beseech', ipa: '/bɪˈsiːtʃ/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'canteen', ipa: '/kænˈtiːn/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'baleen', ipa: '/bəˈliːn/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'career', ipa: '/kəˈrɪə/', table: 1, soundTag: '/ɪə/', ruleTip: 'Nhấn ngay [eer] → /ɪə/' },
  { word: 'asleep', ipa: '/əˈsliːp/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'cheetah', ipa: '/ˈtʃiː.tə/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'decree', ipa: '/dɪˈkriː/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'degree', ipa: '/dɪˈɡriː/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'discreet', ipa: '/dɪˈskriːt/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'exceed', ipa: '/ɪkˈsiːd/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] · [c]+e → /s/' },
  { word: 'esteem', ipa: '/ɪsˈtiːm/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'feedback', ipa: '/ˈfiːd.bæk/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'foresee', ipa: '/fɔːˈsiː/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  { word: 'foreseen', ipa: '/fɔːˈsiːn/', table: 1, soundTag: '/iː/', ruleTip: 'Nhấn ngay [ee] → /iː/' },
  // Bảng ② — Trang 535 (20 từ)
  { word: 'absentee', ipa: '/ˌæb.sənˈtiː/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/, phụ (,) ở [ab]' },
  { word: 'auctioneer', ipa: '/ˌɔːk.ʃəˈnɪə/', table: 2, soundTag: '/ɪə/', ruleTip: 'Nhấn chính [eer] /ɪə/' },
  { word: 'beseeching', ipa: '/bɪˈsiː.tʃɪŋ/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'buccaneer', ipa: '/ˌbʌ.kəˈnɪə/', table: 2, soundTag: '/ɪə/', ruleTip: 'Nhấn chính [eer] /ɪə/' },
  { word: 'commandeer', ipa: '/ˌkɒ.mənˈdɪə/', table: 2, soundTag: '/ɪə/', ruleTip: 'Nhấn chính [eer] /ɪə/' },
  { word: 'disagree', ipa: '/ˌdɪ.səˈɡriː/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'domineer', ipa: '/ˌdɒ.mɪˈnɪə/', table: 2, soundTag: '/ɪə/', ruleTip: 'Nhấn chính [eer] /ɪə/' },
  { word: 'employee', ipa: '/ˌem.plɔɪˈiː/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'enfeeble', ipa: '/ɪnˈfiː.bəl/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'engineer', ipa: '/ˌen.dʒɪˈnɪə/', table: 2, soundTag: '/ɪə/', ruleTip: 'Nhấn chính [eer] /ɪə/' },
  { word: 'exceeding', ipa: '/ɪkˈsiː.dɪŋ/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/, [c]+e → /s/' },
  { word: 'guarantee', ipa: '/ˌɡæ.rənˈtiː/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'marketeer', ipa: '/ˌmɑː.kɪˈtɪə/', table: 2, soundTag: '/ɪə/', ruleTip: 'Nhấn chính [eer] /ɪə/' },
  { word: 'nominee', ipa: '/ˌnɒ.mɪˈniː/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'pioneer', ipa: '/ˌpaɪ.əˈnɪə/', table: 2, soundTag: '/ɪə/', ruleTip: 'Nhấn chính [eer] /ɪə/' },
  { word: 'referee', ipa: '/ˌre.fəˈriː/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'refugee', ipa: '/ˌre.fjuˈdʒiː/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'devotee', ipa: '/ˌde.vəʊˈtiː/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'transferee', ipa: '/ˌtræns.fəˈriː/', table: 2, soundTag: '/iː/', ruleTip: 'Nhấn chính [ee] /iː/' },
  { word: 'volunteer', ipa: '/ˌvɒ.lənˈtɪə/', table: 2, soundTag: '/ɪə/', ruleTip: 'Nhấn chính [eer] /ɪə/' },
];

// ============================================================================
// CHẶNG 6 · TRANG 536–538 — BÀI 161: Từ 2 âm tiết [i+1PA+e] & 3 âm tiết [ice]
// ============================================================================

export const B161_TWO_SYL_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 536 (19 từ độc nhất; sách in lặp coppice 2 lần)
  { word: 'bodice', ipa: '/ˈbɒ.dɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'chalice', ipa: '/ˈtʃæ.lɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'coppice', ipa: '/ˈkɒ.pɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'cornice', ipa: '/ˈkɔː.nɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'crevice', ipa: '/ˈkre.vɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'hospice', ipa: '/ˈhɒ.spɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'Venice', ipa: '/ˈve.nɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'jaundice', ipa: '/ˈdʒɔːn.dɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [au] → /ɔː/' },
  { word: 'justice', ipa: '/ˈdʒʌ.stɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'lattice', ipa: '/ˈlæ.tɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'malice', ipa: '/ˈmæ.lɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'mortice', ipa: '/ˈmɔː.tɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'notice', ipa: '/ˈnəʊ.tɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [o] → /əʊ/' },
  { word: 'novice', ipa: '/ˈnɒ.vɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'office', ipa: '/ˈɒ.fɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'practice', ipa: '/ˈpræk.tɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'service', ipa: '/ˈsɜː.vɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [er] → /ɜː/' },
  { word: 'solstice', ipa: '/ˈsɒl.stɪs/', table: 1, soundTag: '/ɪ/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [i] → /ɪ/' },
  { word: 'surplice', ipa: '/ˈsɜː.pləs/', table: 1, soundTag: '/ə/', ruleTip: '2 âm tiết [ice] · nhấn âm 1, [ur] → /ɜː/' },
  // Bảng ② — Trang 537 (24 từ — [i] đọc /aɪ/)
  { word: 'alpine', ipa: '/ˈæl.paɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'bauxite', ipa: '/ˈbɔːk.saɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /aɪt/' },
  { word: 'bovine', ipa: '/ˈbəʊ.vaɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'bromide', ipa: '/ˈbrəʊ.maɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ide] → /aɪd/' },
  { word: 'byline', ipa: '/ˈbaɪ.laɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'calcite', ipa: '/ˈkæl.saɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /aɪt/' },
  { word: 'canine', ipa: '/ˈkeɪ.naɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'finite', ipa: '/ˈfaɪ.naɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /aɪt/' },
  { word: 'carbide', ipa: '/ˈkɑː.baɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ide] → /aɪd/' },
  { word: 'carbine', ipa: '/ˈkɑː.baɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'carmine', ipa: '/ˈkɑː.maɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'chloride', ipa: '/ˈklɔː.raɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ide] → /aɪd/' },
  { word: 'combine', ipa: '/ˈkɒm.baɪn/', table: 2, soundTag: '/aɪ/', ruleTip: 'Danh từ 2 âm tiết · nhấn âm 1 [com]' },
  { word: 'cordite', ipa: '/ˈkɔː.daɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /aɪt/' },
  { word: 'cosine', ipa: '/ˈkəʊ.saɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'equine', ipa: '/ˈe.kwaɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'graphite', ipa: '/ˈɡræ.faɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /aɪt/' },
  { word: 'halite', ipa: '/ˈhæ.laɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /aɪt/' },
  { word: 'hydride', ipa: '/ˈhaɪ.draɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ide] → /aɪd/' },
  { word: 'lignite', ipa: '/ˈlɪɡ.naɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /aɪt/' },
  { word: 'oxide', ipa: '/ˈɒk.saɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ide] → /aɪd/' },
  { word: 'pristine', ipa: '/ˈprɪ.staɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'pyrite', ipa: '/ˈpaɪ.raɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /aɪt/' },
  { word: 'rapine', ipa: '/ˈræ.paɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  // Bảng ③ — Trang 537 (20 từ — hỗn hợp /ɪ/, /iː/, /aɪ/)
  { word: 'ermine', ipa: '/ˈɜː.mɪn/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /ɪn/' },
  { word: 'famine', ipa: '/ˈfæ.mɪn/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /ɪn/' },
  { word: 'chlorine', ipa: '/ˈklɔː.riːn/', table: 3, soundTag: '/iː/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /iːn/' },
  { word: 'granite', ipa: '/ˈɡræ.nɪt/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /ɪt/' },
  { word: 'bromine', ipa: '/ˈbrəʊ.miːn/', table: 3, soundTag: '/iː/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /iːn/' },
  { word: 'dentine', ipa: '/ˈden.tiːn/', table: 3, soundTag: '/iː/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /iːn/' },
  { word: 'doctrine', ipa: '/ˈdɒk.trɪn/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /ɪn/' },
  { word: 'engine', ipa: '/ˈen.dʒɪn/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /ɪn/' },
  { word: 'ursine', ipa: '/ˈɜː.saɪn/', table: 3, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'vaccine', ipa: '/ˈvæk.siːn/', table: 3, soundTag: '/iː/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /iːn/' },
  { word: 'vestige', ipa: '/ˈve.stɪdʒ/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ige] → /ɪdʒ/' },
  { word: 'morphine', ipa: '/ˈmɔː.fiːn/', table: 3, soundTag: '/iː/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /iːn/' },
  { word: 'jasmine', ipa: '/ˈdʒæs.mɪn/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /ɪn/' },
  { word: 'sanguine', ipa: '/ˈsæŋ.ɡwɪn/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /ɪn/' },
  { word: 'turbine', ipa: '/ˈtɜː.bɪn/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /ɪn/' },
  { word: 'urine', ipa: '/ˈjʊə.rɪn/', table: 3, soundTag: '/ɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /ɪn/' },
  { word: 'sulphide', ipa: '/ˈsʌl.faɪd/', table: 3, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ide] → /aɪd/' },
  { word: 'termite', ipa: '/ˈtɜː.maɪt/', table: 3, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ite] → /aɪt/' },
  { word: 'porcine', ipa: '/ˈpɔː.saɪn/', table: 3, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
  { word: 'vulpine', ipa: '/ˈvʌl.paɪn/', table: 3, soundTag: '/aɪ/', ruleTip: '2 âm tiết · nhấn âm 1, [ine] → /aɪn/' },
];

export const B161_EXCEPTIONS: ExceptionWord521[] = [
  { word: 'police', ipa: '/pəˈliːs/', note: 'Nhấn âm 2 [lice] /liːs/ (gốc Pháp).' },
  { word: 'unite', ipa: '/juːˈnaɪt/', note: 'Nhấn âm 2 [nite] /naɪt/.' },
  { word: 'cuisine', ipa: '/kwɪˈziːn/', note: 'Nhấn âm 2 [sine] /ziːn/ (gốc Pháp).' },
  { word: 'machine', ipa: '/məˈʃiːn/', note: 'Nhấn âm 2 [chine] /ʃiːn/ (gốc Pháp).' },
  { word: 'routine', ipa: '/ruːˈtiːn/', note: 'Nhấn âm 2 [tine] /tiːn/ (gốc Pháp).' },
  { word: 'marine', ipa: '/məˈriːn/', note: 'Nhấn âm 2 [rine] /riːn/.' },
  { word: 'polite', ipa: '/pəˈlaɪt/', note: 'Nhấn âm 2 [lite] /laɪt/.' },
  { word: 'recipe', ipa: '/ˈre.sɪ.pi/', note: 'Đọc 3 âm tiết (chữ [e] cuối không câm!).' },
];

export const B161_THREE_SYL_ICE_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 538 (16 từ — 3 âm tiết [ice] → /ɪs/)
  { word: 'artifice', ipa: '/ˈɑː.tɪ.fɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [f] trước [ice] → nhấn [ar]' },
  { word: 'avarice', ipa: '/ˈæ.və.rɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [r] trước [ice] → nhấn [a]' },
  { word: 'benefice', ipa: '/ˈbe.nɪ.fɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [f] trước [ice] → nhấn [be]' },
  { word: 'edifice', ipa: '/ˈe.dɪ.fɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [f] trước [ice] → nhấn [e]' },
  { word: 'accomplice', ipa: '/əˈkɒm.plɪs/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [pl] trước [ice] → nhấn [com]' },
  { word: 'apprentice', ipa: '/əˈpren.tɪs/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [nt] trước [ice] → nhấn [pren]' },
  { word: 'cockatrice', ipa: '/ˈkɒ.kə.trɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: 'Nhấn âm 1 [co], [ice] → /ɪs/' },
  { word: 'cowardice', ipa: '/ˈkaʊ.ə.dɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [d] trước [ice] → nhấn [cow]' },
  { word: 'injustice', ipa: '/ɪnˈdʒʌ.stɪs/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: '2 PA [st] trước [ice] → nhấn [ju]' },
  { word: 'licorice', ipa: '/ˈlɪ.kə.rɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [r] trước [ice] → nhấn [li]' },
  { word: 'lipservice', ipa: '/lɪpˈsɜː.vɪs/', table: 1, soundTag: '2 PA → ngay trước', ruleTip: 'Từ ghép lip + service → nhấn [ser]' },
  { word: 'liquorice', ipa: '/ˈlɪ.kə.rɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [r] trước [ice] → nhấn [li]' },
  { word: 'orifice', ipa: '/ˈɒ.rɪ.fɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [f] trước [ice] → nhấn [o]' },
  { word: 'precipice', ipa: '/ˈpre.sɪ.pɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [p] trước [ice] → nhấn [pre]' },
  { word: 'prejudice', ipa: '/ˈpre.dʒʊ.dɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: '1 PA [d] trước [ice] → nhấn [pre]' },
  { word: 'cicatrice', ipa: '/ˈsɪ.kə.trɪs/', table: 1, soundTag: '1 PA → cách 1 âm', ruleTip: 'Nhấn âm 1 [ci], [ice] → /ɪs/' },
];

// ============================================================================
// CHẶNG 7 · TRANG 539–540 — BÀI 162: Từ ≥ 3 âm tiết có [i + 1 PA + e] ở cuối
// ============================================================================

export const B162_PRACTICE_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 539 (20 từ)
  { word: 'diatribe', ipa: '/ˈdaɪ.ə.traɪb/', table: 1, soundTag: '/aɪ/', ruleTip: 'Cách 1 âm → nhấn [di] /aɪ/' },
  { word: 'dioxide', ipa: '/daɪˈɒk.saɪd/', table: 1, soundTag: '/aɪ/', ruleTip: '[x] = /ks/ (2 PA) → nhấn ngay trước [ox]' },
  { word: 'dolomite', ipa: '/ˈdɒ.lə.maɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [m] → cách 1 âm [do]' },
  { word: 'dynamite', ipa: '/ˈdaɪ.nə.maɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [m] → cách 1 âm [dy] /aɪ/' },
  { word: 'expedite', ipa: '/ˈek.spɪ.daɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [d] → cách 1 âm [ex]' },
  { word: 'anchorite', ipa: '/ˈæŋ.kə.raɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [r] → cách 1 âm [an]' },
  { word: 'anthracite', ipa: '/ˈæn.θrə.saɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [an]' },
  { word: 'appetite', ipa: '/ˈæ.pɪ.taɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [t] → cách 1 âm [ap]' },
  { word: 'cyanide', ipa: '/ˈsaɪ.ə.naɪd/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [n] → cách 1 âm [cy] /aɪ/' },
  { word: 'bipartite', ipa: '/baɪˈpɑː.taɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '2 PA [rt] → nhấn ngay trước [par]' },
  { word: 'extradite', ipa: '/ˈek.strə.daɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [d] → cách 1 âm [ex]' },
  { word: 'fluoride', ipa: '/ˈflʊ.ə.raɪd/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [r] → cách 1 âm [flu]' },
  { word: 'parasite', ipa: '/ˈpæ.rə.saɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [s] → cách 1 âm [pa]' },
  { word: 'cellulite', ipa: '/ˈse.ljʊ.laɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [l] → cách 1 âm [cel]' },
  { word: 'erudite', ipa: '/ˈe.ruː.daɪt/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [d] → cách 1 âm [e]' },
  { word: 'fungicide', ipa: '/ˈfʌn.dʒɪ.saɪd/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [fun]' },
  { word: 'fratricide', ipa: '/ˈfræ.trɪ.saɪd/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [fra]' },
  { word: 'homicide', ipa: '/ˈhɒ.mɪ.saɪd/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [ho]' },
  { word: 'maritime', ipa: '/ˈmæ.rɪ.taɪm/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [t] → cách 1 âm [ma]' },
  { word: 'herbicide', ipa: '/ˈhɜː.bɪ.saɪd/', table: 1, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [her] /ɜː/' },
  // Bảng ② — Trang 540 (20 từ)
  { word: 'hydroxide', ipa: '/haɪˈdrɒk.saɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '[x] = /ks/ (2 PA) → nhấn [drox]' },
  { word: 'regicide', ipa: '/ˈre.dʒɪ.saɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [re]' },
  { word: 'tyrannicide', ipa: '/tɪˈræ.nɪ.saɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [ra]' },
  { word: 'peroxide', ipa: '/pəˈrɒk.saɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '[x] = /ks/ (2 PA) → nhấn [rox]' },
  { word: 'malachite', ipa: '/ˈmæ.lə.kaɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '[ch] → /k/, cách 1 âm [ma]' },
  { word: 'gelignite', ipa: '/ˈdʒe.lɪɡ.naɪt/', table: 2, soundTag: '/aɪ/', ruleTip: 'Cách 1 âm → nhấn [ge]' },
  { word: 'genocide', ipa: '/ˈdʒe.nə.saɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [ge]' },
  { word: 'libertine', ipa: '/ˈlɪ.bə.taɪn/', table: 2, soundTag: '/aɪ/', ruleTip: '1 PA [t] → cách 1 âm [li]' },
  { word: 'monoxide', ipa: '/mɒˈnɒk.saɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '[x] = /ks/ (2 PA) → nhấn [nox]' },
  { word: 'pesticide', ipa: '/ˈpe.stɪ.saɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [pe]' },
  { word: 'aconite', ipa: '/ˈæ.kə.naɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '1 PA [n] → cách 1 âm [a]' },
  { word: 'recondite', ipa: '/rɪˈkɒn.daɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '2 PA [nd] → nhấn ngay trước [con]' },
  { word: 'exquisite', ipa: '/ˈek.skwɪ.zɪt/', table: 2, soundTag: '/ɪ/', ruleTip: 'Nhấn âm 1 [ex], [ite] → /ɪt/' },
  { word: 'favourite', ipa: '/ˈfeɪ.və.rɪt/', table: 2, soundTag: '/ɪ/', ruleTip: '1 PA [r] → nhấn [fa], [ite] → /ɪt/' },
  { word: 'opposite', ipa: '/ˈɒ.pə.zɪt/', table: 2, soundTag: '/ɪ/', ruleTip: '1 PA [s] → nhấn [o], [ite] → /ɪt/' },
  { word: 'perquisite', ipa: '/ˈpɜː.kwɪ.zɪt/', table: 2, soundTag: '/ɪ/', ruleTip: 'Nhấn âm 1 [per], [ite] → /ɪt/' },
  { word: 'satellite', ipa: '/ˈsæ.tə.laɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '1 PA [l] → cách 1 âm [sa]' },
  { word: 'suicide', ipa: '/ˈsjʊ.ɪ.saɪd/', table: 2, soundTag: '/aɪ/', ruleTip: '1 PA [c] → cách 1 âm [su]' },
  { word: 'sodomite', ipa: '/ˈsɒ.də.maɪt/', table: 2, soundTag: '/aɪ/', ruleTip: '1 PA [m] → cách 1 âm [so]' },
  { word: 'requisite', ipa: '/ˈre.kwɪ.zɪt/', table: 2, soundTag: '/ɪ/', ruleTip: 'Nhấn âm 1 [re], [ite] → /ɪt/' },
  // Bảng ③ — Trang 540 (20 từ — Riêng [ine]: /aɪn/, /iːn/, /ɪn/)
  { word: 'asinine', ipa: '/ˈæ.sɪ.naɪn/', table: 3, soundTag: '/aɪn/', ruleTip: '1 PA [n] → nhấn [a], [ine] → /aɪn/' },
  { word: 'concubine', ipa: '/ˈkɒŋ.kjʊ.baɪn/', table: 3, soundTag: '/aɪn/', ruleTip: '1 PA [b] → nhấn [con], [ine] → /aɪn/' },
  { word: 'porcupine', ipa: '/ˈpɔː.kjʊ.paɪn/', table: 3, soundTag: '/aɪn/', ruleTip: '1 PA [p] → nhấn [por], [ine] → /aɪn/' },
  { word: 'saccharine', ipa: '/ˈsæ.kə.raɪn/', table: 3, soundTag: '/aɪn/', ruleTip: '1 PA [r] → nhấn [sa], [ine] → /aɪn/' },
  { word: 'palatine', ipa: '/ˈpæ.lə.taɪn/', table: 3, soundTag: '/aɪn/', ruleTip: '1 PA [t] → nhấn [pa], [ine] → /aɪn/' },
  { word: 'valentine', ipa: '/ˈvæ.lən.taɪn/', table: 3, soundTag: '/aɪn/', ruleTip: 'Nhấn âm 1 [va], [ine] → /aɪn/' },
  { word: 'endocrine', ipa: '/ˈen.də.kraɪn/', table: 3, soundTag: '/aɪn/', ruleTip: 'Nhấn âm 1 [en], [ine] → /aɪn/' },
  { word: 'saturnine', ipa: '/ˈsæ.tə.naɪn/', table: 3, soundTag: '/aɪn/', ruleTip: 'Nhấn âm 1 [sa] (từ đặc biệt màu đỏ), [ine] → /aɪn/' },
  { word: 'discipline', ipa: '/ˈdɪ.sɪ.plɪn/', table: 3, soundTag: '/ɪn/', ruleTip: 'Nhấn âm 1 [di], [ine] → /ɪn/' },
  { word: 'determine', ipa: '/dɪˈtɜː.mɪn/', table: 3, soundTag: '/ɪn/', ruleTip: '2 PA [rm] → nhấn [ter], [ine] → /ɪn/' },
  { word: 'quarantine', ipa: '/ˈkwɒ.rən.tiːn/', table: 3, soundTag: '/iːn/', ruleTip: 'Nhấn âm 1 [qua], [ine] → /iːn/' },
  { word: 'medicine', ipa: '/ˈme.də.sɪn/', table: 3, soundTag: '/ɪn/', ruleTip: '1 PA [c] → nhấn [me], [ine] → /ɪn/' },
  { word: 'clandestine', ipa: '/klænˈde.stɪn/', table: 3, soundTag: '/ɪn/', ruleTip: '2 PA [st] → nhấn ngay trước [de], [ine] → /ɪn/' },
  { word: 'fluorine', ipa: '/ˈflʊ.ə.riːn/', table: 3, soundTag: '/iːn/', ruleTip: '1 PA [r] → nhấn [flu], [ine] → /iːn/' },
  { word: 'heroine', ipa: '/ˈhe.rəʊ.ɪn/', table: 3, soundTag: '/ɪn/', ruleTip: 'Nhấn âm 1 [he], [ine] → /ɪn/' },
  { word: 'nicotine', ipa: '/ˈnɪ.kə.tiːn/', table: 3, soundTag: '/iːn/', ruleTip: '1 PA [t] → nhấn [ni], [ine] → /iːn/' },
  { word: 'aquiline', ipa: '/ˈæ.kwɪ.laɪn/', table: 3, soundTag: '/aɪn/', ruleTip: '1 PA [l] → nhấn [a], [ine] → /aɪn/' },
  { word: 'intestine', ipa: '/ɪnˈte.stɪn/', table: 3, soundTag: '/ɪn/', ruleTip: '2 PA [st] → nhấn ngay trước [te], [ine] → /ɪn/' },
  { word: 'feminine', ipa: '/ˈfe.mɪ.nɪn/', table: 3, soundTag: '/ɪn/', ruleTip: '1 PA [n] → nhấn [fe], [ine] → /ɪn/' },
  { word: 'riverine', ipa: '/ˈrɪ.və.raɪn/', table: 3, soundTag: '/aɪn/', ruleTip: '1 PA [r] → nhấn [ri], [ine] → /aɪn/' },
];

export const B162_EXCEPTIONS: ExceptionWord521[] = [
  { word: 'examine', ipa: '/ɪɡˈzæ.mɪn/', note: 'Trước [ine] có 1 PA [m] nhưng nhấn âm 2 [xa] (/ɡz/).' },
  { word: 'imagine', ipa: '/ɪˈmæ.dʒɪn/', note: 'Trước [ine] có 1 PA [g] nhưng nhấn âm 2 [ma].' },
  { word: 'magazine', ipa: '/ˌmæ.ɡəˈziːn/', note: 'Nhấn chính vào đuôi [zine] /ziːn/, phụ (,) ở [ma].' },
];

// ============================================================================
// CHẶNG 8 · TRANG 541–542 — BÀI 163 (BÀI CUỐI SÁCH): TIỀN TỐ [be] /bɪ/
// ============================================================================

export const B163_BE_RULES = [
  {
    id: 'r1',
    code: 'Quy luật 1',
    pattern: 'Từ 2 âm tiết có [be] ở đầu',
    stress: "Trọng âm (') ở âm tiết thứ hai",
    sample: 'became /bɪˈkeɪm/ · behave /bɪˈheɪv/ · belong /bɪˈlɒŋ/',
  },
  {
    id: 'r2',
    code: 'Quy luật 2',
    pattern: 'Từ 3 âm tiết có [be] + nguyên âm + [er]',
    stress: "Trọng âm (') ở âm tiết thứ hai",
    sample: 'beginner /bɪˈɡɪ.nə/ · beholder /bɪˈhəʊl.də/ · believer /bɪˈliː.və/',
  },
  {
    id: 'r3',
    code: 'Quy luật 3',
    pattern: 'Từ 3 âm tiết có [be] + nguyên âm + [ing]',
    stress: "Trọng âm (') ở âm tiết thứ hai",
    sample: 'becoming /bɪˈkʌ.mɪŋ/ · behaving /bɪˈheɪ.vɪŋ/ · betraying /bɪˈtreɪ.ɪŋ/',
  },
];

export const B163_PRACTICE_WORDS: PracticeWord521[] = [
  // Bảng ① — Trang 541 (16 từ 2 âm tiết)
  { word: 'became', ipa: '/bɪˈkeɪm/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [came] /eɪ/' },
  { word: 'becalm', ipa: '/bɪˈkɑːm/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [calm] /ɑː/' },
  { word: 'berate', ipa: '/bɪˈreɪt/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [rate] /eɪ/' },
  { word: 'began', ipa: '/bɪˈɡæn/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [gan] /æ/' },
  { word: 'behalf', ipa: '/bɪˈhɑːf/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [half] /ɑː/' },
  { word: 'behave', ipa: '/bɪˈheɪv/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [have] /eɪ/' },
  { word: 'beware', ipa: '/bɪˈweə/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [ware] /eə/' },
  { word: 'behind', ipa: '/bɪˈhaɪnd/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [hind] /aɪ/' },
  { word: 'beguile', ipa: '/bɪˈɡaɪl/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [guile] /aɪ/' },
  { word: 'begin', ipa: '/bɪˈɡɪn/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [gin] /ɪ/' },
  { word: 'belike', ipa: '/bɪˈlaɪk/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [like] /aɪ/' },
  { word: 'benign', ipa: '/bɪˈnaɪn/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [nign], câm [g]' },
  { word: 'bestir', ipa: '/bɪˈstɜː/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [stir] /ɜː/' },
  { word: 'betide', ipa: '/bɪˈtaɪd/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [tide] /aɪ/' },
  { word: 'befit', ipa: '/bɪˈfɪt/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [fit] /ɪ/' },
  { word: 'bestride', ipa: '/bɪˈstraɪd/', table: 1, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [stride] /aɪ/' },
  // Bảng ② — Trang 542 (20 từ 2 âm tiết)
  { word: 'become', ipa: '/bɪˈkʌm/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [come] /ʌ/' },
  { word: 'before', ipa: '/bɪˈfɔː/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [fore] /ɔː/' },
  { word: 'befoul', ipa: '/bɪˈfaʊl/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [foul] /aʊ/' },
  { word: 'befog', ipa: '/bɪˈfɒɡ/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [fog] /ɒ/' },
  { word: 'begone', ipa: '/bɪˈɡɒn/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [gone] /ɒ/' },
  { word: 'behold', ipa: '/bɪˈhəʊld/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [hold] /əʊ/' },
  { word: 'belong', ipa: '/bɪˈlɒŋ/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [long] /ɒ/' },
  { word: 'bestrode', ipa: '/bɪˈstrəʊd/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [strode] /əʊ/' },
  { word: 'besot', ipa: '/bɪˈsɒt/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [sot] /ɒ/' },
  { word: 'bespoke', ipa: '/bɪˈspəʊk/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [spoke] /əʊ/' },
  { word: 'beyond', ipa: '/bɪˈjɒnd/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [yond] /ɒ/' },
  { word: 'below', ipa: '/bɪˈləʊ/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [low] /əʊ/' },
  { word: 'behead', ipa: '/bɪˈhed/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [head] /e/' },
  { word: 'beheld', ipa: '/bɪˈheld/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [held] /e/' },
  { word: 'behest', ipa: '/bɪˈhest/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [hest] /e/' },
  { word: 'begot', ipa: '/bɪˈɡɒt/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [got] /ɒ/' },
  { word: 'befell', ipa: '/bɪˈfel/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [fell] /e/' },
  { word: 'beget', ipa: '/bɪˈɡet/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [get] /e/' },
  { word: 'begrudge', ipa: '/bɪˈɡrʌdʒ/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [grudge] /ʌ/' },
  { word: 'begun', ipa: '/bɪˈɡʌn/', table: 2, soundTag: '2 âm tiết', ruleTip: 'QL1 · [be] đầu → nhấn [gun] /ʌ/' },
  // Bảng ③ — Trang 542 (28 từ 3 âm tiết: [be]+NA+[ing/er])
  { word: 'becoming', ipa: '/bɪˈkʌ.mɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'befalling', ipa: '/bɪˈfɔː.lɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'befitting', ipa: '/bɪˈfɪ.tɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'beginning', ipa: '/bɪˈɡɪ.nɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'behaving', ipa: '/bɪˈheɪ.vɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'beholding', ipa: '/bɪˈhəʊl.dɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'bewailing', ipa: '/bɪˈweɪ.lɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'begetting', ipa: '/bɪˈɡe.tɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'beginner', ipa: '/bɪˈɡɪ.nə/', table: 3, soundTag: '3 âm tiết [er]', ruleTip: 'QL2 · [be]+NA+[er] → nhấn âm 2' },
  { word: 'beguiling', ipa: '/bɪˈɡaɪ.lɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'beheading', ipa: '/bɪˈhe.dɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'beholder', ipa: '/bɪˈhəʊl.də/', table: 3, soundTag: '3 âm tiết [er]', ruleTip: 'QL2 · [be]+NA+[er] → nhấn âm 2' },
  { word: 'believer', ipa: '/bɪˈliː.və/', table: 3, soundTag: '3 âm tiết [er]', ruleTip: 'QL2 · [be]+NA+[er] → nhấn âm 2' },
  { word: 'belonging', ipa: '/bɪˈlɒ.ŋɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'besetting', ipa: '/bɪˈse.tɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'berating', ipa: '/bɪˈreɪ.tɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'befriending', ipa: '/bɪˈfren.dɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'beseeching', ipa: '/bɪˈsiː.tʃɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'bereaving', ipa: '/bɪˈriː.vɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'bequeathing', ipa: '/bɪˈkwiː.ðɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'bestirring', ipa: '/bɪˈstɜː.rɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'bestowing', ipa: '/bɪˈstəʊ.ɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'betraying', ipa: '/bɪˈtreɪ.ɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'betrayer', ipa: '/bɪˈtreɪ.ə/', table: 3, soundTag: '3 âm tiết [er]', ruleTip: 'QL2 · [be]+NA+[er] → nhấn âm 2' },
  { word: 'bewilder', ipa: '/bɪˈwɪl.də/', table: 3, soundTag: '3 âm tiết [er]', ruleTip: 'QL2 · [be]+NA+[er] → nhấn âm 2' },
  { word: 'bewitching', ipa: '/bɪˈwɪ.tʃɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'beclouding', ipa: '/bɪˈklaʊ.dɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
  { word: 'betrothing', ipa: '/bɪˈtrəʊ.ðɪŋ/', table: 3, soundTag: '3 âm tiết [ing]', ruleTip: 'QL3 · [be]+NA+[ing] → nhấn âm 2' },
];

// ============================================================================
// BÀI KIỂM TRA PHẢN XẠ NHANH 8 CÂU (TRANG 521–542 · BÀI 156–163)
// ============================================================================

export const P521_542_RAPID_QUIZ: RapidQuiz521[] = [
  {
    id: 'q521_1',
    word: 'southern',
    ipa: '/ˈsʌ.ðən/',
    question: 'Trong từ "southern" (Bài 156), cụm [ou] và phụ âm [th] lần lượt đọc là gì?',
    options: ['[ou] → /aʊ/, [th] → /θ/', '[ou] → /ʌ/, [th] → /ð/', '[ou] → /uː/, [th] → /θ/', '[ou] → /ɔː/, [th] → /ð/'],
    correct: '[ou] → /ʌ/, [th] → /ð/',
    explain: 'southern thuộc danh sách 12 từ đặc biệt [ou] đọc /ʌ/ (khác south /saʊθ/), và [th] giữa 2 nguyên âm đọc /ð/.',
  },
  {
    id: 'q521_2',
    word: 'pronouncing',
    ipa: '/prəˈnaʊn.sɪŋ/',
    question: 'Vì sao "pronouncing" (Bài 157) nhấn trọng âm vào âm tiết thứ 2 [noun]?',
    options: [
      'Từ 3 âm tiết có [pro] + nguyên âm + [ing] → nhấn âm tiết thứ 2',
      'Vì có đuôi [ing] nên luôn nhấn âm cuối',
      'Vì là từ ngoại lệ cần học thuộc',
      'Vì có 2 phụ âm [nc] ở cuối',
    ],
    correct: 'Từ 3 âm tiết có [pro] + nguyên âm + [ing] → nhấn âm tiết thứ 2',
    explain: 'Bộ ba tiền tố [su, pro, e] + nguyên âm + [ing] (3 âm tiết) luôn nhấn âm tiết thứ hai; [ou] → /aʊ/, [c]+i → /s/.',
  },
  {
    id: 'q521_3',
    word: 'economist',
    ipa: '/ɪˈkɒ.nə.mɪst/',
    question: 'Xác định đúng trọng âm của "economist" (4 âm tiết đuôi [ist] · Bài 158):',
    options: ['Âm 1 [e]', 'Âm 2 [co] (cách [ist] 1 âm tiết)', 'Âm 3 [no] (ngay trước [ist])', 'Âm 4 [mist]'],
    correct: 'Âm 2 [co] (cách [ist] 1 âm tiết)',
    explain: 'Từ ≥ 4 âm tiết có [ist], trước [ist] chỉ có 1 phụ âm [m] → trọng âm cách [ist] một âm tiết rơi vào [co] /ˈkɒ/.',
  },
  {
    id: 'q521_4',
    word: 'rhythm',
    ipa: '/ˈrɪ.ðəm/',
    question: 'Theo sơ đồ phụ âm [th] (Trang 527), [th] trong "rhythm" đọc là âm nào?',
    options: ['/θ/ (vô thanh)', '/ð/ (hữu thanh)', '/t/ (âm t thường)', 'Câm hoàn toàn'],
    correct: '/ð/ (hữu thanh)',
    explain: 'Nhánh 1 của sơ đồ [th]: cụm [ithm / ythm] đọc là /ɪ.ðəm/ → rhythm /ˈrɪ.ðəm/.',
  },
  {
    id: 'q521_5',
    word: 'anniversary',
    ipa: '/ˌæ.nɪˈvɜː.sə.ri/',
    question: 'Vì sao "anniversary" nhấn chính ở [ver] còn "category" nhấn ở [ca] (Bài 159)?',
    options: [
      'anniversary có 2 PA [rs] trước [ary] → nhấn ngay trước; category có 1 PA [g] trước [ory] → cách 1 âm',
      'Đuôi [ary] luôn nhấn âm 3, còn [ory] luôn nhấn âm 1',
      'Vì anniversary dài hơn category',
      'Cả hai đều là từ ngoại lệ',
    ],
    correct: 'anniversary có 2 PA [rs] trước [ary] → nhấn ngay trước; category có 1 PA [g] trước [ory] → cách 1 âm',
    explain: 'Quy luật đếm phụ âm trước [ary, ory]: 1 PA → cách 1 âm tiết (category); 2 PA → ngay trước nó (anniversary).',
  },
  {
    id: 'q521_6',
    word: 'auctioneer',
    ipa: '/ˌɔːk.ʃəˈnɪə/',
    question: 'Trọng âm chính và cách đọc đuôi [eer] trong "auctioneer" (Bài 160) là gì?',
    options: [
      'Nhấn âm 1 [auc], [eer] → /iː/',
      'Nhấn ngay [eer] và đọc là /ɪə/',
      'Nhấn âm 2 [tion], [eer] → /ə/',
      'Nhấn ngay [eer] và đọc là /ɜː/',
    ],
    correct: 'Nhấn ngay [eer] và đọc là /ɪə/',
    explain: 'Từ có [ee] luôn nhấn chính ngay vào [ee]: [ee]+PA (trừ R) → /iː/ (succeed), còn [ee]+[R] → /ɪə/ (auctioneer, engineer).',
  },
  {
    id: 'q521_7',
    word: 'dioxide',
    ipa: '/daɪˈɒk.saɪd/',
    question: 'So sánh trọng âm của "dioxide" và "dynamite" (Bài 162 · ≥ 3 âm tiết [i+1PA+e]):',
    options: [
      'Cả hai đều nhấn âm 1',
      'dioxide nhấn âm 2 [ox] (vì [x]=/ks/ là 2 PA), dynamite nhấn âm 1 [dy] (vì 1 PA [m])',
      'Cả hai đều nhấn âm cuối',
      'dioxide nhấn âm 1, dynamite nhấn âm 2',
    ],
    correct: 'dioxide nhấn âm 2 [ox] (vì [x]=/ks/ là 2 PA), dynamite nhấn âm 1 [dy] (vì 1 PA [m])',
    explain: 'Từ ≥ 3 âm tiết có [i+1PA+e]: trước dấu hiệu có 2 phụ âm ([x]=/ks/) → nhấn ngay trước nó (dioxide); 1 phụ âm ([m]) → cách 1 âm (dynamite).',
  },
  {
    id: 'q521_8',
    word: 'beginner',
    ipa: '/bɪˈɡɪ.nə/',
    question: 'Theo Bài học cuối cùng 163 (tiền tố [be]), trọng âm của "beginner" rơi vào đâu?',
    options: ['Âm 1 [be]', 'Âm 2 [gi] (Quy luật [be] + NA + [er])', 'Âm 3 [ner]', 'Nhấn đều 3 âm'],
    correct: 'Âm 2 [gi] (Quy luật [be] + NA + [er])',
    explain: 'Tiền tố [be] đọc /bɪ/ không nhấn: từ 2 âm tiết (begin) và từ 3 âm tiết [be]+NA+[er/ing] (beginner, becoming) đều nhấn âm tiết thứ 2.',
  },
];
