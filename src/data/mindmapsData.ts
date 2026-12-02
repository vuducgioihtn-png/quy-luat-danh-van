export interface MindmapBranch {
  id: string;
  label: string;
  phoneme: string;
  condition: string;
  tone: 'red' | 'blue' | 'emerald' | 'amber';
  examples: {
    word: string;
    ipa: string;
    highlight: string;
    note?: string;
  }[];
  tip?: string;
}

export interface ReferenceMindmap {
  id: string;
  group: 'consonant' | 'vowel' | 'vowel_r' | 'golden';
  groupLabel: string;
  centerSymbol: string;
  title: string;
  subtitle: string;
  bookRef: string;
  mnemonic?: string;
  branches: MindmapBranch[];
}

export const REFERENCE_MINDMAPS: ReferenceMindmap[] = [
  // ========= PHỤ ÂM BIẾN ĐỔI =========
  {
    id: 'mm-c',
    group: 'consonant',
    groupLabel: 'Phụ âm biến đổi',
    centerSymbol: '[c]',
    title: 'Sơ đồ Tư duy phụ âm [c]',
    subtitle: '4 cách đọc của chữ [c] theo chữ cái đứng ngay sau nó',
    bookRef: 'Xuyên suốt Phần III – XIII',
    mnemonic: 'Gặp [ia/ie/io] → chu môi /ʃ/; gặp [e/i/y] → xì nhẹ /s/; còn lại → bật /k/.',
    branches: [
      {
        id: 'c-1',
        label: '[c] + [ia, ie, io]',
        phoneme: '/ʃ/',
        condition: 'Khi [c] đứng ngay trước cụm [ia, ie, io]',
        tone: 'red',
        examples: [
          { word: 'facial', ipa: '/ˈfeɪ.ʃəl/', highlight: 'c' },
          { word: 'official', ipa: '/əˈfɪ.ʃəl/', highlight: 'c' },
          { word: 'delicious', ipa: '/dɪˈlɪ.ʃəs/', highlight: 'c' },
          { word: 'commercial', ipa: '/kəˈmɜː.ʃəl/', highlight: 'c' },
        ],
      },
      {
        id: 'c-2',
        label: '[c] + [e, i, y]',
        phoneme: '/s/',
        condition: 'Khi [c] đứng trước nguyên âm [e, i, y]',
        tone: 'blue',
        examples: [
          { word: 'facility', ipa: '/fəˈsɪ.lɪ.ti/', highlight: 'c' },
          { word: 'pacific', ipa: '/pəˈsɪ.fɪk/', highlight: 'c' },
          { word: 'bicycle', ipa: '/ˈbaɪ.sɪ.kəl/', highlight: 'c' },
          { word: 'enhance', ipa: '/ɪnˈhɑːns/', highlight: 'c' },
        ],
      },
      {
        id: 'c-3',
        label: 'Trường hợp còn lại',
        phoneme: '/k/',
        condition: 'Trước [a, o, u], trước phụ âm hoặc ở cuối từ',
        tone: 'emerald',
        examples: [
          { word: 'container', ipa: '/kənˈteɪ.nə/', highlight: 'c' },
          { word: 'coding', ipa: '/ˈkəʊ.dɪŋ/', highlight: 'c' },
          { word: 'electric', ipa: '/ɪˈlek.trɪk/', highlight: 'c' },
          { word: 'cultivate', ipa: '/ˈkʌl.tɪ.veɪt/', highlight: 'c' },
        ],
      },
      {
        id: 'c-4',
        label: 'Chữ [cc] & Từ gốc Ý',
        phoneme: '/k/ · /ks/ · /tʃ/',
        condition: '[cc] đọc từng chữ: trùng /kk/ gộp thành /k/, [cc+e/i] thành /ks/. Gốc Ý đọc /tʃ/.',
        tone: 'amber',
        examples: [
          { word: 'accusing', ipa: '/əˈkjuː.zɪŋ/', highlight: 'cc', note: 'gộp thành /k/' },
          { word: 'accepting', ipa: '/əkˈsep.tɪŋ/', highlight: 'cc', note: 'c1=/k/, c2=/s/' },
          { word: 'cello', ipa: '/ˈtʃe.ləʊ/', highlight: 'c', note: 'gốc Ý /tʃ/' },
          { word: 'cappuccino', ipa: '/ˌkæ.pəˈtʃiː.nəʊ/', highlight: 'cc', note: 'gốc Ý' },
        ],
      },
    ],
  },
  {
    id: 'mm-g',
    group: 'consonant',
    groupLabel: 'Phụ âm biến đổi',
    centerSymbol: '[g]',
    title: 'Sơ đồ Tư duy phụ âm [g]',
    subtitle: 'Phân biệt [g] mềm (/dʒ/) và [g] cứng (/g/)',
    bookRef: 'Phần III – VIII',
    mnemonic: 'Giống chữ [c]: gặp [e, i, y] thì mềm hóa thành /dʒ/!',
    branches: [
      {
        id: 'g-1',
        label: '[g] + [e, i, y]',
        phoneme: '/dʒ/',
        condition: 'Khi [g] đứng trước [e, i, y] (phần lớn từ)',
        tone: 'red',
        examples: [
          { word: 'arrange', ipa: '/əˈreɪndʒ/', highlight: 'g' },
          { word: 'gymnastic', ipa: '/dʒɪmˈnæs.tɪk/', highlight: 'g' },
          { word: 'budget', ipa: '/ˈbʌ.dʒɪt/', highlight: 'g' },
          { word: 'luggage', ipa: '/ˈlʌ.gɪdʒ/', highlight: 'ge' },
        ],
      },
      {
        id: 'g-2',
        label: 'Trường hợp còn lại',
        phoneme: '/g/',
        condition: 'Trước [a, o, u], phụ âm hoặc cuối từ',
        tone: 'emerald',
        examples: [
          { word: 'grammatical', ipa: '/grəˈmæ.tɪ.kəl/', highlight: 'g' },
          { word: 'burgle', ipa: '/ˈbɜː.gəl/', highlight: 'g' },
          { word: 'negative', ipa: '/ˈne.gə.tɪv/', highlight: 'g' },
          { word: 'logo', ipa: '/ˈləʊ.gəʊ/', highlight: 'g' },
        ],
      },
      {
        id: 'g-3',
        label: 'Ngoại lệ thông dụng',
        phoneme: '/g/ (giữ nguyên)',
        condition: 'Một số từ gốc Đức quen thuộc vẫn đọc /g/ trước e, i',
        tone: 'amber',
        examples: [
          { word: 'get', ipa: '/get/', highlight: 'g' },
          { word: 'begin', ipa: '/bɪˈgɪn/', highlight: 'g' },
          { word: 'forget', ipa: '/fəˈget/', highlight: 'g' },
          { word: 'together', ipa: '/təˈge.ðə/', highlight: 'g' },
        ],
      },
      {
        id: 'g-4',
        label: '[g] câm trong [ign / igh]',
        phoneme: 'Ø (câm)',
        condition: 'Chữ [g] trong [-ign] và [gh] trong [-igh] không phát âm',
        tone: 'blue',
        examples: [
          { word: 'resign', ipa: '/rɪˈzaɪn/', highlight: 'g' },
          { word: 'design', ipa: '/dɪˈzaɪn/', highlight: 'g' },
          { word: 'enlighten', ipa: '/ɪnˈlaɪ.tən/', highlight: 'gh' },
        ],
      },
    ],
  },
  {
    id: 'mm-t',
    group: 'consonant',
    groupLabel: 'Phụ âm biến đổi',
    centerSymbol: '[t]',
    title: 'Sơ đồ Tư duy phụ âm [t]',
    subtitle: 'Khi nào [t] biến thành /ʃ/ hoặc /tʃ/?',
    bookRef: 'Phần III – XII',
    mnemonic: '[t] + [ia/ie/io] → /ʃ/ ("sh"); [t] + [u] không nhấn → /tʃ/ ("ch").',
    branches: [
      {
        id: 't-1',
        label: '[t] + [ia, ie, io]',
        phoneme: '/ʃ/',
        condition: 'Cực kỳ phổ biến ở đuôi -tion, -tial, -tient',
        tone: 'red',
        examples: [
          { word: 'creation', ipa: '/kriˈeɪ.ʃən/', highlight: 't' },
          { word: 'emotion', ipa: '/ɪˈməʊ.ʃən/', highlight: 't' },
          { word: 'potential', ipa: '/pəˈten.ʃəl/', highlight: 't' },
          { word: 'solution', ipa: '/səˈluː.ʃən/', highlight: 't' },
        ],
      },
      {
        id: 't-2',
        label: '[t] + [u] không nhấn',
        phoneme: '/tʃ/',
        condition: 'Đặc biệt ở đuôi [-ture] hoặc [-tu-] không mang trọng âm',
        tone: 'blue',
        examples: [
          { word: 'future', ipa: '/ˈfjuː.tʃə/', highlight: 't' },
          { word: 'departure', ipa: '/dɪˈpɑː.tʃə/', highlight: 't' },
          { word: 'torturous', ipa: '/ˈtɔː.tʃə.rəs/', highlight: 't' },
          { word: 'natural', ipa: '/ˈnæ.tʃə.rəl/', highlight: 't' },
        ],
      },
      {
        id: 't-3',
        label: 'Trường hợp còn lại',
        phoneme: '/t/',
        condition: 'Giữ nguyên âm bật hơi vô thanh /t/',
        tone: 'emerald',
        examples: [
          { word: 'container', ipa: '/kənˈteɪ.nə/', highlight: 't' },
          { word: 'attitude', ipa: '/ˈæ.tɪ.tjuːd/', highlight: 't' },
          { word: 'important', ipa: '/ɪmˈpɔː.tənt/', highlight: 't' },
        ],
      },
    ],
  },
  {
    id: 'mm-s',
    group: 'consonant',
    groupLabel: 'Phụ âm biến đổi',
    centerSymbol: '[s]',
    title: 'Sơ đồ Tư duy phụ âm [s]',
    subtitle: '4 nhánh vàng giải mã /ʃ/, /ʒ/, /z/ và /s/',
    bookRef: 'Phần IV – XII',
    mnemonic: 'Trước [u/ia/io]: có phụ âm phía trước → /ʃ/, có nguyên âm phía trước → /ʒ/. Giữa 2 nguyên âm → /z/!',
    branches: [
      {
        id: 's-1',
        label: 'Phụ âm + [s] + [u, ia, io]',
        phoneme: '/ʃ/',
        condition: 'Đứng sau 1 phụ âm và trước [u, ia, io]',
        tone: 'red',
        examples: [
          { word: 'conversion', ipa: '/kənˈvɜː.ʃən/', highlight: 's' },
          { word: 'tension', ipa: '/ˈten.ʃən/', highlight: 's' },
          { word: 'censure', ipa: '/ˈsen.ʃə/', highlight: 's' },
        ],
      },
      {
        id: 's-2',
        label: 'Nguyên âm + [s] + [u, ia, io]',
        phoneme: '/ʒ/',
        condition: 'Đứng sau 1 nguyên âm và trước [u, ia, io]',
        tone: 'amber',
        examples: [
          { word: 'usually', ipa: '/ˈjuː.ʒu.ə.li/', highlight: 's' },
          { word: 'division', ipa: '/dɪˈvɪ.ʒən/', highlight: 's' },
          { word: 'measurable', ipa: '/ˈme.ʒə.rə.bəl/', highlight: 's' },
          { word: 'Asian', ipa: '/ˈeɪ.ʒən/', highlight: 's' },
        ],
      },
      {
        id: 's-3',
        label: '[s] giữa 2 nguyên âm',
        phoneme: '/z/',
        condition: 'Kẹp giữa 2 nguyên âm (ngoại trừ đuôi [-sive] luôn đọc /s/)',
        tone: 'blue',
        examples: [
          { word: 'pleasant', ipa: '/ˈple.zənt/', highlight: 's' },
          { word: 'positive', ipa: '/ˈpɒ.zɪ.tɪv/', highlight: 's' },
          { word: 'resign', ipa: '/rɪˈzaɪn/', highlight: 's' },
          { word: 'resuming', ipa: '/rɪˈzjuː.mɪŋ/', highlight: 's' },
        ],
      },
      {
        id: 's-4',
        label: 'Trường hợp còn lại & [-sive]',
        phoneme: '/s/',
        condition: 'Đầu từ, chữ đôi [ss], trước phụ âm hoặc đuôi [-sive]',
        tone: 'emerald',
        examples: [
          { word: 'possible', ipa: '/ˈpɒ.sə.bəl/', highlight: 'ss' },
          { word: 'responsive', ipa: '/rɪˈspɒn.sɪv/', highlight: 's' },
          { word: 'conserving', ipa: '/kənˈsɜː.vɪŋ/', highlight: 's' },
        ],
      },
    ],
  },
  {
    id: 'mm-x',
    group: 'consonant',
    groupLabel: 'Phụ âm biến đổi',
    centerSymbol: '[x]',
    title: 'Sơ đồ Tư duy phụ âm [x]',
    subtitle: 'Dựa vào vị trí trọng âm để đọc /gz/ hay /ks/',
    bookRef: 'Phần IV – VII',
    mnemonic: 'Trước trọng âm + kẹp giữa 2 nguyên âm → /gˈz/ (hữu thanh). Còn lại → /ks/!',
    branches: [
      {
        id: 'x-1',
        label: 'Trước trọng âm & giữa 2 nguyên âm',
        phoneme: '/gˈz/',
        condition: 'Nhấn trọng âm ngay sau [x], trước và sau [x] đều là nguyên âm',
        tone: 'red',
        examples: [
          { word: 'example', ipa: '/ɪgˈzɑːm.pəl/', highlight: 'x' },
          { word: 'existing', ipa: '/ɪgˈzɪs.tɪŋ/', highlight: 'x' },
          { word: 'exact', ipa: '/ɪgˈzækt/', highlight: 'x' },
          { word: 'examine', ipa: '/ɪgˈzæ.mɪn/', highlight: 'x' },
        ],
      },
      {
        id: 'x-2',
        label: 'Trước trọng âm (không giữa 2 nguyên âm)',
        phoneme: '/kˈs/',
        condition: 'Ngay sau [x] là phụ âm khác rồi mới tới trọng âm',
        tone: 'blue',
        examples: [
          { word: 'excite', ipa: '/ɪkˈsaɪt/', highlight: 'x' },
          { word: 'experience', ipa: '/ɪkˈspɪə.ri.əns/', highlight: 'x' },
          { word: 'explore', ipa: '/ɪkˈsplɔː/', highlight: 'x' },
          { word: 'explosive', ipa: '/ɪkˈspləʊ.sɪv/', highlight: 'x' },
        ],
      },
      {
        id: 'x-3',
        label: 'Đứng sau trọng âm',
        phoneme: '/ks/',
        condition: 'Khi trọng âm nằm trước [x] hoặc [x] đứng cuối từ',
        tone: 'emerald',
        examples: [
          { word: 'exercise', ipa: '/ˈek.sə.saɪz/', highlight: 'x' },
          { word: 'paradox', ipa: '/ˈpæ.rə.dɒks/', highlight: 'x' },
          { word: 'suffix', ipa: '/ˈsʌ.fɪks/', highlight: 'x' },
          { word: 'execute', ipa: '/ˈek.sɪ.kjuːt/', highlight: 'x' },
        ],
      },
    ],
  },
  {
    id: 'mm-n-ch-th',
    group: 'consonant',
    groupLabel: 'Phụ âm biến đổi',
    centerSymbol: '[n · ch · th]',
    title: 'Bộ ba [n], [ch] và [th]',
    subtitle: 'Các biến thể cốt lõi thường hay phát âm nhầm',
    bookRef: 'Phần V – XII',
    mnemonic: '[n] gặp /k, g/ thành /ŋ/; [ch] gốc Hy Lạp đọc /k/; [th] từ chức năng & giữa 2 nguyên âm đọc /ð/.',
    branches: [
      {
        id: 'nct-1',
        label: '[n] trước /k, g/ & [ng]',
        phoneme: '/ŋ/',
        condition: '[n] + [k] mặt chữ hoặc [n] đứng trước phụ âm đọc thành /g, k/',
        tone: 'red',
        examples: [
          { word: 'drinking', ipa: '/ˈdrɪŋ.kɪŋ/', highlight: 'n, ng' },
          { word: 'singular', ipa: '/ˈsɪŋ.gjʊ.lə/', highlight: 'n' },
          { word: 'flamenco', ipa: '/fləˈmeŋ.kəʊ/', highlight: 'n' },
        ],
      },
      {
        id: 'nct-2',
        label: '[ch] thường vs gốc Hy Lạp / Pháp',
        phoneme: '/tʃ/ · /k/ · /ʃ/',
        condition: 'Chung: /tʃ/. Hy Lạp (arch, chr, sch, y+ch): /k/. Pháp: /ʃ/.',
        tone: 'blue',
        examples: [
          { word: 'approach', ipa: '/əˈprəʊtʃ/', highlight: 'ch', note: 'chung /tʃ/' },
          { word: 'architect', ipa: '/ˈɑː.kɪ.tekt/', highlight: 'ch', note: 'Hy Lạp /k/' },
          { word: 'chemistry', ipa: '/ˈke.mɪs.tri/', highlight: 'ch', note: 'Hy Lạp /k/' },
          { word: 'machine', ipa: '/məˈʃiːn/', highlight: 'ch', note: 'Pháp /ʃ/' },
        ],
      },
      {
        id: 'nct-3',
        label: '[th] rung (hữu thanh)',
        phoneme: '/ð/',
        condition: 'Từ chức năng (this, that), giữa 2 nguyên âm hoặc đuôi [-ther]',
        tone: 'amber',
        examples: [
          { word: 'together', ipa: '/təˈge.ðə/', highlight: 'th' },
          { word: 'mother', ipa: '/ˈmʌ.ðə/', highlight: 'th' },
          { word: 'weather', ipa: '/ˈwe.ðə/', highlight: 'th' },
        ],
      },
      {
        id: 'nct-4',
        label: '[th] không rung (vô thanh)',
        phoneme: '/θ/',
        condition: 'Các danh từ, động từ, tính từ còn lại',
        tone: 'emerald',
        examples: [
          { word: 'therapist', ipa: '/ˈθe.rə.pɪst/', highlight: 'th' },
          { word: 'healthy', ipa: '/ˈhel.θi/', highlight: 'th' },
          { word: 'bath', ipa: '/bɑːθ/', highlight: 'th' },
        ],
      },
    ],
  },

  // ========= QUY TẮC VÀNG & CỤM ĐUÔI =========
  {
    id: 'mm-ia-ate',
    group: 'golden',
    groupLabel: 'Quy tắc vàng',
    centerSymbol: '[ia..iu] & [ate]',
    title: 'Mẹo "Sài Gòn City" & Đuôi [ate]',
    subtitle: 'Hai bí quyết giải mã hàng nghìn từ dài cực nhanh trong sách',
    bookRef: 'Phần III – VI',
    mnemonic: 'Sau S-G-C-T ("Sài Gòn City"), cụm [ia, ie, io] gộp gọn thành 1 âm /ə/ duy nhất!',
    branches: [
      {
        id: 'g-sgct',
        label: 'Sau [s, g, c, t] — "Sài Gòn City"',
        phoneme: '/ə/',
        condition: '[ia, ie, io] đứng ngay sau s, g, c, t → đọc gọn 1 âm /ə/',
        tone: 'red',
        examples: [
          { word: 'creation', ipa: '/kriˈeɪ.ʃən/', highlight: 'io' },
          { word: 'official', ipa: '/əˈfɪ.ʃəl/', highlight: 'ia' },
          { word: 'delicious', ipa: '/dɪˈlɪ.ʃəs/', highlight: 'io' },
          { word: 'conversion', ipa: '/kənˈvɜː.ʃən/', highlight: 'io' },
        ],
      },
      {
        id: 'g-other',
        label: 'Sau phụ âm khác & [iu]',
        phoneme: '/i.ə/',
        condition: 'Tách thành 2 âm /i.ə/ (riêng [iu] LUÔN đọc /i.ə/)',
        tone: 'blue',
        examples: [
          { word: 'industrial', ipa: '/ɪnˈdʌs.tri.əl/', highlight: 'ia' },
          { word: 'memorial', ipa: '/məˈmɔː.ri.əl/', highlight: 'ia' },
          { word: 'medium', ipa: '/ˈmiː.di.əm/', highlight: 'iu' },
          { word: 'podium', ipa: '/ˈpəʊ.di.əm/', highlight: 'iu' },
        ],
      },
      {
        id: 'g-ate-v',
        label: 'Đuôi [ate] là Động từ',
        phoneme: '/eɪt/',
        condition: 'Trọng âm cách [ate] 1 âm tiết, đuôi [ate] giữ âm /eɪt/',
        tone: 'emerald',
        examples: [
          { word: 'elevate', ipa: '/ˈe.lɪ.veɪt/', highlight: 'ate' },
          { word: 'cultivate', ipa: '/ˈkʌl.tɪ.veɪt/', highlight: 'ate' },
          { word: 'negotiate', ipa: '/nɪˈgəʊ.ʃi.eɪt/', highlight: 'ate' },
        ],
      },
      {
        id: 'g-ate-na',
        label: 'Đuôi [ate] là Danh / Tính từ',
        phoneme: '/ət/',
        condition: 'Trọng âm cách 1 âm tiết, đuôi [ate] rút nhẹ thành /ət/',
        tone: 'amber',
        examples: [
          { word: 'accurate', ipa: '/ˈæ.kjʊ.rət/', highlight: 'ate' },
          { word: 'private', ipa: '/ˈpraɪ.vət/', highlight: 'ate' },
          { word: 'delicate', ipa: '/ˈde.lɪ.kət/', highlight: 'ate' },
        ],
      },
    ],
  },
  {
    id: 'mm-clusters',
    group: 'golden',
    groupLabel: 'Quy tắc vàng',
    centerSymbol: "(') & (.)",
    title: 'Đặt dấu Trọng âm & Tách âm',
    subtitle: 'Bài 9 & 10: Nhóm phụ âm (Consonant Clusters) không tách rời',
    bookRef: 'Phần I · Bài 9 – 10',
    mnemonic: '1 phụ âm → đặt trước nó. ≥2 phụ âm: thuộc Nhóm phụ âm → đi liền nhau; không thuộc → tách đôi ở giữa!',
    branches: [
      {
        id: 'cl-l',
        label: 'Nhóm đi với [L]',
        phoneme: 'bl, cl, fl, gl, pl',
        condition: 'Giữ nguyên cụm, đặt dấu trọng âm / dấu tách trước chữ đầu',
        tone: 'red',
        examples: [
          { word: 'blanket', ipa: '/ˈblæŋ.kɪt/', highlight: 'bl' },
          { word: 'explosive', ipa: '/ɪkˈspləʊ.sɪv/', highlight: 'spl' },
          { word: 'complete', ipa: '/kəmˈpliːt/', highlight: 'pl' },
        ],
      },
      {
        id: 'cl-r',
        label: 'Nhóm đi với [R]',
        phoneme: 'br, cr, fr, gr, pr, tr, thr',
        condition: 'Đi liền không tách (program → ˈprəʊ.græm)',
        tone: 'blue',
        examples: [
          { word: 'program', ipa: '/ˈprəʊ.græm/', highlight: 'pr, gr' },
          { word: 'describe', ipa: '/dɪˈskraɪb/', highlight: 'scr' },
          { word: 'library', ipa: '/ˈlaɪ.brə.ri/', highlight: 'br' },
        ],
      },
      {
        id: 'cl-s',
        label: 'Nhóm bắt đầu bằng [S]',
        phoneme: 'sl, sm, sn, sp, sk, st, sw, str, spr...',
        condition: 'Cụm [s + phụ âm] đứng trước âm nhấn đi liền nhau',
        tone: 'emerald',
        examples: [
          { word: 'strawberry', ipa: '/ˈstrɔː.bə.ri/', highlight: 'str' },
          { word: 'responsive', ipa: '/rɪˈspɒn.sɪv/', highlight: 'sp' },
          { word: 'standard', ipa: '/ˈstæn.dəd/', highlight: 'st' },
        ],
      },
      {
        id: 'cl-split',
        label: 'KHÔNG thuộc nhóm phụ âm',
        phoneme: 'Tách giữa 2 phụ âm',
        condition: 'Chữ trước khép âm đầu, chữ sau mở âm tiết tiếp theo',
        tone: 'amber',
        examples: [
          { word: 'important', ipa: '/ɪmˈpɔː.tənt/', highlight: 'mp' },
          { word: 'inviting', ipa: '/ɪnˈvaɪ.tɪŋ/', highlight: 'nv' },
          { word: 'subject', ipa: '/ˈsʌb.dʒɪkt/', highlight: 'bj' },
          { word: 'absent', ipa: '/ˈæb.sənt/', highlight: 'bs' },
        ],
      },
    ],
  },

  // ========= TỔNG HỢP 5 NGUYÊN ÂM NHẤN =========
  {
    id: 'mm-vowel-a',
    group: 'vowel',
    groupLabel: 'Nguyên âm nhấn',
    centerSymbol: '[a]',
    title: 'Tổng hợp 4 cách đọc nguyên âm [a]',
    subtitle: 'Giải quyết dứt điểm apple (/æ/) vs maple (/eɪ/) vs walk (/ɔː/) vs quality (/ɒ/)',
    bookRef: 'Phần III · Bài 18 – 39',
    mnemonic: 'Chỉ cần nhìn phía sau [a] là 1 phụ âm + đuôi mở → /eɪ/; sau w/qu → /ɒ/; al/au/aw → /ɔː/; còn lại → /æ/.',
    branches: [
      {
        id: 'va-1',
        label: '[a] + 1 phụ âm + [e, ing, le, y, er, ia, io] & [ai, ay, ange]',
        phoneme: '/eɪ/',
        condition: 'Trừ phụ âm [r]',
        tone: 'red',
        examples: [
          { word: 'maple', ipa: '/ˈmeɪ.pəl/', highlight: 'a' },
          { word: 'baking', ipa: '/ˈbeɪ.kɪŋ/', highlight: 'a' },
          { word: 'creation', ipa: '/kriˈeɪ.ʃən/', highlight: 'a' },
          { word: 'available', ipa: '/əˈveɪ.lə.bəl/', highlight: 'ai' },
        ],
      },
      {
        id: 'va-2',
        label: '[al] + phụ âm, [aw], [au]',
        phoneme: '/ɔː/',
        condition: 'Cụm nguyên âm mở sâu',
        tone: 'blue',
        examples: [
          { word: 'always', ipa: '/ˈɔːl.weɪz/', highlight: 'al' },
          { word: 'strawberry', ipa: '/ˈstrɔː.bə.ri/', highlight: 'aw' },
          { word: 'auto', ipa: '/ˈɔː.təʊ/', highlight: 'au' },
        ],
      },
      {
        id: 'va-3',
        label: '[w, wh, qu] + [a]',
        phoneme: '/ɒ/',
        condition: 'Phụ âm tròn môi kéo [a] thành /ɒ/',
        tone: 'amber',
        examples: [
          { word: 'quality', ipa: '/ˈkwɒ.lɪ.ti/', highlight: 'a' },
          { word: 'warranty', ipa: '/ˈwɒ.rən.ti/', highlight: 'a' },
          { word: 'wash', ipa: '/wɒʃ/', highlight: 'a' },
        ],
      },
      {
        id: 'va-4',
        label: 'Các trường hợp còn lại',
        phoneme: '/æ/',
        condition: '[a] + 2 phụ âm hoặc từ đóng',
        tone: 'emerald',
        examples: [
          { word: 'apple', ipa: '/ˈæp.əl/', highlight: 'a' },
          { word: 'backing', ipa: '/ˈbæ.kɪŋ/', highlight: 'a' },
          { word: 'additive', ipa: '/ˈæ.dɪ.tɪv/', highlight: 'a' },
          { word: 'gymnastic', ipa: '/dʒɪmˈnæs.tɪk/', highlight: 'a' },
        ],
      },
    ],
  },
  {
    id: 'mm-vowel-eio',
    group: 'vowel',
    groupLabel: 'Nguyên âm nhấn',
    centerSymbol: '[e · i · o · u]',
    title: 'Tổng hợp nguyên âm [e], [i/y], [o], [u]',
    subtitle: 'Quy luật mở (đọc tên chữ cái) vs Quy luật đóng (âm ngắn)',
    bookRef: 'Phần IV – VII · Bài 40 – 106',
    mnemonic: 'Điểm chung cực kỳ dễ nhớ: Nguyên âm + 1 phụ âm (trừ R) + [e, ing] thường đọc đúng tên chữ cái (/eɪ, iː, aɪ, əʊ, juː/)!',
    branches: [
      {
        id: 'veio-e',
        label: 'Nguyên âm [e]',
        phoneme: '/iː/ vs /e/',
        condition: '/iː/: +1 phụ âm + [e, ing, ia, ie, io, iu], [ee], phần lớn [ea]. Còn lại: /e/.',
        tone: 'red',
        examples: [
          { word: 'deletion', ipa: '/dɪˈliː.ʃən/', highlight: 'e', note: '/iː/' },
          { word: 'elevate', ipa: '/ˈe.lɪ.veɪt/', highlight: 'e', note: '/e/' },
          { word: 'electric', ipa: '/ɪˈlek.trɪk/', highlight: 'e', note: '/e/' },
        ],
      },
      {
        id: 'veio-i',
        label: 'Nguyên âm [i] & [y]',
        phoneme: '/aɪ/ vs /ɪ/',
        condition: '/aɪ/: +1 phụ âm + [e, ing], [igh/ign], +[br/cr/dr/pr], [-fy]. Còn lại (và trước ia/io): /ɪ/.',
        tone: 'blue',
        examples: [
          { word: 'driving', ipa: '/ˈdraɪ.vɪŋ/', highlight: 'i', note: '/aɪ/' },
          { word: 'library', ipa: '/ˈlaɪ.brə.ri/', highlight: 'i', note: '/aɪ/' },
          { word: 'drinking', ipa: '/ˈdrɪŋ.kɪŋ/', highlight: 'i', note: '/ɪ/' },
          { word: 'edition', ipa: '/ɪˈdɪ.ʃən/', highlight: 'i', note: '/ɪ/' },
        ],
      },
      {
        id: 'veio-o',
        label: 'Nguyên âm [o]',
        phoneme: '/əʊ/ · /ɒ/ · /ʌ/',
        condition: '/əʊ/: +1 phụ âm + [e, ing, a, o, ia, io, sive], [oa], [old]. /ʌ/: love, money... Còn lại: /ɒ/.',
        tone: 'amber',
        examples: [
          { word: 'coding', ipa: '/ˈkəʊ.dɪŋ/', highlight: 'o', note: '/əʊ/' },
          { word: 'emotion', ipa: '/ɪˈməʊ.ʃən/', highlight: 'o', note: '/əʊ/' },
          { word: 'nodding', ipa: '/ˈnɒ.dɪŋ/', highlight: 'o', note: '/ɒ/' },
          { word: 'mother', ipa: '/ˈmʌ.ðə/', highlight: 'o', note: '/ʌ/' },
        ],
      },
      {
        id: 'veio-u',
        label: 'Nguyên âm [u]',
        phoneme: '/ʌ/ · /uː/ · /juː/',
        condition: '+ ≥2 phụ âm → /ʌ/; sau [r, l, tr, ch, j] → /uː/; còn lại → /juː/.',
        tone: 'emerald',
        examples: [
          { word: 'budget', ipa: '/ˈbʌ.dʒɪt/', highlight: 'u', note: '/ʌ/' },
          { word: 'solution', ipa: '/səˈluː.ʃən/', highlight: 'u', note: '/uː/' },
          { word: 'community', ipa: '/kəˈmjuː.nɪ.ti/', highlight: 'u', note: '/juː/' },
        ],
      },
    ],
  },

  // ========= NGUYÊN ÂM + R =========
  {
    id: 'mm-vowel-r',
    group: 'vowel_r',
    groupLabel: 'Nguyên âm + [R]',
    centerSymbol: '[ar·er·ir·or·ur]',
    title: 'Hệ thống 5 Nguyên âm đi với [R]',
    subtitle: 'Tóm gọn Phần VIII – XII: So sánh khi sau R là Phụ âm vs Nguyên âm',
    bookRef: 'Phần VIII – XII · Bài 107 – 149',
    mnemonic: 'Bộ ba [er, ir, ur] + phụ âm đều quy về /ɜː/! Khi sau [r] là nguyên âm, hầu hết biến thành nguyên âm đôi có /ə/.',
    branches: [
      {
        id: 'vr-ar',
        label: '[ar] & [air]',
        phoneme: '/ɑː/ · /eə/ · /ɔː/',
        condition: '+ phụ âm → /ɑː/; + nguyên âm & [air] → /eə/; sau [w] + phụ âm → /ɔː/.',
        tone: 'red',
        examples: [
          { word: 'parking', ipa: '/ˈpɑː.kɪŋ/', highlight: 'ar', note: '/ɑː/' },
          { word: 'paring', ipa: '/ˈpeə.rɪŋ/', highlight: 'ar', note: '/eə/' },
          { word: 'warm', ipa: '/wɔːm/', highlight: 'ar', note: 'sau w → /ɔː/' },
        ],
      },
      {
        id: 'vr-er',
        label: '[er] & [ear]',
        phoneme: '/ɜː/ · /ɪə/ · /e/',
        condition: '+ phụ âm / cuối từ → /ɜː/; + [ia, ie, io, e] → /ɪə/; [err] → /e/.',
        tone: 'blue',
        examples: [
          { word: 'converse', ipa: '/kənˈvɜːs/', highlight: 'er', note: '/ɜː/' },
          { word: 'experience', ipa: '/ɪkˈspɪə.ri.əns/', highlight: 'er', note: '/ɪə/' },
          { word: 'deterrent', ipa: '/dɪˈte.rənt/', highlight: 'er', note: 'err → /e/' },
        ],
      },
      {
        id: 'vr-ir',
        label: '[ir]',
        phoneme: '/ɜː/ vs /aɪə/',
        condition: '+ phụ âm / cuối từ → /ɜː/; + nguyên âm → /aɪə/.',
        tone: 'emerald',
        examples: [
          { word: 'circular', ipa: '/ˈsɜː.kjʊ.lə/', highlight: 'ir', note: '/ɜː/' },
          { word: 'confirm', ipa: '/kənˈfɜːm/', highlight: 'ir', note: '/ɜː/' },
          { word: 'require', ipa: '/rɪˈkwaɪə/', highlight: 'ir', note: '/aɪə/' },
          { word: 'enquiring', ipa: '/ɪnˈkwaɪə.rɪŋ/', highlight: 'ir', note: '/aɪə/' },
        ],
      },
      {
        id: 'vr-or-ur',
        label: '[or] & [ur]',
        phoneme: '/ɔː/ · /ɜː/ · /jʊə/',
        condition: '[or]: sau w → /ɜː/, khác → /ɔː/. [ur]: + phụ âm → /ɜː/, + nguyên âm → /jʊə/.',
        tone: 'amber',
        examples: [
          { word: 'important', ipa: '/ɪmˈpɔː.tənt/', highlight: 'or', note: '/ɔː/' },
          { word: 'work', ipa: '/wɜːk/', highlight: 'or', note: 'sau w → /ɜː/' },
          { word: 'burgle', ipa: '/ˈbɜː.gəl/', highlight: 'ur', note: '/ɜː/' },
          { word: 'incurious', ipa: '/ɪnˈkjʊə.ri.əs/', highlight: 'ur', note: '/jʊə/' },
        ],
      },
    ],
  },
];

export interface StressTriggerRule {
  id: string;
  positionLabel: string;
  badgeCode: string;
  tone: 'red' | 'blue' | 'emerald' | 'amber';
  patterns: string[];
  explanation: string;
  examples: { word: string; ipa: string; trigger: string }[];
}

export const STRESS_CHEAT_SHEET: StressTriggerRule[] = [
  {
    id: 'st-before',
    positionLabel: 'Nhấn NGAY TRƯỚC dấu hiệu',
    badgeCode: '← NGAY TRƯỚC',
    tone: 'red',
    patterns: ['ia, ie, ien, io, iu, ious', 'ic', 'sive', 'ish', 'ula', 'val, sal', 'o (cuối từ)'],
    explanation: 'Hễ thấy các đuôi này, lùi ngay 1 âm tiết đứng trước nó để đặt dấu trọng âm chính.',
    examples: [
      { word: 'creation', ipa: '/kriˈeɪ.ʃən/', trigger: 'io' },
      { word: 'electric', ipa: '/ɪˈlek.trɪk/', trigger: 'ic' },
      { word: 'responsive', ipa: '/rɪˈspɒn.sɪv/', trigger: 'sive' },
      { word: 'survival', ipa: '/səˈvaɪ.vəl/', trigger: 'val' },
    ],
  },
  {
    id: 'st-skip1',
    positionLabel: 'Nhấn CÁCH dấu hiệu 1 âm tiết',
    badgeCode: '←← CÁCH 1 ÂM',
    tone: 'blue',
    patterns: ['ate', 'ator (≥4 âm)', 'ty', 'ise / ize / yse', 'ute / ude', 'ite / yte', 'fy', 'my', 'y (từ 3 âm)'],
    explanation: 'Bỏ qua 1 âm tiết sát đuôi, nhấn trọng âm vào âm tiết thứ 3 tính từ cuối lên.',
    examples: [
      { word: 'elevate', ipa: '/ˈe.lɪ.veɪt/', trigger: 'ate' },
      { word: 'community', ipa: '/kəˈmjuː.nɪ.ti/', trigger: 'ty' },
      { word: 'library', ipa: '/ˈlaɪ.brə.ri/', trigger: 'y' },
      { word: 'specify', ipa: '/ˈspe.sɪ.faɪ/', trigger: 'fy' },
    ],
  },
  {
    id: 'st-count',
    positionLabel: 'Đếm 1 vs 2 phụ âm trước hậu tố',
    badgeCode: '1 vs 2 PHỤ ÂM',
    tone: 'amber',
    patterns: ['ive', 'ant / ance', 'ent / ence', 'al', 'ous', 'or', 'age (3 âm)', 'ary / ory', 'le (≥3 âm)'],
    explanation: 'Trước hậu tố có 1 phụ âm (hoặc nguyên âm) → cách 1 âm. Có 2 phụ âm → nhấn ngay trước hậu tố!',
    examples: [
      { word: 'additive', ipa: '/ˈæ.dɪ.tɪv/', trigger: '1 phụ âm (t) → cách 1' },
      { word: 'addictive', ipa: '/əˈdɪk.tɪv/', trigger: '2 phụ âm (ct) → ngay trước' },
      { word: 'decimal', ipa: '/ˈde.sɪ.məl/', trigger: '1 phụ âm (m) → cách 1' },
      { word: 'parental', ipa: '/pəˈren.təl/', trigger: '2 phụ âm (nt) → ngay trước' },
    ],
  },
  {
    id: 'st-first',
    positionLabel: 'Từ 2 âm tiết: Nhấn ÂM ĐẦU TIÊN',
    badgeCode: 'ÂM 1 (2 ÂM TIẾT)',
    tone: 'emerald',
    patterns: ['le', 'ing', 'y / ey', 'er', 'a (cuối)', 'et', 'ge', 'al / il', 'x (cuối)', 'ile / ule'],
    explanation: 'Hầu hết danh từ/tính từ 2 âm tiết kết thúc bằng các đuôi này nhấn ở âm tiết thứ nhất.',
    examples: [
      { word: 'apple', ipa: '/ˈæp.əl/', trigger: 'le' },
      { word: 'coding', ipa: '/ˈkəʊ.dɪŋ/', trigger: 'ing' },
      { word: 'baker', ipa: '/ˈbeɪ.kə/', trigger: 'er' },
      { word: 'budget', ipa: '/ˈbʌ.dʒɪt/', trigger: 'et' },
    ],
  },
  {
    id: 'st-prefix',
    positionLabel: 'Tiền tố đầu từ: Nhấn ÂM THỨ 2',
    badgeCode: 'ÂM 2 (TIỀN TỐ)',
    tone: 'red',
    patterns: ['a-', 'de-', 'en-', 're-', 'be-', 'ex-', 'con- / com-', 'in- / im-', 'di- / dis-', 'pro- / su-'],
    explanation: 'Các động từ 2 âm tiết (hoặc thêm -ing/-er thành 3 âm) bắt đầu bằng tiền tố sẽ nhấn vào gốc từ ở âm 2.',
    examples: [
      { word: 'amaze', ipa: '/əˈmeɪz/', trigger: 'a-' },
      { word: 'debate', ipa: '/dɪˈbeɪt/', trigger: 'de-' },
      { word: 'resign', ipa: '/rɪˈzaɪn/', trigger: 're-' },
      { word: 'converse', ipa: '/kənˈvɜːs/', trigger: 'con-' },
    ],
  },
  {
    id: 'st-self',
    positionLabel: 'Nhấn vào CHÍNH DẤU HIỆU',
    badgeCode: '★ CHÍNH NÓ',
    tone: 'blue',
    patterns: ['ai', 'ay', 'ange', 'ea', 'oa', 'au', 'aw', 'ee', 'eer'],
    explanation: 'Các tổ hợp nguyên âm đôi mạnh này tự hút trọng âm chính rơi thẳng vào chính nó.',
    examples: [
      { word: 'available', ipa: '/əˈveɪ.lə.bəl/', trigger: 'ai' },
      { word: 'arrange', ipa: '/əˈreɪndʒ/', trigger: 'ange' },
      { word: 'approach', ipa: '/əˈprəʊtʃ/', trigger: 'oa' },
      { word: 'engineer', ipa: '/ˌen.dʒɪˈnɪə/', trigger: 'eer' },
    ],
  },
];
