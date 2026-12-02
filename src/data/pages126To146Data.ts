export interface MindmapBranch126 {
  step: string;
  label: string;
  rule: string;
  tone: 'red' | 'amber' | 'emerald' | 'blue';
}

export interface PracticeWord126 {
  word: string;
  ipa: string;
  sound: '/eɪ/' | '/æ/';
  cue: string;
  table: 1 | 2 | 3;
}

export interface SimpleWord126 {
  word: string;
  ipa: string;
  cue: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 126 – 128 · BÀI HỌC 30: debate – detach ([de])
// =========================================================================

export const B30_MINDMAP: MindmapBranch126[] = [
  { step: '1. Trọng âm', label: 'Âm tiết (2)', rule: 'Từ 2 âm tiết có [de] ở đầu → trọng âm rơi vào âm tiết thứ 2', tone: 'red' },
  { step: '2. Âm [a]', label: '/eɪ/ vs /æ/', rule: '[a] + 1 phụ âm (trừ R) + [e] → /eɪ/ (debate); còn lại → /æ/ (detach)', tone: 'amber' },
  { step: '3. Âm [de]', label: '/dɪ/', rule: '[de] không nhấn trọng âm → đọc nhẹ /dɪ/ (thêm dấu huyền)', tone: 'emerald' },
  { step: '4. Âm [b, ch]', label: '/b/ · /tʃ/', rule: '[b] giữ nguyên /b/; [ch] đa phần đọc /tʃ/ (ít từ gốc Hy Lạp đọc /k/)', tone: 'blue' },
];

export const B30_TABLE1_DE: PracticeWord126[] = [
  { word: 'debase', ipa: '/dɪˈbeɪs/', sound: '/eɪ/', cue: 'a + s + e → /eɪ/', table: 1 },
  { word: 'decade', ipa: '/dɪˈkeɪd/', sound: '/eɪ/', cue: 'a + d + e → /eɪ/', table: 1 },
  { word: 'detach', ipa: '/dɪˈtætʃ/', sound: '/æ/', cue: 'a + ch (không [e]) → /æ/', table: 1 },
  { word: 'detract', ipa: '/dɪˈtrækt/', sound: '/æ/', cue: 'a + ct → /æ/', table: 1 },
  { word: 'deface', ipa: '/dɪˈfeɪs/', sound: '/eɪ/', cue: 'a + c + e → /eɪ/', table: 1 },
  { word: 'defame', ipa: '/dɪˈfeɪm/', sound: '/eɪ/', cue: 'a + m + e → /eɪ/', table: 1 },
  { word: 'demand', ipa: '/dɪˈmænd/', sound: '/æ/', cue: 'a + nd → /æ/', table: 1 },
  { word: 'derate', ipa: '/dɪˈreɪt/', sound: '/eɪ/', cue: 'a + t + e → /eɪ/', table: 1 },
  { word: 'deflate', ipa: '/dɪˈfleɪt/', sound: '/eɪ/', cue: 'a + t + e → /eɪ/', table: 1 },
  { word: 'degrade', ipa: '/dɪˈɡreɪd/', sound: '/eɪ/', cue: 'a + d + e → /eɪ/', table: 1 },
  { word: 'deplane', ipa: '/dɪˈpleɪn/', sound: '/eɪ/', cue: 'a + n + e → /eɪ/', table: 1 },
  { word: 'deprave', ipa: '/dɪˈpreɪv/', sound: '/eɪ/', cue: 'a + v + e → /eɪ/', table: 1 },
  { word: 'descale', ipa: '/dɪˈskeɪl/', sound: '/eɪ/', cue: 'a + l + e → /eɪ/', table: 1 },
  { word: 'decamp', ipa: '/dɪˈkæmp/', sound: '/æ/', cue: 'a + mp → /æ/', table: 1 },
  { word: 'derange', ipa: '/dɪˈreɪndʒ/', sound: '/eɪ/', cue: 'cụm [ange] → /eɪndʒ/', table: 1 },
  { word: 'decant', ipa: '/dɪˈkænt/', sound: '/æ/', cue: 'a + nt → /æ/', table: 1 },
  { word: 'debag', ipa: '/dɪˈbæɡ/', sound: '/æ/', cue: 'a + g (không [e]) → /æ/', table: 1 },
  { word: 'descant', ipa: '/dɪˈskænt/', sound: '/æ/', cue: 'a + nt → /æ/', table: 1 },
  { word: 'degas', ipa: '/dɪˈɡæs/', sound: '/æ/', cue: 'a + s (không [e]) → /æ/', table: 1 },
  { word: 'despatch', ipa: '/dɪˈspætʃ/', sound: '/æ/', cue: 'a + tch → /æ/', table: 1 },
];

export const B30_TABLE2_AI: SimpleWord126[] = [
  { word: 'aider', ipa: '/ˈeɪ.də/', cue: '[ai] → /eɪ/' },
  { word: 'bailing', ipa: '/ˈbeɪ.lɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'baiting', ipa: '/ˈbeɪ.tɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'ailing', ipa: '/ˈeɪ.lɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'aimless', ipa: '/ˈeɪm.lɪs/', cue: '[ai] → /eɪ/' },
  { word: 'brainless', ipa: '/ˈbreɪn.lɪs/', cue: '[ai] → /eɪ/' },
  { word: 'claiming', ipa: '/ˈkleɪ.mɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'constraint', ipa: '/kənˈstreɪnt/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'painting', ipa: '/ˈpeɪn.tɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'availing', ipa: '/əˈveɪ.lɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'bewailing', ipa: '/bɪˈweɪ.lɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'attaining', ipa: '/əˈteɪ.nɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'appraising', ipa: '/əˈpreɪ.zɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'assailing', ipa: '/əˈseɪ.lɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'awaiting', ipa: '/əˈweɪ.tɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'abstainer', ipa: '/əbˈsteɪ.nə/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'assailable', ipa: '/əˈseɪ.lə.bl/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'complaining', ipa: '/kəmˈpleɪ.nɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'containing', ipa: '/kənˈteɪ.nɪŋ/', cue: 'nhấn [ai] → /eɪ/' },
  { word: 'attainable', ipa: '/əˈteɪ.nə.bl/', cue: 'nhấn [ai] → /eɪ/' },
];

// =========================================================================
// CHẶNG 2 · TRANG 129 – 131 · BÀI HỌC 31: Malaysia – delay ([ay])
// =========================================================================

export const B31_MINDMAP: MindmapBranch126[] = [
  { step: '1. Trọng âm', label: 'Ở chính [ay]', rule: 'Từ có [ay] → trọng âm vào [ay] (trừ hậu tố [day] và từ 3 âm tiết đuôi [ay])', tone: 'red' },
  { step: '2. Âm [ay]', label: '/eɪ/', rule: '[ay] LUÔN đọc /eɪ/ (nhấn → cao & dài; không nhấn → thêm dấu huyền)', tone: 'amber' },
  { step: '3. Âm [ma, de]', label: '/mə/ · /dɪ/', rule: '[a] không nhấn đọc /ə/ ([ma]=/mə/); [e] không nhấn đọc /ɪ/ ([de]=/dɪ/)', tone: 'emerald' },
  { step: '4. Âm [m, l]', label: 'Giữ nguyên', rule: 'Phụ âm [m, l] thuộc 12 phụ âm giữ nguyên → /m/, /l/', tone: 'blue' },
];

export const B31_EXCEPTIONS = [
  { word: 'always', ipa: '/ˈɔːl.weɪz/', note: 'Nhấn âm 1 (/ˈɔːl/), [ay] không nhấn thêm dấu huyền', meaning: 'luôn luôn' },
  { word: 'ashtray', ipa: '/ˈæʃ.treɪ/', note: 'Danh từ ghép: nhấn âm 1 (/ˈæʃ/), [ay] đọc nhẹ', meaning: 'gạt tàn thuốc' },
  { word: 'essay', ipa: '/ˈe.seɪ/', note: 'Nhấn âm 1 (/ˈe/), [ay] đọc nhẹ /seɪ/', meaning: 'bài tiểu luận' },
];

export const B31_STRESS_QUIZ = [
  { word: 'Malaysia', syllables: ['Ma', 'lay', 'sia'], correctIdx: 1, ipa: '/məˈleɪ.ʒə/', explain: 'Trọng âm rơi vào chính [ay] → âm 2.' },
  { word: 'delay', syllables: ['de', 'lay'], correctIdx: 1, ipa: '/dɪˈleɪ/', explain: 'Trọng âm rơi vào chính [ay] → âm 2.' },
  { word: 'always', syllables: ['al', 'ways'], correctIdx: 0, ipa: '/ˈɔːl.weɪz/', explain: 'Từ ngoại lệ Trang 130: nhấn âm 1 (/ˈɔːl/), [ay] hạ dấu huyền!' },
  { word: 'Saturday', syllables: ['Sa', 'tur', 'day'], correctIdx: 0, ipa: '/ˈsæ.tə.deɪ/', explain: 'Loại trừ 1 & 2: hậu tố [day] + từ 3 âm tiết đuôi [ay] → nhấn âm 1!' },
  { word: 'essay', syllables: ['es', 'say'], correctIdx: 0, ipa: '/ˈe.seɪ/', explain: 'Từ ngoại lệ Trang 130: nhấn âm 1 (/ˈe/)!' },
  { word: 'betrayal', syllables: ['be', 'tray', 'al'], correctIdx: 1, ipa: '/bɪˈtreɪ.əl/', explain: 'Trọng âm rơi vào chính [ay] → âm 2.' },
  { word: 'ashtray', syllables: ['ash', 'tray'], correctIdx: 0, ipa: '/ˈæʃ.treɪ/', explain: 'Từ ngoại lệ Trang 130: nhấn âm 1 (/ˈæʃ/)!' },
  { word: 'today', syllables: ['to', 'day'], correctIdx: 1, ipa: '/təˈdeɪ/', explain: 'Today đặc biệt nhấn vào [day] (âm 2) — Trang 131!' },
];

export const B31_TABLE1_AY: SimpleWord126[] = [
  { word: 'affray', ipa: '/əˈfreɪ/', cue: '[ay] → /eɪ/' },
  { word: 'allay', ipa: '/əˈleɪ/', cue: '[ay] → /eɪ/' },
  { word: 'allaying', ipa: '/əˈleɪ.ɪŋ/', cue: '[ay] → /eɪ/' },
  { word: 'away', ipa: '/əˈweɪ/', cue: '[ay] → /eɪ/' },
  { word: 'array', ipa: '/əˈreɪ/', cue: '[ay] → /eɪ/' },
  { word: 'assay', ipa: '/əˈseɪ/', cue: '[ay] → /eɪ/' },
  { word: 'astray', ipa: '/əˈstreɪ/', cue: '[ay] → /eɪ/' },
  { word: 'belay', ipa: '/bɪˈleɪ/', cue: '[ay] → /eɪ/' },
  { word: 'betray', ipa: '/bɪˈtreɪ/', cue: '[ay] → /eɪ/' },
  { word: 'betrayal', ipa: '/bɪˈtreɪ.əl/', cue: '[ay] → /eɪ/' },
  { word: 'bray', ipa: '/breɪ/', cue: '[ay] → /eɪ/' },
  { word: 'crayon', ipa: '/ˈkreɪ.ən/', cue: '[ay] ở âm 1' },
  { word: 'defray', ipa: '/dɪˈfreɪ/', cue: '[ay] → /eɪ/' },
  { word: 'decay', ipa: '/dɪˈkeɪ/', cue: '[ay] → /eɪ/' },
  { word: 'dismay', ipa: '/dɪˈsmeɪ/', cue: '[ay] → /eɪ/' },
  { word: 'display', ipa: '/dɪˈspleɪ/', cue: '[ay] → /eɪ/' },
  { word: 'hurray', ipa: '/hʊˈreɪ/', cue: '[ay] → /eɪ/' },
  { word: 'malay', ipa: '/məˈleɪ/', cue: '[ay] → /eɪ/' },
  { word: 'maybe', ipa: '/ˈmeɪ.biː/', cue: '[ay] ở âm 1' },
  { word: 'mislay', ipa: '/mɪˈsleɪ/', cue: '[ay] → /eɪ/' },
  { word: 'portray', ipa: '/pɔːˈtreɪ/', cue: '[ay] → /eɪ/' },
  { word: 'portrayal', ipa: '/pɔːˈtreɪ.əl/', cue: '[ay] → /eɪ/' },
  { word: 'today', ipa: '/təˈdeɪ/', cue: 'nhấn [day]' },
  { word: 'repay', ipa: '/rɪˈpeɪ/', cue: '[ay] → /eɪ/' },
];

export const B31_TABLE2_AI: SimpleWord126[] = [
  { word: 'ordain', ipa: '/ɔːˈdeɪn/', cue: '[ai] → /eɪ/' },
  { word: 'pail', ipa: '/peɪl/', cue: '[ai] → /eɪ/' },
  { word: 'pain', ipa: '/peɪn/', cue: '[ai] → /eɪ/' },
  { word: 'raise', ipa: '/reɪz/', cue: '[ai] → /eɪ/' },
  { word: 'ordaining', ipa: '/ɔːˈdeɪ.nɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'paint', ipa: '/peɪnt/', cue: '[ai] → /eɪ/' },
  { word: 'painter', ipa: '/ˈpeɪn.tə/', cue: '[ai] → /eɪ/' },
  { word: 'rainy', ipa: '/ˈreɪ.ni/', cue: '[ai] → /eɪ/' },
  { word: 'pertain', ipa: '/pɜːˈteɪn/', cue: '[ai] → /eɪ/' },
  { word: 'prevail', ipa: '/prɪˈveɪl/', cue: '[ai] → /eɪ/' },
  { word: 'plaice', ipa: '/pleɪs/', cue: '[ai] → /eɪ/' },
  { word: 'plain', ipa: '/pleɪn/', cue: '[ai] → /eɪ/' },
  { word: 'plaint', ipa: '/pleɪnt/', cue: '[ai] → /eɪ/' },
  { word: 'plaintive', ipa: '/ˈpleɪn.tɪv/', cue: '[ai] → /eɪ/' },
  { word: 'praise', ipa: '/preɪz/', cue: '[ai] → /eɪ/' },
  { word: 'reclaim', ipa: '/rɪˈkleɪm/', cue: '[ai] → /eɪ/' },
];

// =========================================================================
// CHẶNG 3 · TRANG 132 – 134 · BÀI HỌC 32: engage – enhance ([e]/[en])
// =========================================================================

export const B32_MINDMAP: MindmapBranch126[] = [
  { step: '1. Trọng âm', label: 'Âm tiết (2)', rule: 'Từ 2 âm tiết có [e] ở đầu (hoặc 3 âm tiết [e]+NA+[ing]) → nhấn âm 2', tone: 'red' },
  { step: '2. Âm [a]', label: '/eɪ/ vs /æ/', rule: '[a] + 1 PA (trừ R) + [e/ing] → /eɪ/ (engage); còn lại → /æ/ (enhance)', tone: 'amber' },
  { step: '3. Âm [g, c]', label: '/dʒ/ · /s/', rule: '[g]+[e] → /dʒ/ (engage); [c]+[e] → /s/ (enhance)', tone: 'emerald' },
  { step: '4. Âm [en]', label: '/ɪn/', rule: '[en] không nhấn trọng âm → đọc nhẹ thành /ɪn/', tone: 'blue' },
];

export const B32_TABLE1_EN: PracticeWord126[] = [
  { word: 'enact', ipa: '/ɪˈnækt/', sound: '/æ/', cue: 'a + ct → /æ/', table: 1 },
  { word: 'encage', ipa: '/ɪnˈkeɪdʒ/', sound: '/eɪ/', cue: 'a + g + e → /eɪ/', table: 1 },
  { word: 'encamp', ipa: '/ɪnˈkæmp/', sound: '/æ/', cue: 'a + mp → /æ/', table: 1 },
  { word: 'encase', ipa: '/ɪnˈkeɪs/', sound: '/eɪ/', cue: 'a + s + e → /eɪ/', table: 1 },
  { word: 'enchant', ipa: '/ɪnˈtʃænt/', sound: '/æ/', cue: 'a + nt → /æ/', table: 1 },
  { word: 'enclapse', ipa: '/ɪnˈklæps/', sound: '/æ/', cue: 'a + ps + e (2 PA) → /æ/', table: 1 },
  { word: 'enclave', ipa: '/ɪnˈkleɪv/', sound: '/eɪ/', cue: 'a + v + e → /eɪ/', table: 1 },
  { word: 'engraft', ipa: '/ɪnˈɡræft/', sound: '/æ/', cue: 'a + ft → /æ/', table: 1 },
  { word: 'engrave', ipa: '/ɪnˈɡreɪv/', sound: '/eɪ/', cue: 'a + v + e → /eɪ/', table: 1 },
  { word: 'enhance', ipa: '/ɪnˈhæns/', sound: '/æ/', cue: 'a + nc + e (2 PA) → /æ/', table: 1 },
  { word: 'enlace', ipa: '/ɪnˈleɪs/', sound: '/eɪ/', cue: 'a + c + e → /eɪ/', table: 1 },
  { word: 'enrage', ipa: '/ɪnˈreɪdʒ/', sound: '/eɪ/', cue: 'a + g + e → /eɪ/', table: 1 },
  { word: 'enrapt', ipa: '/ɪnˈræpt/', sound: '/æ/', cue: 'a + pt → /æ/', table: 1 },
  { word: 'enslave', ipa: '/ɪnˈsleɪv/', sound: '/eɪ/', cue: 'a + v + e → /eɪ/', table: 1 },
  { word: 'entrap', ipa: '/ɪnˈtræp/', sound: '/æ/', cue: 'a + p (không [e]) → /æ/', table: 1 },
  { word: 'enwrap', ipa: '/ɪnˈræp/', sound: '/æ/', cue: 'a + p (không [e]) → /æ/', table: 1 },
  { word: 'elate', ipa: '/ɪˈleɪt/', sound: '/eɪ/', cue: 'a + t + e → /eɪ/', table: 1 },
  { word: 'equate', ipa: '/ɪˈkweɪt/', sound: '/eɪ/', cue: 'a + t + e → /eɪ/', table: 1 },
  { word: 'escape', ipa: '/ɪˈskeɪp/', sound: '/eɪ/', cue: 'a + p + e → /eɪ/', table: 1 },
  { word: 'estate', ipa: '/ɪˈsteɪt/', sound: '/eɪ/', cue: 'a + t + e → /eɪ/', table: 1 },
];

export const B32_TABLE2_AI: SimpleWord126[] = [
  { word: 'obtain', ipa: '/əbˈteɪn/', cue: '[ai] → /eɪ/' },
  { word: 'draining', ipa: '/ˈdreɪ.nɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'curtailing', ipa: '/kəˈteɪ.lɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'regain', ipa: '/rɪˈɡeɪn/', cue: '[ai] → /eɪ/' },
  { word: 'raisin', ipa: '/ˈreɪ.zn/', cue: '[ai] → /eɪ/' },
  { word: 'obtaining', ipa: '/əbˈteɪ.nɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'railway', ipa: '/ˈreɪl.weɪ/', cue: '[ai] & [ay] → /eɪ/' },
  { word: 'refrain', ipa: '/rɪˈfreɪn/', cue: '[ai] → /eɪ/' },
  { word: 'liaising', ipa: '/lɪˈeɪ.zɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'liaison', ipa: '/liˈeɪ.zən/', cue: '[ai] → /eɪ/' },
  { word: 'maid', ipa: '/meɪd/', cue: '[ai] → /eɪ/' },
  { word: 'declaiming', ipa: '/dɪˈkleɪ.mɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'pertaining', ipa: '/pəˈteɪ.nɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'detaining', ipa: '/dɪˈteɪ.nɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'raining', ipa: '/ˈreɪ.nɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'proclaiming', ipa: '/prəˈkleɪ.mɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'entailing', ipa: '/ɪnˈteɪ.lɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'disclaiming', ipa: '/dɪsˈkleɪ.mɪŋ/', cue: '[ai] → /eɪ/' },
  { word: 'containable', ipa: '/kənˈteɪ.nə.bl/', cue: '[ai] → /eɪ/' },
  { word: 'containing', ipa: '/kənˈteɪ.nɪŋ/', cue: '[ai] → /eɪ/' },
];

// =========================================================================
// CHẶNG 4 · TRANG 135 – 137 · BÀI HỌC 33: emaciate – eradicate ([ate])
// =========================================================================

export const B33_MINDMAP: MindmapBranch126[] = [
  { step: '1. Trọng âm', label: 'Cách 1 âm', rule: 'Từ có [ate] ở cuối → trọng âm cách [ate] 1 âm tiết', tone: 'red' },
  { step: '2. Âm [a]', label: '/eɪ/ vs /æ/', rule: '[a] + 1 PA (trừ R) + [ia, io] → /eɪ/ (emaciate); còn lại → /æ/ (eradicate)', tone: 'amber' },
  { step: '3. Âm [c]', label: '/ʃ/ vs /k/', rule: '[c]+[ia] → /ʃ/ (emaciate); [c]+[a] → /k/ (eradicate)', tone: 'emerald' },
  { step: '4. Âm [ate]', label: '/eɪt/ · /ət/', rule: 'Động từ [ate] đọc /eɪt/; Tính/Danh từ (accurate, candidate) đọc nhẹ /ət/', tone: 'blue' },
];

export const B33_PRACTICE_WORDS: PracticeWord126[] = [
  // Bảng 1 (Trang 137) — 2 từ /eɪ/ (alienate, aviate) + 18 từ /æ/
  { word: 'alienate', ipa: '/ˈeɪ.li.ə.neɪt/', sound: '/eɪ/', cue: 'a + l + ie → /eɪ/', table: 1 },
  { word: 'aviate', ipa: '/ˈeɪ.vi.eɪt/', sound: '/eɪ/', cue: 'a + v + ia → /eɪ/', table: 1 },
  { word: 'accurate', ipa: '/ˈæ.kjʊ.rət/', sound: '/æ/', cue: 'a + cc → /æ/ · Tính từ /ət/', table: 1 },
  { word: 'evaluate', ipa: '/ɪˈvæ.ljʊ.eɪt/', sound: '/æ/', cue: 'a + l + u → /æ/', table: 1 },
  { word: 'abdicate', ipa: '/ˈæb.dɪ.keɪt/', sound: '/æ/', cue: 'a + bd → /æ/', table: 1 },
  { word: 'acclimate', ipa: '/ˈæ.klɪ.meɪt/', sound: '/æ/', cue: 'a + ccl → /æ/', table: 1 },
  { word: 'abrogate', ipa: '/ˈæ.brə.ɡeɪt/', sound: '/æ/', cue: 'a + br → /æ/', table: 1 },
  { word: 'fascinate', ipa: '/ˈfæ.sɪ.neɪt/', sound: '/æ/', cue: 'a + sc → /æ/', table: 1 },
  { word: 'actuate', ipa: '/ˈæk.tjʊ.eɪt/', sound: '/æ/', cue: 'a + ct → /æ/', table: 1 },
  { word: 'aggravate', ipa: '/ˈæ.ɡrə.veɪt/', sound: '/æ/', cue: 'a + ggr → /æ/', table: 1 },
  { word: 'agitate', ipa: '/ˈæ.dʒɪ.teɪt/', sound: '/æ/', cue: 'a + g + i (ko ia) → /æ/', table: 1 },
  { word: 'laminate', ipa: '/ˈlæ.mɪ.neɪt/', sound: '/æ/', cue: 'a + m + i → /æ/', table: 1 },
  { word: 'gravitate', ipa: '/ˈɡræ.vɪ.teɪt/', sound: '/æ/', cue: 'a + v + i → /æ/', table: 1 },
  { word: 'activate', ipa: '/ˈæk.tɪ.veɪt/', sound: '/æ/', cue: 'a + ct → /æ/', table: 1 },
  { word: 'annotate', ipa: '/ˈæ.nə.teɪt/', sound: '/æ/', cue: 'a + nn → /æ/', table: 1 },
  { word: 'evaporate', ipa: '/ɪˈvæ.pə.reɪt/', sound: '/æ/', cue: 'a + p + o → /æ/', table: 1 },
  { word: 'calculate', ipa: '/ˈkæl.kjʊ.leɪt/', sound: '/æ/', cue: 'a + lc → /æ/', table: 1 },
  { word: 'calibrate', ipa: '/ˈkæ.lɪ.breɪt/', sound: '/æ/', cue: 'a + l + i → /æ/', table: 1 },
  { word: 'captivate', ipa: '/ˈkæp.tɪ.veɪt/', sound: '/æ/', cue: 'a + pt → /æ/', table: 1 },
  { word: 'graduate', ipa: '/ˈɡræ.djʊ.eɪt/', sound: '/æ/', cue: 'a + d + u → /æ/', table: 1 },
  // Bảng 2 (Trang 137) — 20 từ /æ/
  { word: 'magistrate', ipa: '/ˈmæ.dʒɪ.streɪt/', sound: '/æ/', cue: 'a + g + i → /æ/', table: 2 },
  { word: 'navigate', ipa: '/ˈnæ.vɪ.ɡeɪt/', sound: '/æ/', cue: 'a + v + i → /æ/', table: 2 },
  { word: 'vaccinate', ipa: '/ˈvæk.sɪ.neɪt/', sound: '/æ/', cue: 'a + cc → /æ/', table: 2 },
  { word: 'vacillate', ipa: '/ˈvæ.sɪ.leɪt/', sound: '/æ/', cue: 'a + c + i → /æ/', table: 2 },
  { word: 'retaliate', ipa: '/rɪˈtæ.lɪ.eɪt/', sound: '/æ/', cue: 'Ngoại lệ dù a+l+ia → /æ/', table: 2 },
  { word: 'saturate', ipa: '/ˈsæ.tʃə.reɪt/', sound: '/æ/', cue: 'a + t + u → /æ/', table: 2 },
  { word: 'allocate', ipa: '/ˈæ.ləʊ.keɪt/', sound: '/æ/', cue: 'a + ll → /æ/', table: 2 },
  { word: 'validate', ipa: '/ˈvæ.lɪ.deɪt/', sound: '/æ/', cue: 'a + l + i → /æ/', table: 2 },
  { word: 'aspirate', ipa: '/ˈæ.spə.rət/', sound: '/æ/', cue: 'a + sp → /æ/ · /ət/', table: 2 },
  { word: 'candidate', ipa: '/ˈkæn.dɪ.dət/', sound: '/æ/', cue: 'a + nd → /æ/ · Danh từ /ət/', table: 2 },
  { word: 'passionate', ipa: '/ˈpæ.ʃə.nət/', sound: '/æ/', cue: 'a + ss → /æ/ · Tính từ /ət/', table: 2 },
  { word: 'invalidate', ipa: '/ɪnˈvæ.lɪ.deɪt/', sound: '/æ/', cue: 'a + l + i → /æ/', table: 2 },
  { word: 'advocate', ipa: '/ˈæd.və.kət/', sound: '/æ/', cue: 'a + dv → /æ/ · Danh từ /ət/', table: 2 },
  { word: 'assassinate', ipa: '/əˈsæ.sɪ.neɪt/', sound: '/æ/', cue: 'a2 + ss → /æ/', table: 2 },
  { word: 'evacuate', ipa: '/ɪˈvæ.kjʊ.eɪt/', sound: '/æ/', cue: 'a + c + u → /æ/', table: 2 },
  { word: 'inaccurate', ipa: '/ɪnˈæ.kjʊ.rət/', sound: '/æ/', cue: 'a + cc → /æ/ · Tính từ /ət/', table: 2 },
  { word: 'animate', ipa: '/ˈæ.nɪ.meɪt/', sound: '/æ/', cue: 'a + n + i → /æ/', table: 2 },
  { word: 'castigate', ipa: '/ˈkæs.tɪ.ɡeɪt/', sound: '/æ/', cue: 'a + st → /æ/', table: 2 },
  { word: 'fabricate', ipa: '/ˈfæ.brɪ.keɪt/', sound: '/æ/', cue: 'a + br → /æ/', table: 2 },
  { word: 'adequate', ipa: '/ˈæ.dɪ.kwət/', sound: '/æ/', cue: 'a + d + e → /æ/ · Tính từ /ət/', table: 2 },
];

// =========================================================================
// CHẶNG 5 · TRANG 138 – 141 · BÀI HỌC 34: aviation – acclamation (', ,)
// =========================================================================

export const B34_MINDMAP: MindmapBranch126[] = [
  { step: "1. Trọng âm (')", label: 'Trước [io]', rule: "Trọng âm CHÍNH (') ngay trước [io]; Trọng âm PHỤ (,) cách trọng âm chính 1 âm", tone: 'red' },
  { step: '2. Âm [a] chính', label: '/ˈeɪ/', rule: '[a] + 1 phụ âm [t] + [io] → luôn đọc /ˈeɪ/', tone: 'amber' },
  { step: '3. Âm [t]', label: '/ʃ/', rule: '[t] + [io] → đọc /ʃ/ ([tion] = /ʃən/)', tone: 'emerald' },
  { step: '4. Âm [a] phụ', label: '/ˌeɪ/ vs /ˌæ/', rule: '[a] phụ + 1 PA + [ia/ie] → /ˌeɪ/ (aviation, radiation); còn lại → /ˌæ/', tone: 'blue' },
];

export const B34_PRACTICE_WORDS: PracticeWord126[] = [
  // Bảng 1 (Trang 140) — 12 từ (săn alienation /ˌeɪ/!)
  { word: 'abdication', ipa: '/ˌæb.dɪˈkeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + bd → /ˌæ/', table: 1 },
  { word: 'aberration', ipa: '/ˌæ.bəˈreɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + b + e → /ˌæ/', table: 1 },
  { word: 'abnegation', ipa: '/ˌæb.nɪˈɡeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + bn → /ˌæ/', table: 1 },
  { word: 'activation', ipa: '/ˌæk.tɪˈveɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + ct → /ˌæ/', table: 1 },
  { word: 'adaptation', ipa: '/ˌæ.dæpˈteɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + d + a → /ˌæ/', table: 1 },
  { word: 'admiration', ipa: '/ˌæd.məˈreɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + dm → /ˌæ/', table: 1 },
  { word: 'adulation', ipa: '/ˌæ.djʊˈleɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + d + u → /ˌæ/', table: 1 },
  { word: 'affectation', ipa: '/ˌæ.fekˈteɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + ff → /ˌæ/', table: 1 },
  { word: 'aggravation', ipa: '/ˌæ.ɡrəˈveɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + ggr → /ˌæ/', table: 1 },
  { word: 'agitation', ipa: '/ˌæ.dʒɪˈteɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + g + i → /ˌæ/', table: 1 },
  { word: 'alienation', ipa: '/ˌeɪ.liəˈneɪ.ʃən/', sound: '/eɪ/', cue: 'Săn trúng! [a] phụ + l + ie → /ˌeɪ/', table: 1 },
  { word: 'allegation', ipa: '/ˌæ.lɪˈɡeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + ll → /ˌæ/', table: 1 },
  // Bảng 2 (Trang 141) — 15 từ
  { word: 'allocation', ipa: '/ˌæ.ləʊˈkeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + ll → /ˌæ/', table: 2 },
  { word: 'amalgamation', ipa: '/əˌmæl.ɡəˈmeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + lg → /ˌæ/', table: 2 },
  { word: 'animation', ipa: '/ˌæ.nɪˈmeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + n + i → /ˌæ/', table: 2 },
  { word: 'amputation', ipa: '/ˌæm.pjʊˈteɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + mp → /ˌæ/', table: 2 },
  { word: 'annexation', ipa: '/ˌæ.nekˈseɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + nn → /ˌæ/', table: 2 },
  { word: 'appellation', ipa: '/ˌæ.pəˈleɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + pp → /ˌæ/', table: 2 },
  { word: 'application', ipa: '/ˌæ.plɪˈkeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + pl → /ˌæ/', table: 2 },
  { word: 'aspiration', ipa: '/ˌæs.pəˈreɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + sp → /ˌæ/', table: 2 },
  { word: 'aspirational', ipa: '/ˌæs.pəˈreɪ.ʃə.nəl/', sound: '/æ/', cue: '[a] phụ + sp → /ˌæ/', table: 2 },
  { word: 'assignation', ipa: '/ˌæ.sɪɡˈneɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + ss → /ˌæ/', table: 2 },
  { word: 'assassination', ipa: '/əˌsæ.sɪˈneɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + ss → /ˌæ/', table: 2 },
  { word: 'calculation', ipa: '/ˌkæl.kjʊˈleɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + lc → /ˌæ/', table: 2 },
  { word: 'calibration', ipa: '/ˌkæ.lɪˈbreɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + l + i → /ˌæ/', table: 2 },
  { word: 'cancellation', ipa: '/ˌkæn.səˈleɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + nc → /ˌæ/', table: 2 },
  { word: 'capitation', ipa: '/ˌkæ.pɪˈteɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + p + i → /ˌæ/', table: 2 },
  // Bảng 3 (Trang 141) — 18 từ (săn emaciation & radiation /ˌeɪ/!)
  { word: 'congratulation', ipa: '/kənˌɡræ.tjʊˈleɪ.ʃn/', sound: '/æ/', cue: '[a] phụ + t + u → /ˌæ/', table: 3 },
  { word: 'decapitation', ipa: '/dɪˌkæ.pɪˈteɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + p + i → /ˌæ/', table: 3 },
  { word: 'emaciation', ipa: '/ɪˌmeɪ.siˈeɪ.ʃən/', sound: '/eɪ/', cue: 'Săn trúng! [a] phụ + c + ia → /ˌeɪ/', table: 3 },
  { word: 'emasculation', ipa: '/ɪˌmæs.kjʊˈleɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + sc → /ˌæ/', table: 3 },
  { word: 'eradication', ipa: '/ɪˌræ.dɪˈkeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + d + i → /ˌæ/', table: 3 },
  { word: 'exaggeration', ipa: '/ɪɡˌzæ.dʒəˈreɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + gg → /ˌæ/', table: 3 },
  { word: 'examination', ipa: '/ɪɡˌzæ.mɪˈneɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + m + i → /ˌæ/', table: 3 },
  { word: 'fabrication', ipa: '/ˌfæ.brɪˈkeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + br → /ˌæ/', table: 3 },
  { word: 'fascination', ipa: '/ˌfæ.sɪˈneɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + sc → /ˌæ/', table: 3 },
  { word: 'habitation', ipa: '/ˌhæ.bɪˈteɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + b + i → /ˌæ/', table: 3 },
  { word: 'radiation', ipa: '/ˌreɪ.diˈeɪ.ʃən/', sound: '/eɪ/', cue: 'Săn trúng! [a] phụ + d + ia → /ˌeɪ/', table: 3 },
  { word: 'navigation', ipa: '/ˌnæ.vɪˈɡeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + v + i → /ˌæ/', table: 3 },
  { word: 'pagination', ipa: '/ˌpæ.dʒɪˈneɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + g + i → /ˌæ/', table: 3 },
  { word: 'validation', ipa: '/ˌvæ.lɪˈdeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + l + i → /ˌæ/', table: 3 },
  { word: 'salivation', ipa: '/ˌsæ.lɪˈveɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + l + i → /ˌæ/', table: 3 },
  { word: 'tabulation', ipa: '/ˌtæ.bjʊˈleɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + b + u → /ˌæ/', table: 3 },
  { word: 'valuation', ipa: '/ˌvæ.ljʊˈeɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + l + u → /ˌæ/', table: 3 },
  { word: 'vaccination', ipa: '/ˌvæk.sɪˈneɪ.ʃən/', sound: '/æ/', cue: '[a] phụ + cc → /ˌæ/', table: 3 },
];

// =========================================================================
// CHẶNG 6 · TRANG 142 – 144 · BÀI HỌC 35: gymnastic – grammatical ([ic])
// =========================================================================

export const B35_MINDMAP: MindmapBranch126[] = [
  { step: '1. Trọng âm', label: 'Trước [ic]', rule: 'Từ có [ic] → trọng âm rơi vào nguyên âm NGAY TRƯỚC [ic]', tone: 'red' },
  { step: '2. Âm [a]', label: '/æ/', rule: '[a] trước [ic] không thuộc nhóm /eɪ/ → luôn đọc là /æ/', tone: 'amber' },
  { step: '3. Âm [g]', label: '/dʒ/ vs /ɡ/', rule: '[g] + [e, i, y] → /dʒ/ (gymnastic, magic); còn lại → /ɡ/ (grammatical)', tone: 'emerald' },
  { step: '4. Âm [ic]', label: '/ɪk/', rule: '[ic] không nhấn đọc nhẹ /ɪk/ ([ical] = /ɪ.kəl/)', tone: 'blue' },
];

export const B35_G_QUIZ = [
  { word: 'gymnastic', ipa: '/dʒɪmˈnæs.tɪk/', correct: '/dʒ/', explain: '[g] + [y] → đọc là /dʒ/.' },
  { word: 'grammatical', ipa: '/ɡrəˈmæ.tɪ.kəl/', correct: '/ɡ/', explain: '[g] + [r] (không phải e,i,y) → giữ nguyên /ɡ/.' },
  { word: 'magic', ipa: '/ˈmæ.dʒɪk/', correct: '/dʒ/', explain: '[g] + [i] → đọc là /dʒ/.' },
  { word: 'gastric', ipa: '/ˈɡæs.trɪk/', correct: '/ɡ/', explain: '[g] + [a] → giữ nguyên /ɡ/.' },
  { word: 'tragic', ipa: '/ˈtræ.dʒɪk/', correct: '/dʒ/', explain: '[g] + [i] → đọc là /dʒ/.' },
  { word: 'galactic', ipa: '/ɡəˈlæk.tɪk/', correct: '/ɡ/', explain: '[g] + [a] → giữ nguyên /ɡ/.' },
  { word: 'magical', ipa: '/ˈmæ.dʒɪ.kəl/', correct: '/dʒ/', explain: '[g] + [i] → đọc là /dʒ/.' },
  { word: 'graphic', ipa: '/ˈɡræ.fɪk/', correct: '/ɡ/', explain: '[g] + [r] → giữ nguyên /ɡ/.' },
];

export const B35_TABLE1_IC: SimpleWord126[] = [
  { word: 'classic', ipa: '/ˈklæ.sɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'drastic', ipa: '/ˈdræs.tɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'gallic', ipa: '/ˈɡæ.lɪk/', cue: '[g]+a=/ɡ/, [a]→/æ/' },
  { word: 'gastric', ipa: '/ˈɡæs.trɪk/', cue: '[g]+a=/ɡ/, [a]→/æ/' },
  { word: 'frantic', ipa: '/ˈfræn.tɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'panic', ipa: '/ˈpæ.nɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'magic', ipa: '/ˈmæ.dʒɪk/', cue: '[g]+i=/dʒ/, [a]→/æ/' },
  { word: 'lactic', ipa: '/ˈlæk.tɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'traffic', ipa: '/ˈtræ.fɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'tragic', ipa: '/ˈtræ.dʒɪk/', cue: '[g]+i=/dʒ/, [a]→/æ/' },
  { word: 'manic', ipa: '/ˈmæ.nɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'static', ipa: '/ˈstæ.tɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'tactic', ipa: '/ˈtæk.tɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'spastic', ipa: '/ˈspæs.tɪk/', cue: 'nhấn [a] → /æ/' },
  { word: 'graphic', ipa: '/ˈɡræ.fɪk/', cue: '[ph]=/f/, [a]→/æ/' },
  { word: 'erratic', ipa: '/ɪˈræ.tɪk/', cue: 'nhấn [ra] → /æ/' },
  { word: 'fanatic', ipa: '/fəˈnæ.tɪk/', cue: 'nhấn [na] → /æ/' },
  { word: 'fantastic', ipa: '/fænˈtæs.tɪk/', cue: 'nhấn [ta] → /æ/' },
  { word: 'magical', ipa: '/ˈmæ.dʒɪ.kəl/', cue: '[g]+i=/dʒ/, [ical]=/ɪ.kəl/' },
  { word: 'tragical', ipa: '/ˈtræ.dʒɪ.kəl/', cue: '[g]+i=/dʒ/, [ical]=/ɪ.kəl/' },
];

export const B35_TABLE2_IC: SimpleWord126[] = [
  { word: 'hepatic', ipa: '/hɪˈpæ.tɪk/', cue: 'nhấn [pa] → /æ/' },
  { word: 'graphical', ipa: '/ˈɡræ.fɪ.kəl/', cue: '[ph]=/f/, nhấn [gra]' },
  { word: 'italic', ipa: '/ɪˈtæ.lɪk/', cue: 'nhấn [ta] → /æ/' },
  { word: 'tactical', ipa: '/ˈtæk.tɪ.kəl/', cue: 'nhấn [tac] → /æ/' },
  { word: 'metallic', ipa: '/mɪˈtæ.lɪk/', cue: 'nhấn [ta] → /æ/' },
  { word: 'heraldic', ipa: '/həˈræl.dɪk/', cue: 'nhấn [ral] → /æ/' },
  { word: 'hispanic', ipa: '/hɪˈspæ.nɪk/', cue: 'nhấn [spa] → /æ/' },
  { word: 'statical', ipa: '/ˈstæ.tɪ.kəl/', cue: 'nhấn [sta] → /æ/' },
  { word: 'stochastic', ipa: '/stəˈkæs.tɪk/', cue: '[ch] gốc Hy Lạp → /k/' },
  { word: 'syllabic', ipa: '/sɪˈlæ.bɪk/', cue: 'nhấn [la] → /æ/' },
  { word: 'lymphatic', ipa: '/lɪmˈfæ.tɪk/', cue: '[ph]=/f/, nhấn [pha]' },
  { word: 'mechanic', ipa: '/mɪˈkæ.nɪk/', cue: '[ch] gốc Hy Lạp → /k/' },
  { word: 'galactic', ipa: '/ɡəˈlæk.tɪk/', cue: 'nhấn [lac] → /æ/' },
  { word: 'classical', ipa: '/ˈklæ.sɪ.kəl/', cue: 'nhấn [cla] → /æ/' },
  { word: 'climatic', ipa: '/klaɪˈmæ.tɪk/', cue: 'nhấn [ma] → /æ/' },
  { word: 'emphatic', ipa: '/ɪmˈfæ.tɪk/', cue: '[ph]=/f/, nhấn [pha]' },
  { word: 'dramatic', ipa: '/drəˈmæ.tɪk/', cue: 'nhấn [ma] → /æ/' },
  { word: 'dynastic', ipa: '/dɪˈnæs.tɪk/', cue: 'nhấn [na] → /æ/' },
  { word: 'elastic', ipa: '/ɪˈlæs.tɪk/', cue: 'nhấn [la] → /æ/' },
];

// =========================================================================
// CHẶNG 7 · TRANG 145 – 146 · BÀI HỌC 36: QUY LUẬT [al] ĐỌC LÀ /ɔːl/
// =========================================================================

export interface AlPracticeWord {
  word: string;
  ipa: string;
  alTone: 'stressed' | 'unstressed';
  cue: string;
  table: 1 | 2;
}

export const B36_PRACTICE_WORDS: AlPracticeWord[] = [
  // Bảng 1 (Trang 146)
  { word: 'all', ipa: '/ɔːl/', alTone: 'stressed', cue: '[al] cuối từ · 1 âm tiết', table: 1 },
  { word: 'ball', ipa: '/bɔːl/', alTone: 'stressed', cue: '[al] + l → /ɔːl/', table: 1 },
  { word: 'bald', ipa: '/bɔːld/', alTone: 'stressed', cue: '[al] + d → /ɔːl/', table: 1 },
  { word: 'chalk', ipa: '/tʃɔːk/', alTone: 'stressed', cue: '[al]+k ([l] câm) → /ɔː/', table: 1 },
  { word: 'call', ipa: '/kɔːl/', alTone: 'stressed', cue: '[c]+a=/k/, [al]=/ɔːl/', table: 1 },
  { word: 'fall', ipa: '/fɔːl/', alTone: 'stressed', cue: '[al] + l → /ɔːl/', table: 1 },
  { word: 'mall', ipa: '/mɔːl/', alTone: 'stressed', cue: '[al] + l → /ɔːl/', table: 1 },
  { word: 'malt', ipa: '/mɔːlt/', alTone: 'stressed', cue: '[al] + t → /ɔːl/', table: 1 },
  { word: 'alder', ipa: '/ˈɔːl.də/', alTone: 'stressed', cue: 'nhấn [al] → kéo dài /ˈɔːl/', table: 1 },
  { word: 'alter', ipa: '/ˈɔːl.tə/', alTone: 'stressed', cue: 'nhấn [al] → kéo dài /ˈɔːl/', table: 1 },
  { word: 'also', ipa: '/ˈɔːl.səʊ/', alTone: 'stressed', cue: 'nhấn [al] → dấu sắc /ˈɔːl/', table: 1 },
  { word: 'always', ipa: '/ˈɔːl.weɪz/', alTone: 'stressed', cue: 'nhấn [al] → dấu sắc /ˈɔːl/', table: 1 },
  { word: 'almost', ipa: '/ˈɔːl.məʊst/', alTone: 'stressed', cue: 'nhấn [al] → dấu sắc /ˈɔːl/', table: 1 },
  { word: 'alright', ipa: '/ɔːlˈraɪt/', alTone: 'unstressed', cue: '[al] không nhấn → dấu huyền', table: 1 },
  { word: 'although', ipa: '/ɔːlˈðəʊ/', alTone: 'unstressed', cue: '[al] không nhấn → dấu huyền', table: 1 },
  { word: 'appal', ipa: '/əˈpɔːl/', alTone: 'stressed', cue: '[al] cuối từ nhấn → /ˈpɔːl/', table: 1 },
  { word: 'balsa', ipa: '/ˈbɔːl.sə/', alTone: 'stressed', cue: 'nhấn [al] → /ˈbɔːl/', table: 1 },
  { word: 'baltic', ipa: '/ˈbɔːl.tɪk/', alTone: 'stressed', cue: 'trước [ic] nhấn [al]', table: 1 },
  { word: 'befall', ipa: '/bɪˈfɔːl/', alTone: 'stressed', cue: 'nhấn [fall] → /ˈfɔːl/', table: 1 },
  { word: 'desalt', ipa: '/diːˈsɔːlt/', alTone: 'stressed', cue: 'nhấn [salt] → /ˈsɔːlt/', table: 1 },
  // Bảng 2 (Trang 146)
  { word: 'gall', ipa: '/ɡɔːl/', alTone: 'stressed', cue: '[al] + l → /ɔːl/', table: 2 },
  { word: 'halt', ipa: '/hɔːlt/', alTone: 'stressed', cue: '[al] + t → /ɔːl/', table: 2 },
  { word: 'hall', ipa: '/hɔːl/', alTone: 'stressed', cue: '[al] + l → /ɔːl/', table: 2 },
  { word: 'small', ipa: '/smɔːl/', alTone: 'stressed', cue: '[al] + l → /ɔːl/', table: 2 },
  { word: 'bengal', ipa: '/beŋˈɡɔːl/', alTone: 'stressed', cue: '[al] cuối từ nhấn → /ˈɡɔːl/', table: 2 },
  { word: 'caldron', ipa: '/ˈkɔːl.drən/', alTone: 'stressed', cue: '[c]+a=/k/, nhấn [al]', table: 2 },
  { word: 'cobalt', ipa: '/kəʊˈbɔːlt/', alTone: 'stressed', cue: 'nhấn [balt] → /ˈbɔːlt/', table: 2 },
  { word: 'exalt', ipa: '/ɪɡˈzɔːlt/', alTone: 'stressed', cue: 'nhấn [alt] → /ˈzɔːlt/', table: 2 },
  { word: 'enthrall', ipa: '/ɪnˈθrɔːl/', alTone: 'stressed', cue: 'nhấn [thrall] → /ˈθrɔːl/', table: 2 },
  { word: 'falcon', ipa: '/ˈfɔːl.kən/', alTone: 'stressed', cue: '[c]+o=/k/, nhấn [al]', table: 2 },
  { word: 'install', ipa: '/ɪnˈstɔːl/', alTone: 'stressed', cue: 'nhấn [stall] → /ˈstɔːl/', table: 2 },
  { word: 'fallen', ipa: '/ˈfɔː.lən/', alTone: 'stressed', cue: 'nhấn [fall] → /ˈfɔː/', table: 2 },
  { word: 'alteration', ipa: '/ˌɔːl.təˈreɪ.ʃən/', alTone: 'unstressed', cue: 'trọng âm phụ [al] → dấu huyền nhẹ', table: 2 },
  { word: 'altercate', ipa: '/ˈɔːl.tə.keɪt/', alTone: 'stressed', cue: 'cách [ate] 1 âm → nhấn [al]', table: 2 },
  { word: 'alternate', ipa: '/ɔːlˈtɜː.nət/', alTone: 'unstressed', cue: '[al] không nhấn → dấu huyền', table: 2 },
  { word: 'falconry', ipa: '/ˈfɔːl.kən.ri/', alTone: 'stressed', cue: '[c]+o=/k/, nhấn [al]', table: 2 },
  { word: 'albany', ipa: '/ˈɔːl.bə.ni/', alTone: 'stressed', cue: 'nhấn [al] → /ˈɔːl/', table: 2 },
  { word: 'befallen', ipa: '/bɪˈfɔː.lən/', alTone: 'stressed', cue: 'nhấn [fall] → /ˈfɔː/', table: 2 },
  { word: 'already', ipa: '/ɔːlˈre.di/', alTone: 'unstressed', cue: '[al] không nhấn → dấu huyền', table: 2 },
  { word: 'almighty', ipa: '/ɔːlˈmaɪ.ti/', alTone: 'unstressed', cue: '[al] không nhấn → dấu huyền', table: 2 },
];
