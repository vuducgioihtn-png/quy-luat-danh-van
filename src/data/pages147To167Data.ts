export interface MindmapBranch147 {
  step: string;
  label: string;
  rule: string;
  tone: 'red' | 'amber' | 'emerald' | 'blue';
}

export interface SimpleWord147 {
  word: string;
  ipa: string;
  cue: string;
  table?: 1 | 2 | 3;
}

export interface VowelEReflexWord {
  word: string;
  ipa: string;
  sound: '/iː/' | '/e/';
  cue: string;
  table: 1 | 2;
}

export interface VowelAReflexWord147 {
  word: string;
  ipa: string;
  sound: '/eɪ/' | '/æ/';
  cue: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 147 – 149 · BẢNG ③ [al]→/ɔːl/ & BÀI 37: [al]→/æl/
// =========================================================================

export const P147_AL_LONG_TABLE3: SimpleWord147[] = [
  { word: 'salt', ipa: '/sɔːlt/', cue: '[al]+t → /ɔːl/' },
  { word: 'scald', ipa: '/skɔːld/', cue: '[al]+d → /ɔːl/' },
  { word: 'talk', ipa: '/tɔːk/', cue: '[al]+k ([l] câm) → /ɔː/' },
  { word: 'walk', ipa: '/wɔːk/', cue: '[al]+k ([l] câm) → /ɔː/' },
  { word: 'walrus', ipa: '/ˈwɔːl.rəs/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'Malta', ipa: '/ˈmɔːl.tə/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'walnut', ipa: '/ˈwɔːl.nʌt/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'salty', ipa: '/ˈsɔːl.ti/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'falsetto', ipa: '/fɔːlˈse.təʊ/', cue: '[al] nhẹ → dấu huyền' },
  { word: 'falsify', ipa: '/ˈfɔːl.sɪ.faɪ/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'falsity', ipa: '/ˈfɔːl.sɪ.ti/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'malty', ipa: '/ˈmɔːl.ti/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'Nepal', ipa: '/nɪˈpɔːl/', cue: '[al] cuối từ → /ˈpɔːl/' },
  { word: 'paltry', ipa: '/ˈpɔːl.tri/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'psalter', ipa: '/ˈsɔːl.tə/', cue: '[p] câm, nhấn [al]' },
  { word: 'psaltery', ipa: '/ˈsɔːl.tə.ri/', cue: '[p] câm, nhấn [al]' },
  { word: 'fallout', ipa: '/ˈfɔː.laʊt/', cue: 'nhấn [fall] → /ˈfɔː/' },
  { word: 'falsely', ipa: '/ˈfɔːl.sə.li/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'falser', ipa: '/ˈfɔːl.sə/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'installable', ipa: '/ɪnˈstɔː.lə.bl/', cue: 'nhấn [stall] → /ˈstɔː/' },
  { word: 'stalwart', ipa: '/ˈstɔːl.wət/', cue: 'nhấn [al] → /ˈɔːl/' },
  { word: 'recall', ipa: '/rɪˈkɔːl/', cue: '[al] cuối nhấn → /ˈkɔːl/' },
  { word: 'recalling', ipa: '/rɪˈkɔː.lɪŋ/', cue: 'nhấn [call] → /ˈkɔː/' },
  { word: 'walking', ipa: '/ˈwɔː.kɪŋ/', cue: '[l] câm → /ˈwɔː/' },
];

export const B37_AL_AE_WORDS: SimpleWord147[] = [
  // Bảng 1 (Trang 149)
  { word: 'album', ipa: '/ˈæl.bəm/', cue: 'nhấn [al] → /ˈæl/', table: 1 },
  { word: 'alga', ipa: '/ˈæl.ɡə/', cue: '[g]+a=/ɡ/, [al]=/ˈæl/', table: 1 },
  { word: 'alpha', ipa: '/ˈæl.fə/', cue: '[ph]=/f/, [al]=/ˈæl/', table: 1 },
  { word: 'alto', ipa: '/ˈæl.təʊ/', cue: 'nhấn [al] → /ˈæl/', table: 1 },
  { word: 'salsa', ipa: '/ˈsæl.sə/', cue: 'nhấn [al] → /ˈæl/', table: 1 },
  { word: 'salvage', ipa: '/ˈsæl.vɪdʒ/', cue: '[g]+e=/dʒ/, [al]=/ˈæl/', table: 1 },
  { word: 'salvo', ipa: '/ˈsæl.vəʊ/', cue: 'nhấn [al] → /ˈæl/', table: 1 },
  { word: 'scalp', ipa: '/skælp/', cue: '[c]+a=/k/, [al]=/æl/', table: 1 },
  { word: 'shall', ipa: '/ʃæl/', cue: 'ngoại lệ [all] → /æl/', table: 1 },
  { word: 'scalpel', ipa: '/ˈskæl.pəl/', cue: 'nhấn [al] → /ˈæl/', table: 1 },
  { word: 'talcum', ipa: '/ˈtæl.kəm/', cue: 'nhấn [al] → /ˈæl/', table: 1 },
  { word: 'valve', ipa: '/vælv/', cue: '[al] → /æl/', table: 1 },
  { word: 'albino', ipa: '/ælˈbiː.nəʊ/', cue: '[al] nhẹ → dấu huyền', table: 1 },
  { word: 'alchemist', ipa: '/ˈæl.kɪ.mɪst/', cue: '[ch] Hy Lạp=/k/', table: 1 },
  { word: 'alphabet', ipa: '/ˈæl.fə.bɪt/', cue: 'nhấn [al] → /ˈæl/', table: 1 },
  { word: 'balcony', ipa: '/ˈbæl.kə.ni/', cue: '3 âm đuôi [y] → nhấn âm 1', table: 1 },
  { word: 'alphabetic', ipa: '/ˌæl.fəˈbe.tɪk/', cue: 'trọng âm phụ [al] → /ˌæl/', table: 1 },
  { word: 'altitude', ipa: '/ˈæl.tɪ.tjuːd/', cue: 'nhấn [al] → /ˈæl/', table: 1 },
  { word: 'altruistic', ipa: '/ˌæl.trʊˈɪ.stɪk/', cue: 'trọng âm phụ [al] → /ˌæl/', table: 1 },
  { word: 'amalgam', ipa: '/əˈmæl.ɡəm/', cue: '[g]+a=/ɡ/, nhấn [mal]', table: 1 },
  // Bảng 2 (Trang 149)
  { word: 'Albania', ipa: '/ælˈbeɪ.nɪ.ə/', cue: '[al] nhẹ → dấu huyền', table: 2 },
  { word: 'calcium', ipa: '/ˈkæl.sɪ.əm/', cue: '[c]+i=/s/, nhấn [cal]', table: 2 },
  { word: 'calculate', ipa: '/ˈkæl.kjʊ.leɪt/', cue: 'cách [ate] 1 âm → nhấn [cal]', table: 2 },
  { word: 'calculus', ipa: '/ˈkæl.kjʊ.ləs/', cue: 'nhấn [cal] → /ˈkæl/', table: 2 },
  { word: 'Algeria', ipa: '/ælˈdʒɪə.rɪ.ə/', cue: '[g]+e=/dʒ/, [al] nhẹ', table: 2 },
  { word: 'calvary', ipa: '/ˈkæl.və.ri/', cue: '3 âm đuôi [y] → nhấn [cal]', table: 2 },
  { word: 'contralto', ipa: '/kənˈtræl.təʊ/', cue: 'nhấn [tral] → /ˈtræl/', table: 2 },
  { word: 'heraldic', ipa: '/heˈræl.dɪk/', cue: 'trước [ic] → nhấn [ral]', table: 2 },
  { word: 'catalysis', ipa: '/kəˈtæ.lɪ.sɪs/', cue: '[al]+NA → tách [l] sang sau', table: 2 },
  { word: 'enthalpy', ipa: '/ɪnˈθæl.pi/', cue: 'nhấn [thal] → /ˈθæl/', table: 2 },
  { word: 'galvanic', ipa: '/ɡælˈvæ.nɪk/', cue: '[g]+a=/ɡ/, [al] nhẹ', table: 2 },
  { word: 'nostalgic', ipa: '/nəˈstæl.dʒɪk/', cue: '[g]+i=/dʒ/, trước [ic]', table: 2 },
  { word: 'palpable', ipa: '/ˈpæl.pə.bl/', cue: 'nhấn [pal] → /ˈpæl/', table: 2 },
  { word: 'palpitate', ipa: '/ˈpæl.pɪ.teɪt/', cue: 'cách [ate] 1 âm → nhấn [pal]', table: 2 },
  { word: 'palpate', ipa: '/ˈpæl.peɪt/', cue: 'nhấn [pal] → /ˈpæl/', table: 2 },
  { word: 'galvanise', ipa: '/ˈɡæl.və.naɪz/', cue: '[g]+a=/ɡ/, nhấn [gal]', table: 2 },
  { word: 'alchemy', ipa: '/ˈæl.kɪ.mi/', cue: '[ch]=/k/, 3 âm đuôi [y]', table: 2 },
  { word: 'alcohol', ipa: '/ˈæl.kə.hɒl/', cue: 'nhấn [al] → /ˈæl/', table: 2 },
  { word: 'alcoholic', ipa: '/ˌæl.kəˈhɒ.lɪk/', cue: 'trước [ic] nhấn [ho], phụ [al]', table: 2 },
  { word: 'calcify', ipa: '/ˈkæl.sɪ.faɪ/', cue: '[c]+i=/s/, nhấn [cal]', table: 2 },
];

export const B37_CONTRAST_QUIZ = [
  { word: 'salt', ipa: '/sɔːlt/', correct: '/ɔːl/', explain: '[al]+t nhóm Bài 36 → /ɔːl/.' },
  { word: 'salsa', ipa: '/ˈsæl.sə/', correct: '/æl/', explain: 'Từ nhóm Bài 37 (gốc Tây Ban Nha) → /æl/.' },
  { word: 'also', ipa: '/ˈɔːl.səʊ/', correct: '/ɔːl/', explain: 'Nhóm Bài 36 → /ˈɔːl.səʊ/.' },
  { word: 'alpha', ipa: '/ˈæl.fə/', correct: '/æl/', explain: 'Từ mẫu Bài 37 → /ˈæl.fə/.' },
  { word: 'shall', ipa: '/ʃæl/', correct: '/æl/', explain: 'Ngoại lệ cực hay gặp: dù [all] nhưng đọc /ʃæl/!' },
  { word: 'small', ipa: '/smɔːl/', correct: '/ɔːl/', explain: '[al]+l cuối từ → /smɔːl/.' },
  { word: 'balcony', ipa: '/ˈbæl.kə.ni/', correct: '/æl/', explain: 'Nhóm Bài 37 → /ˈbæl.kə.ni/.' },
  { word: 'walnut', ipa: '/ˈwɔːl.nʌt/', correct: '/ɔːl/', explain: 'Nhóm Bài 36 → /ˈwɔːl.nʌt/.' },
];

// =========================================================================
// CHẶNG 2 · TRANG 150 – 152 · BÀI 38: [a]→/ɒ/ ([w, wh, qu]+[a]) & SƠ ĐỒ [A]
// =========================================================================

export const P151_VOWEL_A_4_SOUNDS: MindmapBranch147[] = [
  { step: '1. Âm /eɪ/', label: '/eɪ/', rule: '[a] theo quy luật mở (/eɪ/): table, hate, baking, creation, facial, container, delay', tone: 'red' },
  { step: '2. Âm /æ/', label: '/æ/', rule: '[a] theo quy luật đóng (/æ/): apple, hat, backing, reaction, financial, gymnastic, alpha', tone: 'amber' },
  { step: '3. Âm /ɔː/', label: '/ɔː/', rule: '[al, aw, au] → đọc âm tròn dài /ɔː/: also, ball, walk, strawberry, lawyer, awesome', tone: 'emerald' },
  { step: '4. Âm /ɒ/', label: '/ɒ/', rule: '[w, wh, qu] + [a] → đọc âm /ɒ/: warranty, whatever, quality, quantity, watch, wallet', tone: 'blue' },
];

export const B38_PRACTICE_WORDS: SimpleWord147[] = [
  // Bảng 1 (Trang 152)
  { word: 'swab', ipa: '/swɒb/', cue: '[w]+a → /ɒ/', table: 1 },
  { word: 'quash', ipa: '/kwɒʃ/', cue: '[qu]=/kw/, [a]→/ɒ/', table: 1 },
  { word: 'squad', ipa: '/skwɒd/', cue: '[qu]=/kw/, [a]→/ɒ/', table: 1 },
  { word: 'squash', ipa: '/skwɒʃ/', cue: '[qu]=/kw/, [sh]=/ʃ/', table: 1 },
  { word: 'squat', ipa: '/skwɒt/', cue: '[qu]=/kw/, [a]→/ɒ/', table: 1 },
  { word: 'swamp', ipa: '/swɒmp/', cue: '[w]+a → /ɒ/', table: 1 },
  { word: 'swan', ipa: '/swɒn/', cue: '[w]+a → /ɒ/', table: 1 },
  { word: 'swap', ipa: '/swɒp/', cue: '[w]+a → /ɒ/', table: 1 },
  { word: 'quantum', ipa: '/ˈkwɒn.təm/', cue: '[qu]=/kw/, nhấn [quan]', table: 1 },
  { word: 'quarrel', ipa: '/ˈkwɒ.rəl/', cue: '[qu]=/kw/, nhấn [qua]', table: 1 },
  { word: 'quarry', ipa: '/ˈkwɒ.ri/', cue: '2 âm đuôi [y] → nhấn [qua]', table: 1 },
  { word: 'squalid', ipa: '/ˈskwɒ.lɪd/', cue: '[qu]=/kw/, nhấn [squa]', table: 1 },
  { word: 'quadrant', ipa: '/ˈkwɒ.drənt/', cue: '[qu]=/kw/, nhấn [qua]', table: 1 },
  { word: 'wallet', ipa: '/ˈwɒ.lɪt/', cue: '[w]+a → nhấn [wa]', table: 1 },
  { word: 'squabble', ipa: '/ˈskwɒ.bəl/', cue: '2 âm đuôi [le] → nhấn [squa]', table: 1 },
  { word: 'squashy', ipa: '/ˈskwɒ.ʃi/', cue: '2 âm đuôi [y] → nhấn [squa]', table: 1 },
  { word: 'warrant', ipa: '/ˈwɒ.rənt/', cue: '[w]+a → nhấn [wa]', table: 1 },
  { word: 'warren', ipa: '/ˈwɒ.rən/', cue: '[w]+a → nhấn [wa]', table: 1 },
  { word: 'waffle', ipa: '/ˈwɒ.fəl/', cue: '2 âm đuôi [le] → nhấn [wa]', table: 1 },
  { word: 'awash', ipa: '/əˈwɒʃ/', cue: '2 âm đầu [a] → nhấn [wash]', table: 1 },
  // Bảng 2 (Trang 152)
  { word: 'wad', ipa: '/wɒd/', cue: '[w]+a → /ɒ/', table: 2 },
  { word: 'wan', ipa: '/wɒn/', cue: '[w]+a → /ɒ/', table: 2 },
  { word: 'wand', ipa: '/wɒnd/', cue: '[w]+a → /ɒ/', table: 2 },
  { word: 'swat', ipa: '/swɒt/', cue: '[w]+a → /ɒ/', table: 2 },
  { word: 'want', ipa: '/wɒnt/', cue: '[w]+a → /ɒ/', table: 2 },
  { word: 'wash', ipa: '/wɒʃ/', cue: '[w]+a → /ɒ/', table: 2 },
  { word: 'what', ipa: '/wɒt/', cue: '[wh]+a → /ɒ/', table: 2 },
  { word: 'watch', ipa: '/wɒtʃ/', cue: '[w]+a → /ɒ/, [tch]=/tʃ/', table: 2 },
  { word: 'waddle', ipa: '/ˈwɒ.dəl/', cue: '2 âm đuôi [le] → nhấn [wa]', table: 2 },
  { word: 'swampy', ipa: '/ˈswɒm.pi/', cue: '2 âm đuôi [y] → nhấn [swam]', table: 2 },
  { word: 'quarantine', ipa: '/ˈkwɒ.rən.tiːn/', cue: '[qu]=/kw/, nhấn [qua]', table: 2 },
  { word: 'quality', ipa: '/ˈkwɒ.lɪ.ti/', cue: '3 âm đuôi [y] → nhấn [qua]', table: 2 },
  { word: 'wallaby', ipa: '/ˈwɒ.lə.bi/', cue: '3 âm đuôi [y] → nhấn [wa]', table: 2 },
  { word: 'warranty', ipa: '/ˈwɒ.rən.ti/', cue: '3 âm đuôi [y] → nhấn [wa]', table: 2 },
  { word: 'whatever', ipa: '/wɒtˈe.və/', cue: '[what] không nhấn → dấu huyền', table: 2 },
  { word: 'quantity', ipa: '/ˈkwɒn.tɪ.ti/', cue: '3 âm đuôi [y] → nhấn [quan]', table: 2 },
  { word: 'qualify', ipa: '/ˈkwɒ.lɪ.faɪ/', cue: '3 âm đuôi [y] → nhấn [qua]', table: 2 },
  { word: 'equality', ipa: '/iˈkwɒ.lɪ.ti/', cue: 'cách [y] 2 âm → nhấn [qua]', table: 2 },
  { word: 'quadruple', ipa: '/ˈkwɒ.drʊ.pəl/', cue: '[qu]=/kw/, nhấn [qua]', table: 2 },
  { word: 'quantify', ipa: '/ˈkwɒn.tɪ.faɪ/', cue: '3 âm đuôi [y] → nhấn [quan]', table: 2 },
];

// =========================================================================
// CHẶNG 3 · TRANG 153 – 154 · BÀI 39: QUY LUẬT [aw] ĐỌC LÀ /ɔː/
// =========================================================================

export const B39_MINDMAP: MindmapBranch147[] = [
  { step: '1. Trọng âm', label: 'Ở [aw] / Âm 1', rule: 'Phần lớn từ có [aw] nhấn ngay vào [aw] (strawberry cũng có [y] cuối → âm 1)', tone: 'red' },
  { step: '2. Âm [aw]', label: '/ɔː/', rule: '[aw] LUÔN đọc là /ɔː/ (thêm dấu sắc kéo dài khi nhấn trọng âm)', tone: 'amber' },
  { step: '3. Âm [e]', label: '/ɪ/ hoặc /ə/', rule: '[e] không nhấn trong strawberry đọc giảm nhẹ /ə/ hoặc /ɪ/', tone: 'emerald' },
  { step: '4. Âm [tr, b, r]', label: 'Giữ nguyên', rule: 'Phụ âm [tr, b, r] thuộc 12 phụ âm giữ nguyên → /tr/, /b/, /r/', tone: 'blue' },
];

export const B39_PRACTICE_WORDS: SimpleWord147[] = [
  // Bảng 1 (Trang 154)
  { word: 'awe', ipa: '/ɔː/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'awn', ipa: '/ɔːn/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'bawl', ipa: '/bɔːl/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'hawk', ipa: '/hɔːk/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'dawn', ipa: '/dɔːn/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'draw', ipa: '/drɔː/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'fawn', ipa: '/fɔːn/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'flaw', ipa: '/flɔː/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'claw', ipa: '/klɔː/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'crawl', ipa: '/krɔːl/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'brawl', ipa: '/brɔːl/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'brawn', ipa: '/brɔːn/', cue: '[aw] → /ɔː/', table: 1 },
  { word: 'brawny', ipa: '/ˈbrɔː.ni/', cue: 'nhấn [aw] → /ˈbrɔː/', table: 1 },
  { word: 'awning', ipa: '/ˈɔː.nɪŋ/', cue: 'nhấn [aw] → /ˈɔː/', table: 1 },
  { word: 'bawdy', ipa: '/ˈbɔː.di/', cue: 'nhấn [aw] → /ˈbɔː/', table: 1 },
  { word: 'dawdle', ipa: '/ˈdɔː.dəl/', cue: '2 âm đuôi [le] → nhấn [aw]', table: 1 },
  { word: 'lawyer', ipa: '/ˈlɔː.jə/', cue: 'nhấn [aw] → /ˈlɔː/', table: 1 },
  { word: 'awful', ipa: '/ˈɔː.fʊl/', cue: 'nhấn [aw] → /ˈɔː/', table: 1 },
  { word: 'awkward', ipa: '/ˈɔːk.wəd/', cue: 'nhấn [aw] → /ˈɔːk/', table: 1 },
  { word: 'bradawl', ipa: '/ˈbræ.dɔːl/', cue: 'ngoại lệ nhấn âm 1, [aw] nhẹ', table: 1 },
  // Bảng 2 (Trang 154)
  { word: 'drawl', ipa: '/drɔːl/', cue: '[aw] → /ɔː/', table: 2 },
  { word: 'drawn', ipa: '/drɔːn/', cue: '[aw] → /ɔː/', table: 2 },
  { word: 'jaw', ipa: '/dʒɔː/', cue: '[j]=/dʒ/, [aw]=/ɔː/', table: 2 },
  { word: 'law', ipa: '/lɔː/', cue: '[aw] → /ɔː/', table: 2 },
  { word: 'gawk', ipa: '/ɡɔːk/', cue: '[g]+a=/ɡ/, [aw]=/ɔː/', table: 2 },
  { word: 'pawn', ipa: '/pɔːn/', cue: '[aw] → /ɔː/', table: 2 },
  { word: 'lawn', ipa: '/lɔːn/', cue: '[aw] → /ɔː/', table: 2 },
  { word: 'squaw', ipa: '/skwɔː/', cue: '[qu]=/kw/, [aw]=/ɔː/', table: 2 },
  { word: 'squawk', ipa: '/skwɔːk/', cue: '[qu]=/kw/, [aw]=/ɔː/', table: 2 },
  { word: 'yawning', ipa: '/ˈjɔː.nɪŋ/', cue: 'nhấn [aw] → /ˈjɔː/', table: 2 },
  { word: 'macaw', ipa: '/məˈkɔː/', cue: 'nhấn [caw] → /ˈkɔː/', table: 2 },
  { word: 'awesome', ipa: '/ˈɔː.səm/', cue: 'nhấn [aw] → /ˈɔː/', table: 2 },
  { word: 'sawyer', ipa: '/ˈsɔː.jə/', cue: 'nhấn [aw] → /ˈsɔː/', table: 2 },
  { word: 'scrawny', ipa: '/ˈskrɔː.ni/', cue: 'nhấn [aw] → /ˈskrɔː/', table: 2 },
  { word: 'aweless', ipa: '/ˈɔː.ləs/', cue: 'nhấn [aw] → /ˈɔː/', table: 2 },
  { word: 'drawable', ipa: '/ˈdrɔː.ə.bl/', cue: 'nhấn [aw] → /ˈdrɔː/', table: 2 },
  { word: 'drawbridge', ipa: '/ˈdrɔː.brɪdʒ/', cue: 'nhấn [aw] → /ˈdrɔː/', table: 2 },
  { word: 'withdraw', ipa: '/wɪðˈdrɔː/', cue: 'nhấn [draw] → /ˈdrɔː/', table: 2 },
  { word: 'tawdry', ipa: '/ˈtɔː.dri/', cue: 'nhấn [aw] → /ˈtɔː/', table: 2 },
  { word: 'strawberry', ipa: '/ˈstrɔː.bə.ri/', cue: '3 âm đuôi [y] → nhấn [straw]', table: 2 },
];

// =========================================================================
// CHẶNG 4 · TRANG 155 – 158 · PHẦN IV · BÀI 40: elevate – alleviate
// =========================================================================

export const B40_MINDMAP: MindmapBranch147[] = [
  { step: '1. Trọng âm', label: 'Cách [ate] 1 âm', rule: 'Từ có đuôi [ate] ở cuối → trọng âm cách [ate] một âm tiết', tone: 'red' },
  { step: '2. Âm [e]', label: '/iː/ vs /e/', rule: '[e] + 1 phụ âm (trừ R) + [ia] → /iː/ (alleviate); còn lại → /e/ (elevate)', tone: 'amber' },
  { step: '3. Hậu tố [ate]', label: '/eɪt/ · /ət/', rule: 'Động từ đọc /eɪt/; Danh từ & Tính từ đọc giảm nhẹ thành /ət/', tone: 'emerald' },
  { step: '4. Âm [l, v]', label: 'Giữ nguyên', rule: 'Phụ âm [l, v] giữ nguyên → /l/, /v/ (alleviate: /əˈliː.vi.eɪt/)', tone: 'blue' },
];

export const B40_PRACTICE_WORDS: VowelEReflexWord[] = [
  // Bảng 1 (Trang 158) — 9 từ /iː/ & 11 từ /e/
  { word: 'abbreviate', ipa: '/əˈbriː.vɪ.eɪt/', sound: '/iː/', cue: 'e + v + ia → /iː/ (Động từ /eɪt/)', table: 1 },
  { word: 'depreciate', ipa: '/dɪˈpriː.ʃɪ.eɪt/', sound: '/iː/', cue: 'e + c + ia → /iː/, [c]→/ʃ/', table: 1 },
  { word: 'appreciate', ipa: '/əˈpriː.ʃɪ.eɪt/', sound: '/iː/', cue: 'e + c + ia → /iː/, [c]→/ʃ/', table: 1 },
  { word: 'celibate', ipa: '/ˈse.lɪ.bət/', sound: '/e/', cue: 'e + l + ib (ko ia) → /e/ · Danh/Tính /ət/', table: 1 },
  { word: 'collegiate', ipa: '/kəˈliː.dʒɪ.ət/', sound: '/iː/', cue: 'e + g + ia → /iː/ · Tính từ /ət/', table: 1 },
  { word: 'inebriate', ipa: '/ɪˈniː.brɪ.ət/', sound: '/iː/', cue: 'e + br + ia → /iː/ · /ət/', table: 1 },
  { word: 'deviate', ipa: '/ˈdiː.vɪ.eɪt/', sound: '/iː/', cue: 'e + v + ia → /iː/', table: 1 },
  { word: 'immediate', ipa: '/ɪˈmiː.di.ət/', sound: '/iː/', cue: 'e + d + ia → /iː/ · Tính từ /ət/', table: 1 },
  { word: 'immediately', ipa: '/ɪˈmiː.di.ət.li/', sound: '/iː/', cue: 'e + d + ia → /iː/', table: 1 },
  { word: 'accelerate', ipa: '/əkˈse.lə.reɪt/', sound: '/e/', cue: 'e + l + e (ko ia) → /e/', table: 1 },
  { word: 'delicate', ipa: '/ˈde.lɪ.kət/', sound: '/e/', cue: 'e + l + i → /e/ · Tính từ /ət/', table: 1 },
  { word: 'mediate', ipa: '/ˈmiː.dɪ.ət/', sound: '/iː/', cue: 'e + d + ia → /iː/', table: 1 },
  { word: 'elevate', ipa: '/ˈe.lɪ.veɪt/', sound: '/e/', cue: 'e + l + e → /e/', table: 1 },
  { word: 'affectionate', ipa: '/əˈfek.ʃə.nət/', sound: '/e/', cue: 'e + ct → /e/ · Tính từ /ət/', table: 1 },
  { word: 'attenuate', ipa: '/əˈte.njʊ.ət/', sound: '/e/', cue: 'e + n + u → /e/', table: 1 },
  { word: 'decorate', ipa: '/ˈde.kə.reɪt/', sound: '/e/', cue: 'e + c + o → /e/', table: 1 },
  { word: 'dedicate', ipa: '/ˈde.dɪ.keɪt/', sound: '/e/', cue: 'e + d + i → /e/', table: 1 },
  { word: 'defecate', ipa: '/ˈde.fɪ.keɪt/', sound: '/e/', cue: 'e + f + e → /e/', table: 1 },
  { word: 'degenerate', ipa: '/dɪˈdʒe.nə.rət/', sound: '/e/', cue: 'e + n + e → /e/ · /ət/', table: 1 },
  { word: 'celebrate', ipa: '/ˈse.lɪ.breɪt/', sound: '/e/', cue: 'e + l + e → /e/', table: 1 },
  // Bảng 2 (Trang 158) — 20 từ /e/
  { word: 'estimate', ipa: '/ˈes.tɪ.meɪt/', sound: '/e/', cue: 'e + st → /e/', table: 2 },
  { word: 'generate', ipa: '/ˈdʒe.nə.reɪt/', sound: '/e/', cue: '[g]+e=/dʒ/, [e]→/e/', table: 2 },
  { word: 'hesitate', ipa: '/ˈhe.zɪ.teɪt/', sound: '/e/', cue: 'e + s + i → /e/', table: 2 },
  { word: 'decimate', ipa: '/ˈde.sɪ.meɪt/', sound: '/e/', cue: '[c]+i=/s/, [e]→/e/', table: 2 },
  { word: 'deprecate', ipa: '/ˈde.prɪ.keɪt/', sound: '/e/', cue: 'e + pr → /e/', table: 2 },
  { word: 'derogate', ipa: '/ˈde.rə.ɡeɪt/', sound: '/e/', cue: 'e + r + o → /e/', table: 2 },
  { word: 'desecrate', ipa: '/ˈde.sɪ.kreɪt/', sound: '/e/', cue: 'e + s + e → /e/', table: 2 },
  { word: 'delegate', ipa: '/ˈde.lɪ.ɡət/', sound: '/e/', cue: 'Danh từ → /ət/', table: 2 },
  { word: 'desolate', ipa: '/ˈde.sə.lət/', sound: '/e/', cue: 'Tính từ → /ət/', table: 2 },
  { word: 'desperate', ipa: '/ˈdes.pə.rət/', sound: '/e/', cue: 'Tính từ → /ət/', table: 2 },
  { word: 'detonate', ipa: '/ˈde.tə.neɪt/', sound: '/e/', cue: 'e + t + o → /e/', table: 2 },
  { word: 'denigrate', ipa: '/ˈde.nɪ.ɡreɪt/', sound: '/e/', cue: 'e + n + i → /e/', table: 2 },
  { word: 'emigrate', ipa: '/ˈe.mɪ.ɡreɪt/', sound: '/e/', cue: 'e + m + i → /e/', table: 2 },
  { word: 'emulate', ipa: '/ˈe.mjʊ.leɪt/', sound: '/e/', cue: 'e + m + u → /e/', table: 2 },
  { word: 'educate', ipa: '/ˈe.djʊ.keɪt/', sound: '/e/', cue: 'e + d + u → /e/', table: 2 },
  { word: 'designate', ipa: '/ˈde.zɪɡ.nət/', sound: '/e/', cue: 'Tính từ → /ət/', table: 2 },
  { word: 'enervate', ipa: '/ˈe.nə.veɪt/', sound: '/e/', cue: 'e + n + e → /e/', table: 2 },
  { word: 'electorate', ipa: '/ɪˈlek.tə.rət/', sound: '/e/', cue: 'Danh từ → /ət/', table: 2 },
  { word: 'investigate', ipa: '/ɪnˈves.tɪ.ɡeɪt/', sound: '/e/', cue: 'e + st → /e/', table: 2 },
  { word: 'devastate', ipa: '/ˈde.vəs.teɪt/', sound: '/e/', cue: 'e + v + a → /e/', table: 2 },
];

// =========================================================================
// CHẶNG 5 · TRANG 159 – 161 · BÀI 41: accepting – acceding ([cc] → /ks/)
// =========================================================================

export const B41_MINDMAP: MindmapBranch147[] = [
  { step: '1. Trọng âm', label: 'Âm tiết (2)', rule: 'Từ 3 âm tiết có [a] + nguyên âm + [ing] → trọng âm ở âm tiết thứ hai', tone: 'red' },
  { step: '2. Âm [e]', label: '/iː/ vs /e/', rule: '[e] + 1 phụ âm (trừ R) + [ing] → /iː/ (acceding); 2 PA → /e/ (accepting)', tone: 'amber' },
  { step: '3. Cụm [cc]', label: '/ks/', rule: '[c1] ở TH còn lại (/k/) + [c2] đứng trước [e] (/s/) ⇒ [cc] đọc là /ks/!', tone: 'emerald' },
  { step: '4. Âm [ng]', label: '/ŋ/', rule: 'Đuôi [ing] không nhấn đọc nhẹ /ɪŋ/ ([ng] = /ŋ/)', tone: 'blue' },
];

export const B41_TABLE1_ING: VowelEReflexWord[] = [
  { word: 'abetting', ipa: '/əˈbe.tɪŋ/', sound: '/e/', cue: 'e + tt (2 PA) + ing → /e/', table: 1 },
  { word: 'absenting', ipa: '/æbˈsen.tɪŋ/', sound: '/e/', cue: 'e + nt (2 PA) + ing → /e/', table: 1 },
  { word: 'accenting', ipa: '/əkˈsen.tɪŋ/', sound: '/e/', cue: '[cc]=/ks/, e + nt → /e/', table: 1 },
  { word: 'accepting', ipa: '/əkˈsep.tɪŋ/', sound: '/e/', cue: '[cc]=/ks/, e + pt → /e/', table: 1 },
  { word: 'addressing', ipa: '/əˈdre.sɪŋ/', sound: '/e/', cue: 'e + ss (2 PA) + ing → /e/', table: 1 },
  { word: 'affecting', ipa: '/əˈfek.tɪŋ/', sound: '/e/', cue: 'e + ct (2 PA) + ing → /e/', table: 1 },
  { word: 'alleging', ipa: '/əˈle.dʒɪŋ/', sound: '/e/', cue: 'từ gốc allege (nhóm /e/)', table: 1 },
  { word: 'amending', ipa: '/əˈmen.dɪŋ/', sound: '/e/', cue: 'e + nd (2 PA) + ing → /e/', table: 1 },
  { word: 'appending', ipa: '/əˈpen.dɪŋ/', sound: '/e/', cue: 'e + nd (2 PA) + ing → /e/', table: 1 },
  { word: 'arresting', ipa: '/əˈres.tɪŋ/', sound: '/e/', cue: 'e + st (2 PA) + ing → /e/', table: 1 },
  { word: 'ascending', ipa: '/əˈsen.dɪŋ/', sound: '/e/', cue: 'e + nd (2 PA) + ing → /e/', table: 1 },
  { word: 'assembling', ipa: '/əˈsem.blɪŋ/', sound: '/e/', cue: 'e + mbl → /e/', table: 1 },
  { word: 'assenting', ipa: '/əˈsen.tɪŋ/', sound: '/e/', cue: 'e + nt (2 PA) + ing → /e/', table: 1 },
  { word: 'assessing', ipa: '/əˈse.sɪŋ/', sound: '/e/', cue: 'e + ss (2 PA) + ing → /e/', table: 1 },
  { word: 'attempting', ipa: '/əˈtemp.tɪŋ/', sound: '/e/', cue: 'e + mpt → /e/', table: 1 },
  { word: 'attending', ipa: '/əˈten.dɪŋ/', sound: '/e/', cue: 'e + nd (2 PA) + ing → /e/', table: 1 },
  { word: 'attesting', ipa: '/əˈtes.tɪŋ/', sound: '/e/', cue: 'e + st (2 PA) + ing → /e/', table: 1 },
  { word: 'avenging', ipa: '/əˈven.dʒɪŋ/', sound: '/e/', cue: 'e + ng (2 PA) + ing → /e/', table: 1 },
  { word: 'accreting', ipa: '/əˈkriː.tɪŋ/', sound: '/iː/', cue: 'Săn trúng! e + 1 PA [t] + ing → /iː/', table: 1 },
  { word: 'advening', ipa: '/ədˈviː.nɪŋ/', sound: '/iː/', cue: 'Săn trúng! e + 1 PA [n] + ing → /iː/', table: 1 },
];

export const B41_TABLE2_ATE_REVIEW: SimpleWord147[] = [
  { word: 'speculate', ipa: '/ˈspe.kjʊ.leɪt/', cue: 'cách [ate] 1 âm → /e/' },
  { word: 'excavate', ipa: '/ˈeks.kə.veɪt/', cue: 'nhấn [ex] → /e/' },
  { word: 'expiate', ipa: '/ˈek.spɪ.eɪt/', cue: 'e + x → /e/' },
  { word: 'emanate', ipa: '/ˈe.mə.neɪt/', cue: 'nhấn [e] → /e/' },
  { word: 'explicate', ipa: '/ˈeks.plɪ.keɪt/', cue: 'nhấn [ex] → /e/' },
  { word: 'extricate', ipa: '/ˈeks.trɪ.keɪt/', cue: 'nhấn [ex] → /e/' },
  { word: 'extirpate', ipa: '/ˈeks.tə.peɪt/', cue: 'nhấn [ex] → /e/' },
  { word: 'escalate', ipa: '/ˈes.kə.leɪt/', cue: 'nhấn [es] → /e/' },
  { word: 'temperate', ipa: '/ˈtem.pə.rət/', cue: 'Tính từ → /ət/' },
  { word: 'regenerate', ipa: '/rɪˈdʒe.nə.rət/', cue: 'Tính từ → /ət/' },
  { word: 'regulate', ipa: '/ˈre.ɡjʊ.leɪt/', cue: 'nhấn [re] → /e/' },
  { word: 'necessitate', ipa: '/nɪˈse.sɪ.teɪt/', cue: 'cách [ate] 1 âm → nhấn [ce]' },
  { word: 'interrogate', ipa: '/ɪnˈte.rə.ɡeɪt/', cue: 'cách [ate] 1 âm → nhấn [te]' },
  { word: 'separate', ipa: '/ˈse.pə.rət/', cue: 'Tính từ → /ət/' },
  { word: 'legislate', ipa: '/ˈle.dʒɪs.leɪt/', cue: '[g]+i=/dʒ/, nhấn [le]' },
  { word: 'federate', ipa: '/ˈfe.də.rət/', cue: 'Tính/Danh từ → /ət/' },
  { word: 'licentiate', ipa: '/laɪˈsen.ʃɪ.ət/', cue: 'e + nt → /e/, [t]+ia=/ʃ/' },
  { word: 'medicate', ipa: '/ˈme.dɪ.keɪt/', cue: 'nhấn [me] → /e/' },
  { word: 'meditate', ipa: '/ˈme.dɪ.teɪt/', cue: 'nhấn [me] → /e/' },
  { word: 'inspectorate', ipa: '/ɪnˈspek.tə.rət/', cue: 'Danh từ → /ət/' },
];

// =========================================================================
// CHẶNG 6 · TRANG 162 – 164 · BÀI 42: compete – connect ([ete], [ect])
// =========================================================================

export const B42_MINDMAP: MindmapBranch147[] = [
  { step: '1. Trọng âm', label: 'Âm [e] / Âm (2)', rule: 'QL1: [e]+1 PA+[e] nhấn vào [e] · QL2: từ 2 âm đuôi [ect] nhấn âm 2', tone: 'red' },
  { step: '2. Âm [e]', label: '/iː/ vs /e/', rule: '[e] + 1 PA (trừ R) + [e, ing, ia] → /iː/ (compete); còn lại → /e/ (connect)', tone: 'amber' },
  { step: '3. Âm [c]', label: '/k/', rule: '[c] đứng trước [o] thuộc TH còn lại → đọc /k/', tone: 'emerald' },
  { step: '4. Âm [o]', label: '/ə/', rule: '[o] không nhấn đọc /ə/ ⇒ [com] = /kəm/, [con] = /kən/', tone: 'blue' },
];

export const B42_EXCEPTIONS = [
  { word: 'concrete', ipa: '/ˈkɒŋ.kriːt/', note: 'Nhấn âm 1 (/ˈkɒŋ/), KHÔNG nhấn [crete]', meaning: 'bê tông / cụ thể' },
  { word: 'aspect', ipa: '/ˈæs.pekt/', note: 'Danh từ 2 âm đuôi [ect] nhấn âm 1 (/ˈæs/)', meaning: 'khía cạnh' },
  { word: 'insect', ipa: '/ˈɪn.sekt/', note: 'Danh từ 2 âm đuôi [ect] nhấn âm 1 (/ˈɪn/)', meaning: 'côn trùng' },
  { word: 'athlete', ipa: '/ˈæθ.liːt/', note: 'Nhấn âm 1 (/ˈæθ/), [ete] hạ nhẹ /liːt/', meaning: 'vận động viên' },
];

export const B42_PRACTICE_WORDS: VowelEReflexWord[] = [
  // Bảng 1 (Trang 164) — 20 từ đuôi -ect (/e/)
  { word: 'affect', ipa: '/əˈfekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'correct', ipa: '/kəˈrekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'bisect', ipa: '/baɪˈsekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'collect', ipa: '/kəˈlekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'connect', ipa: '/kəˈnekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'detect', ipa: '/dɪˈtekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'defect', ipa: '/dɪˈfekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'deflect', ipa: '/dɪˈflekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'deject', ipa: '/dɪˈdʒekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'eject', ipa: '/iˈdʒekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'direct', ipa: '/dɪˈrekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'dissect', ipa: '/dɪˈsekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'effect', ipa: '/ɪˈfekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'infect', ipa: '/ɪnˈfekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'elect', ipa: '/ɪˈlekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'erect', ipa: '/ɪˈrekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'expect', ipa: '/ɪksˈpekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'protect', ipa: '/prəˈtekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'inflect', ipa: '/ɪnˈflekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  { word: 'inject', ipa: '/ɪnˈdʒekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 1 },
  // Bảng 2 (Trang 164) — 5 từ /e/ + 15 từ /iː/
  { word: 'inspect', ipa: '/ɪnˈspekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 2 },
  { word: 'neglect', ipa: '/nɪˈɡlekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 2 },
  { word: 'obscene', ipa: '/əbˈsiːn/', sound: '/iː/', cue: 'e + n + e → /iː/', table: 2 },
  { word: 'reflect', ipa: '/rɪˈflekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 2 },
  { word: 'respect', ipa: '/rɪˈspekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 2 },
  { word: 'select', ipa: '/sɪˈlekt/', sound: '/e/', cue: 'đuôi [ect] → /e/', table: 2 },
  { word: 'replete', ipa: '/rɪˈpliːt/', sound: '/iː/', cue: 'e + t + e → /iː/', table: 2 },
  { word: 'precede', ipa: '/prɪˈsiːd/', sound: '/iː/', cue: 'e + d + e → /iː/', table: 2 },
  { word: 'accede', ipa: '/ækˈsiːd/', sound: '/iː/', cue: '[cc]=/ks/, e+d+e → /iː/', table: 2 },
  { word: 'accrete', ipa: '/əˈkriːt/', sound: '/iː/', cue: 'e + t + e → /iː/', table: 2 },
  { word: 'advene', ipa: '/ədˈviːn/', sound: '/iː/', cue: 'e + n + e → /iː/', table: 2 },
  { word: 'delete', ipa: '/dɪˈliːt/', sound: '/iː/', cue: 'e + t + e → /iː/', table: 2 },
  { word: 'complete', ipa: '/kəmˈpliːt/', sound: '/iː/', cue: 'e + t + e → /iː/', table: 2 },
  { word: 'concede', ipa: '/kənˈsiːd/', sound: '/iː/', cue: 'e + d + e → /iː/', table: 2 },
  { word: 'convene', ipa: '/kənˈviːn/', sound: '/iː/', cue: 'e + n + e → /iː/', table: 2 },
  { word: 'deplete', ipa: '/dɪˈpliːt/', sound: '/iː/', cue: 'e + t + e → /iː/', table: 2 },
  { word: 'discrete', ipa: '/dɪsˈkriːt/', sound: '/iː/', cue: 'e + t + e → /iː/', table: 2 },
  { word: 'affete', ipa: '/əˈfiːt/', sound: '/iː/', cue: 'e + t + e → /iː/', table: 2 },
  { word: 'extreme', ipa: '/ɪkˈstriːm/', sound: '/iː/', cue: 'e + m + e → /iː/', table: 2 },
  { word: 'recede', ipa: '/rɪˈsiːd/', sound: '/iː/', cue: 'e + d + e → /iː/', table: 2 },
];

// =========================================================================
// CHẶNG 7 · TRANG 165 – 167 · BÀI 43: competing – compelling ([com/con]+ing)
// =========================================================================

export const B43_MINDMAP: MindmapBranch147[] = [
  { step: '1. Trọng âm', label: 'Âm tiết (2)', rule: 'Từ 3 âm tiết có [com, con] + nguyên âm + [ing] → trọng âm ở âm 2', tone: 'red' },
  { step: '2. Âm [e]', label: '/iː/ vs /e/', rule: '[e] + 1 phụ âm (trừ R) + [ing] → /iː/ (competing); 2 PA → /e/ (compelling)', tone: 'amber' },
  { step: '3. Âm [o]', label: '/ə/', rule: '[o] không nhấn đọc /ə/ ([com]=/kəm/, [con]=/kən/)', tone: 'emerald' },
  { step: '4. Âm [c,m,p,l,t]', label: 'Giữ nguyên', rule: '[c]→/k/; [m, p, l] giữ nguyên; [t] trong competing không đứng trước ia/u → /t/', tone: 'blue' },
];

export const B43_TABLE1_E_WORDS: VowelEReflexWord[] = [
  { word: 'competing', ipa: '/kəmˈpiː.tɪŋ/', sound: '/iː/', cue: 'e + 1 PA [t] + ing → /iː/', table: 1 },
  { word: 'completing', ipa: '/kəmˈpliː.tɪŋ/', sound: '/iː/', cue: 'e + 1 PA [t] + ing → /iː/', table: 1 },
  { word: 'condemning', ipa: '/kənˈde.mɪŋ/', sound: '/e/', cue: 'e + mn (2 PA) → /e/', table: 1 },
  { word: 'condensing', ipa: '/kənˈden.sɪŋ/', sound: '/e/', cue: 'e + ns (2 PA) → /e/', table: 1 },
  { word: 'confessing', ipa: '/kənˈfe.sɪŋ/', sound: '/e/', cue: 'e + ss (2 PA) → /e/', table: 1 },
  { word: 'compressing', ipa: '/kəmˈpre.sɪŋ/', sound: '/e/', cue: 'e + ss (2 PA) → /e/', table: 1 },
  { word: 'congesting', ipa: '/kənˈdʒes.tɪŋ/', sound: '/e/', cue: '[g]+e=/dʒ/, e + st → /e/', table: 1 },
  { word: 'connecting', ipa: '/kəˈnek.tɪŋ/', sound: '/e/', cue: 'e + ct (2 PA) → /e/', table: 1 },
  { word: 'consenting', ipa: '/kənˈsen.tɪŋ/', sound: '/e/', cue: 'e + nt (2 PA) → /e/', table: 1 },
  { word: 'contending', ipa: '/kənˈten.dɪŋ/', sound: '/e/', cue: 'e + nd (2 PA) → /e/', table: 1 },
  { word: 'contenting', ipa: '/kənˈten.tɪŋ/', sound: '/e/', cue: 'e + nt (2 PA) → /e/', table: 1 },
  { word: 'contesting', ipa: '/kənˈtes.tɪŋ/', sound: '/e/', cue: 'e + st (2 PA) → /e/', table: 1 },
  { word: 'conceding', ipa: '/kənˈsiː.dɪŋ/', sound: '/iː/', cue: 'e + 1 PA [d] + ing → /iː/', table: 1 },
  { word: 'concentring', ipa: '/kənˈsen.trɪŋ/', sound: '/e/', cue: 'e + ntr → /e/', table: 1 },
  { word: 'contemning', ipa: '/kənˈte.mɪŋ/', sound: '/e/', cue: 'e + mn (2 PA) → /e/', table: 1 },
  { word: 'convening', ipa: '/kənˈviː.nɪŋ/', sound: '/iː/', cue: 'e + 1 PA [n] + ing → /iː/', table: 1 },
  { word: 'commencing', ipa: '/kəˈmen.sɪŋ/', sound: '/e/', cue: 'e + nc (2 PA) → /e/', table: 1 },
  { word: 'commending', ipa: '/kəˈmen.dɪŋ/', sound: '/e/', cue: 'e + nd (2 PA) → /e/', table: 1 },
  { word: 'commenting', ipa: '/kəˈmen.tɪŋ/', sound: '/e/', cue: 'e + nt (2 PA) → /e/', table: 1 },
];

export const B43_TABLE1_A_REVIEW: VowelAReflexWord147[] = [
  { word: 'conflating', ipa: '/kənˈfleɪ.tɪŋ/', sound: '/eɪ/', cue: 'a + 1 PA [t] + ing → /eɪ/' },
  { word: 'commanding', ipa: '/kəˈmæn.dɪŋ/', sound: '/æ/', cue: 'a + nd (2 PA) → /æ/' },
  { word: 'contrasting', ipa: '/kənˈtræs.tɪŋ/', sound: '/æ/', cue: 'a + st (2 PA) → /æ/' },
  { word: 'compacting', ipa: '/kəmˈpæk.tɪŋ/', sound: '/æ/', cue: 'a + ct (2 PA) → /æ/' },
  { word: 'contracting', ipa: '/kənˈtræk.tɪŋ/', sound: '/æ/', cue: 'a + ct (2 PA) → /æ/' },
  { word: 'complaining', ipa: '/kəmˈpleɪ.nɪŋ/', sound: '/eɪ/', cue: '[ai] + n → /eɪ/' },
  { word: 'constraining', ipa: '/kənˈstreɪ.nɪŋ/', sound: '/eɪ/', cue: '[ai] + n → /eɪ/' },
  { word: 'containing', ipa: '/kənˈteɪ.nɪŋ/', sound: '/eɪ/', cue: '[ai] + n → /eɪ/' },
];

export const B43_TABLE2_ATE_REVIEW: SimpleWord147[] = [
  { word: 'collaborate', ipa: '/kəˈlæ.bə.reɪt/', cue: 'cách [ate] 1 âm → /æ/' },
  { word: 'confabulate', ipa: '/kənˈfæ.bjʊ.leɪt/', cue: 'cách [ate] 1 âm → /æ/' },
  { word: 'congratulate', ipa: '/kənˈɡræ.tjʊ.leɪt/', cue: 'cách [ate] 1 âm → /æ/' },
  { word: 'emancipate', ipa: '/ɪˈmæn.sɪ.peɪt/', cue: '[c]+i=/s/, nhấn [man]' },
  { word: 'emasculate', ipa: '/ɪˈmæs.kjʊ.leɪt/', cue: 'nhấn [mas] → /æ/' },
  { word: 'encapsulate', ipa: '/ɪnˈkæp.sjʊ.leɪt/', cue: 'nhấn [cap] → /æ/' },
  { word: 'amalgamate', ipa: '/əˈmæl.ɡə.meɪt/', cue: 'nhấn [mal] → /æ/' },
  { word: 'substantiate', ipa: '/səbˈstæn.ʃɪ.eɪt/', cue: '[t]+ia=/ʃ/, nhấn [stan]' },
  { word: 'expatriate', ipa: '/ekˈspeɪ.trɪ.eɪt/', cue: 'a + tr + ia → /eɪ/' },
];
