export interface MindmapBranch189 {
  step: string;
  label: string;
  rule: string;
  tone: 'red' | 'amber' | 'emerald' | 'blue';
}

export interface SimpleWord189 {
  word: string;
  ipa: string;
  cue: string;
  table?: 1 | 2 | 3;
}

export interface SecondaryStressWord189 {
  word: string;
  ipa: string;
  primary: string;
  secondary: string;
  secondarySound: '/iː/' | '/e/' | '/æ/';
  cue: string;
  table: 1 | 2;
}

export interface StressRuleWord189 {
  word: string;
  ipa: string;
  pattern: '1_pa' | '2_pa';
  stressLabel: string;
  cue: string;
  table: 1 | 2 | 3;
}

// =========================================================================
// CHẶNG 1 · TRANG 189 – 191 · BÀI 51: preparation – acceleration (',' & ')
// =========================================================================

export const B51_MINDMAP: MindmapBranch189[] = [
  { step: '1. Trọng âm chính', label: "Ngay trước [io] (')", rule: 'Từ có [ia, ien, io, iu] → trọng âm chính (\') nằm ngay trước [io] ([ra] → /ˈreɪ/)', tone: 'red' },
  { step: '2. Trọng âm phụ', label: 'Cách (\') 1 âm (,)', rule: 'Trọng âm phụ (,) cách trọng âm chính 1 âm tiết — đọc NGANG (không sắc, không huyền)', tone: 'amber' },
  { step: '3. Âm [ra]', label: '/ˈreɪ/ (Dấu sắc)', rule: '[a] + 1 phụ âm (trừ R) + [io] → /eɪ/, đọc cao, kéo dài, thêm dấu sắc', tone: 'emerald' },
  { step: '4. Âm [pre/ce]', label: '/ˌe/ (Đọc ngang)', rule: '[e] không thuộc quy luật /iː/ → đọc /e/ ở mức giọng ngang (,pre / ,se)', tone: 'blue' },
];

export const B51_PRACTICE_WORDS: SecondaryStressWord189[] = [
  // Bảng 1 (Trang 191) — 15 từ
  { word: 'abbreviation', ipa: '/əˌbriː.viˈeɪ.ʃən/', primary: 'a (/ˈeɪ/)', secondary: 'bre (/ˌiː/)', secondarySound: '/iː/', cue: 'e + v + i → phụ /ˌiː/', table: 1 },
  { word: 'accentuation', ipa: '/əkˌsen.tʃʊˈeɪ.ʃən/', primary: 'a (/ˈeɪ/)', secondary: 'cen (/ˌe/)', secondarySound: '/e/', cue: '[cc]=/ks/, phụ /ˌe/', table: 1 },
  { word: 'acclamation', ipa: '/ˌæk.ləˈmeɪ.ʃən/', primary: 'ma (/ˈmeɪ/)', secondary: 'ac (/ˌæ/)', secondarySound: '/æ/', cue: 'a + ccl → phụ /ˌæ/', table: 1 },
  { word: 'accreditation', ipa: '/əˌkre.dɪˈteɪ.ʃən/', primary: 'ta (/ˈteɪ/)', secondary: 'cre (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 1 },
  { word: 'celebration', ipa: '/ˌse.lɪˈbreɪ.ʃən/', primary: 'bra (/ˈbreɪ/)', secondary: 'ce (/ˌe/)', secondarySound: '/e/', cue: '[c]+e=/s/, phụ /ˌe/', table: 1 },
  { word: 'confederation', ipa: '/kənˌfe.dəˈreɪ.ʃən/', primary: 'ra (/ˈreɪ/)', secondary: 'fe (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 1 },
  { word: 'decimation', ipa: '/ˌde.sɪˈmeɪ.ʃən/', primary: 'ma (/ˈmeɪ/)', secondary: 'de (/ˌe/)', secondarySound: '/e/', cue: '[c]+i=/s/, phụ /ˌe/', table: 1 },
  { word: 'declaration', ipa: '/ˌdek.ləˈreɪ.ʃən/', primary: 'ra (/ˈreɪ/)', secondary: 'dec (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 1 },
  { word: 'decoration', ipa: '/ˌde.kəˈreɪ.ʃən/', primary: 'ra (/ˈreɪ/)', secondary: 'de (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 1 },
  { word: 'dedication', ipa: '/ˌde.dɪˈkeɪ.ʃən/', primary: 'ca (/ˈkeɪ/)', secondary: 'de (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 1 },
  { word: 'delegation', ipa: '/ˌde.lɪˈɡeɪ.ʃən/', primary: 'ga (/ˈɡeɪ/)', secondary: 'de (/ˌe/)', secondarySound: '/e/', cue: '[g]+a=/ɡ/, phụ /ˌe/', table: 1 },
  { word: 'demonstration', ipa: '/ˌde.mənˈstreɪ.ʃən/', primary: 'stra (/ˈstreɪ/)', secondary: 'de (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 1 },
  { word: 'deprecation', ipa: '/ˌde.prɪˈkeɪ.ʃən/', primary: 'ca (/ˈkeɪ/)', secondary: 'de (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 1 },
  { word: 'designation', ipa: '/ˌde.zɪɡˈneɪ.ʃən/', primary: 'na (/ˈneɪ/)', secondary: 'de (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 1 },
  { word: 'destination', ipa: '/ˌdes.tɪˈneɪ.ʃən/', primary: 'na (/ˈneɪ/)', secondary: 'des (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 1 },
  // Bảng 2 (Trang 191) — 14 từ khác biệt (bỏ trùng celebration)
  { word: 'education', ipa: '/ˌe.djʊˈkeɪ.ʃən/', primary: 'ca (/ˈkeɪ/)', secondary: 'e (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 2 },
  { word: 'elevation', ipa: '/ˌe.lɪˈveɪ.ʃən/', primary: 'va (/ˈveɪ/)', secondary: 'e (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 2 },
  { word: 'emigration', ipa: '/ˌe.mɪˈɡreɪ.ʃən/', primary: 'gra (/ˈɡreɪ/)', secondary: 'e (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 2 },
  { word: 'estimation', ipa: '/ˌe.stɪˈmeɪ.ʃən/', primary: 'ma (/ˈmeɪ/)', secondary: 'e (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 2 },
  { word: 'generation', ipa: '/ˌdʒe.nəˈreɪ.ʃən/', primary: 'ra (/ˈreɪ/)', secondary: 'ge (/ˌdʒe/)', secondarySound: '/e/', cue: '[g]+e=/dʒ/, phụ /ˌe/', table: 2 },
  { word: 'hesitation', ipa: '/ˌhe.zɪˈteɪ.ʃən/', primary: 'ta (/ˈteɪ/)', secondary: 'he (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 2 },
  { word: 'investigation', ipa: '/ɪnˌve.stɪˈɡeɪ.ʃən/', primary: 'ga (/ˈɡeɪ/)', secondary: 've (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 2 },
  { word: 'presentation', ipa: '/ˌpre.zənˈteɪ.ʃən/', primary: 'ta (/ˈteɪ/)', secondary: 'pre (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 2 },
  { word: 'registration', ipa: '/ˌre.dʒɪˈstreɪ.ʃən/', primary: 'stra (/ˈstreɪ/)', secondary: 're (/ˌe/)', secondarySound: '/e/', cue: '[g]+i=/dʒ/, phụ /ˌe/', table: 2 },
  { word: 'reservation', ipa: '/ˌre.zəˈveɪ.ʃən/', primary: 'va (/ˈveɪ/)', secondary: 're (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 2 },
  { word: 'speculation', ipa: '/ˌspe.kjʊˈleɪ.ʃən/', primary: 'la (/ˈleɪ/)', secondary: 'spe (/ˌe/)', secondarySound: '/e/', cue: 'cách (\') 1 âm → phụ /ˌe/', table: 2 },
  { word: 'alleviation', ipa: '/əˌliː.vɪˈeɪ.ʃən/', primary: 'a (/ˈeɪ/)', secondary: 'le (/ˌiː/)', secondarySound: '/iː/', cue: 'Săn trúng! e + v + ia → phụ /ˌiː/', table: 2 },
  { word: 'appreciation', ipa: '/əˌpriː.ʃɪˈeɪ.ʃən/', primary: 'a (/ˈeɪ/)', secondary: 'pre (/ˌiː/)', secondarySound: '/iː/', cue: 'Săn trúng! e + c + ia → phụ /ˌiː/', table: 2 },
  { word: 'mediation', ipa: '/ˌmiː.dɪˈeɪ.ʃən/', primary: 'a (/ˈeɪ/)', secondary: 'me (/ˌiː/)', secondarySound: '/iː/', cue: 'Săn trúng! e + d + ia → phụ /ˌiː/', table: 2 },
];

// =========================================================================
// CHẶNG 2 · TRANG 192 – 194 · BÀI 52: credible – assemble (Đuôi [le])
// =========================================================================

export const B52_MINDMAP: MindmapBranch189[] = [
  { step: '1. Trọng âm', label: 'Dấu hiệu [le]', rule: 'Trước [le] có 1 PA → cách [le] 1 âm (credible); có 2 PA → ngay trước [le] (assemble). Trừ hậu tố [able]', tone: 'red' },
  { step: '2. Âm [e]', label: '/e/', rule: '[e] không thuộc quy luật /iː/ → đọc gọn là /e/', tone: 'amber' },
  { step: '3. Đuôi [ble]', label: '/bəl/ · /bl/', rule: '[ble] là âm không nhấn trọng âm → đọc nhẹ /bəl/ hoặc /bl/', tone: 'emerald' },
  { step: '4. Âm [a/di]', label: '/ə/ · /dɪ/', rule: 'Âm không nhấn: [a]→/ə/ (assemble), [di]→/dɪ/ (credible)', tone: 'blue' },
];

export const B52_EXCEPTIONS = [
  { word: 'eligible', ipa: '/ˈe.lɪ.dʒə.bl/', note: '4 âm tiết, nhấn âm 1 (/ˈe/) dù cách [le] 2 âm', meaning: 'đủ điều kiện' },
  { word: 'negligible', ipa: '/ˈneɡ.lɪ.dʒə.bl/', note: '4 âm tiết, nhấn âm 1 (/ˈneɡ/)', meaning: 'không đáng kể' },
  { word: 'vehicle', ipa: '/ˈviː.ɪ.kəl/', note: 'Chữ [h] câm! [e] đọc dài /iː/ và nhấn âm 1', meaning: 'phương tiện giao thông' },
];

export const B52_PRACTICE_WORDS: StressRuleWord189[] = [
  // Bảng 1 (Trang 194)
  { word: 'bendable', ipa: '/ˈben.də.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'gốc bend + [able] → nhấn [ben]', table: 1 },
  { word: 'dissemble', ipa: '/dɪˈsem.bəl/', pattern: '2_pa', stressLabel: 'Ngay trước [le]', cue: 'mb (2 PA) trước [le] → nhấn [sem]', table: 1 },
  { word: 'edible', ipa: '/ˈe.dɪ.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [e]', table: 1 },
  { word: 'flexible', ipa: '/ˈflek.sə.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [flex]', table: 1 },
  { word: 'legible', ipa: '/ˈle.dʒə.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [le]', table: 1 },
  { word: 'resemble', ipa: '/rɪˈzem.bəl/', pattern: '2_pa', stressLabel: 'Ngay trước [le]', cue: 'mb (2 PA) trước [le] → nhấn [zem]', table: 1 },
  { word: 'sellable', ipa: '/ˈse.lə.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'gốc sell + [able] → nhấn [se]', table: 1 },
  { word: 'sensible', ipa: '/ˈsen.sə.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [sen]', table: 1 },
  { word: 'tentacle', ipa: '/ˈten.tə.kəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'c (1 PA) trước [le] → nhấn [ten]', table: 1 },
  { word: 'spectacle', ipa: '/ˈspek.tə.kəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'c (1 PA) trước [le] → nhấn [spec]', table: 1 },
  { word: 'terrible', ipa: '/ˈte.rə.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [te]', table: 1 },
  { word: 'testicle', ipa: '/ˈtes.tɪ.kəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'c (1 PA) trước [le] → nhấn [tes]', table: 1 },
  { word: 'vesicle', ipa: '/ˈve.sɪ.kəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'c (1 PA) trước [le] → nhấn [ve]', table: 1 },
  { word: 'ventricle', ipa: '/ˈven.trɪ.kəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'c (1 PA) trước [le] → nhấn [ven]', table: 1 },
  { word: 'fallible', ipa: '/ˈfæ.lə.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [fa] /æ/', table: 1 },
  { word: 'manciple', ipa: '/ˈmæn.sɪ.pəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'p (1 PA) trước [le] → nhấn [man] /æ/', table: 1 },
  { word: 'mandible', ipa: '/ˈmæn.dɪ.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [man] /æ/', table: 1 },
  { word: 'example', ipa: '/ɪɡˈzæm.pəl/', pattern: '2_pa', stressLabel: 'Ngay trước [le]', cue: 'mp (2 PA) trước [le] → nhấn [zam] /æ/', table: 1 },
  { word: 'illegible', ipa: '/ɪˈle.dʒə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [le]', table: 1 },
  { word: 'incredible', ipa: '/ɪnˈkre.də.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [cre]', table: 1 },
  // Bảng 2 (Trang 194)
  { word: 'perceptible', ipa: '/pəˈsep.tə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [cep]', table: 2 },
  { word: 'inflexible', ipa: '/ɪnˈflek.sə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [flex]', table: 2 },
  { word: 'insensible', ipa: '/ɪnˈsen.sə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [sen]', table: 2 },
  { word: 'ostensible', ipa: '/ɒsˈten.sə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [ten]', table: 2 },
  { word: 'suggestible', ipa: '/səˈdʒes.tə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [ges]', table: 2 },
  { word: 'susceptible', ipa: '/səˈsep.tə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [cep]', table: 2 },
  { word: 'receptacle', ipa: '/rɪˈsep.tə.kl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'c (1 PA) trước [le] → nhấn [cep]', table: 2 },
  { word: 'conventicle', ipa: '/kənˈven.tɪ.kl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'c (1 PA) trước [le] → nhấn [ven]', table: 2 },
  { word: 'compressible', ipa: '/kəmˈpre.sə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [pre]', table: 2 },
  { word: 'infallible', ipa: '/ɪnˈfæ.lə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [fa] /æ/', table: 2 },
  { word: 'intangible', ipa: '/ɪnˈtæn.dʒə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [tan] /æ/', table: 2 },
  { word: 'irascible', ipa: '/ɪˈræ.sɪ.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [ra] /æ/', table: 2 },
  { word: 'accessible', ipa: '/əkˈse.sə.bəl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: '[cc]=/ks/, b (1 PA) → nhấn [ce]', table: 2 },
  { word: 'comestible', ipa: '/kəˈmes.tɪ.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [mes]', table: 2 },
  { word: 'indelible', ipa: '/ɪnˈde.lɪ.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [de]', table: 2 },
  { word: 'inedible', ipa: '/ɪnˈe.dɪ.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [e]', table: 2 },
  { word: 'collapsible', ipa: '/kəˈlæp.sə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [lap] /æ/', table: 2 },
  { word: 'compatible', ipa: '/kəmˈpæ.tə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [pa] /æ/', table: 2 },
  { word: 'expansible', ipa: '/ɪkˈspæn.sə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [pan] /æ/', table: 2 },
  { word: 'extensible', ipa: '/ɪkˈsten.sə.bl/', pattern: '1_pa', stressLabel: 'Cách [le] 1 âm', cue: 'b (1 PA) trước [le] → nhấn [ten]', table: 2 },
];

// =========================================================================
// CHẶNG 3 · TRANG 195 – 197 · BÀI 53: electric – domestic ([ic] & [c])
// =========================================================================

export const B53_CONSONANT_C_BRANCHES = [
  {
    id: 'sh',
    title: '1. Âm /ʃ/',
    condition: '[c] + [ia, ie, io]',
    rule: 'Khi [c] đứng trước [ia, ie, io], [c] biến âm mềm thành /ʃ/.',
    examples: [
      { word: 'appreciable', ipa: '/əˈpriː.ʃə.bl/' },
      { word: 'specious', ipa: '/ˈspiː.ʃəs/' },
    ],
  },
  {
    id: 's',
    title: '2. Âm /s/',
    condition: '[c] + [e, i, y]',
    rule: 'Khi [c] đứng ngay trước [e, i, y], đọc nhẹ là /s/.',
    examples: [
      { word: 'centric', ipa: '/ˈsen.trɪk/' },
      { word: 'decimal', ipa: '/ˈde.sɪ.məl/' },
    ],
  },
  {
    id: 'k',
    title: '3. Âm /k/',
    condition: 'Trường hợp còn lại (bao gồm cuối từ [ic])',
    rule: 'Không thuộc 2 trường hợp trên → đọc bật rõ /k/. Đuôi [ic] đọc /ɪk/ (thêm dấu huyền).',
    examples: [
      { word: 'electric', ipa: '/ɪˈlek.trɪk/' },
      { word: 'domestic', ipa: '/dəˈmes.tɪk/' },
    ],
  },
  {
    id: 'tsh',
    title: '4. Âm /tʃ/',
    condition: 'Một số từ mượn gốc Ý',
    rule: 'Gặp trong thuật ngữ âm nhạc / ẩm thực gốc Ý.',
    examples: [
      { word: 'cello', ipa: '/ˈtʃe.ləʊ/' },
      { word: 'concerto', ipa: '/kənˈtʃɜː.təʊ/' },
    ],
  },
] as const;

export const B53_MINDMAP: MindmapBranch189[] = [
  { step: '1. Trọng âm', label: 'Ngay trước [ic]', rule: 'Từ có [ic] → trọng âm (\') luôn rơi vào nguyên âm ngay trước [ic]', tone: 'red' },
  { step: '2. Âm [le/mes]', label: '/e/', rule: '[e] trước [ic] không thuộc quy luật /iː/ → luôn đọc gọn là /e/', tone: 'amber' },
  { step: '3. Âm [c]', label: '/k/ ([ic]=/ɪk/)', rule: '[c] ở cuối từ thuộc TH còn lại → /k/ ⇒ đuôi [ic] đọc /ɪk/ (thêm dấu huyền)', tone: 'emerald' },
  { step: '4. Âm [l, tr]', label: 'Giữ nguyên', rule: 'Phụ âm [l, tr] giữ nguyên cách đọc (electric: /ɪˈlek.trɪk/)', tone: 'blue' },
];

export const B53_PRACTICE_WORDS: SimpleWord189[] = [
  // Bảng 1 (Trang 197)
  { word: 'centric', ipa: '/ˈsen.trɪk/', cue: '[c]+e=/s/, trước [ic] → /e/', table: 1 },
  { word: 'cleric', ipa: '/ˈkle.rɪk/', cue: 'trước [ic] → nhấn [cle] /e/', table: 1 },
  { word: 'spheric', ipa: '/ˈsfe.rɪk/', cue: '[ph]=/f/, trước [ic] → /e/', table: 1 },
  { word: 'ethic', ipa: '/ˈe.θɪk/', cue: '[th]=/θ/, trước [ic] → /e/', table: 1 },
  { word: 'ethnic', ipa: '/ˈeθ.nɪk/', cue: 'trước [ic] → nhấn [eth] /e/', table: 1 },
  { word: 'metric', ipa: '/ˈme.trɪk/', cue: 'trước [ic] → nhấn [me] /e/', table: 1 },
  { word: 'hectic', ipa: '/ˈhek.tɪk/', cue: 'trước [ic] → nhấn [hec] /e/', table: 1 },
  { word: 'electric', ipa: '/ɪˈlek.trɪk/', cue: 'trước [ic] → nhấn [lec] /e/', table: 1 },
  { word: 'ascetic', ipa: '/əˈse.tɪk/', cue: '[sc]+e=/s/, trước [ic] → /e/', table: 1 },
  { word: 'emetic', ipa: '/ɪˈme.tɪk/', cue: 'trước [ic] → nhấn [me] /e/', table: 1 },
  { word: 'endemic', ipa: '/ɪnˈde.mɪk/', cue: 'trước [ic] → nhấn [de] /e/', table: 1 },
  { word: 'forensic', ipa: '/fəˈren.sɪk/', cue: 'trước [ic] → nhấn [ren] /e/', table: 1 },
  { word: 'aseptic', ipa: '/æˈsep.tɪk/', cue: 'trước [ic] → nhấn [sep] /e/', table: 1 },
  { word: 'numeric', ipa: '/njuˈme.rɪk/', cue: 'trước [ic] → nhấn [me] /e/', table: 1 },
  { word: 'concentric', ipa: '/kənˈsen.trɪk/', cue: '[c]+e=/s/, nhấn [cen]', table: 1 },
  { word: 'medical', ipa: '/ˈme.dɪ.kəl/', cue: 'trước [ical] → nhấn [me] /e/', table: 1 },
  { word: 'athletic', ipa: '/əθˈle.tɪk/', cue: 'khác athlete! có [ic] nhấn [le]', table: 1 },
  { word: 'cosmetic', ipa: '/kɒzˈme.tɪk/', cue: 'trước [ic] → nhấn [me] /e/', table: 1 },
  { word: 'phonetic', ipa: '/fəˈne.tɪk/', cue: '[ph]=/f/, trước [ic] → nhấn [ne]', table: 1 },
  { word: 'frenetic', ipa: '/frəˈne.tɪk/', cue: 'trước [ic] → nhấn [ne] /e/', table: 1 },
  // Bảng 2 (Trang 197)
  { word: 'generic', ipa: '/dʒɪˈne.rɪk/', cue: '[g]+e=/dʒ/, trước [ic] → [ne]', table: 2 },
  { word: 'genetic', ipa: '/dʒɪˈne.tɪk/', cue: '[g]+e=/dʒ/, trước [ic] → [ne]', table: 2 },
  { word: 'electrical', ipa: '/ɪˈlek.trɪ.kəl/', cue: 'trước [ical] → nhấn [lec]', table: 2 },
  { word: 'heretical', ipa: '/hɪˈre.tɪ.kəl/', cue: 'trước [ical] → nhấn [re]', table: 2 },
  { word: 'hysterical', ipa: '/hɪsˈte.rɪ.kəl/', cue: 'trước [ical] → nhấn [te]', table: 2 },
  { word: 'identical', ipa: '/aɪˈden.tɪ.kəl/', cue: 'trước [ical] → nhấn [den]', table: 2 },
  { word: 'majestic', ipa: '/məˈdʒes.tɪk/', cue: '[j]=/dʒ/, trước [ic] → [jes]', table: 2 },
  { word: 'magnetic', ipa: '/mæɡˈne.tɪk/', cue: 'trước [ic] → nhấn [ne]', table: 2 },
  { word: 'academic', ipa: '/ˌæ.kəˈde.mɪk/', cue: 'phụ (,) âm 1, chính (\') [de]', table: 2 },
  { word: 'alphabetic', ipa: '/ˌæl.fəˈbe.tɪk/', cue: 'phụ (,) [al], chính (\') [be]', table: 2 },
  { word: 'metrical', ipa: '/ˈme.trɪ.kəl/', cue: 'trước [ical] → nhấn [me]', table: 2 },
  { word: 'mimetic', ipa: '/mɪˈme.tɪk/', cue: 'trước [ic] → nhấn [me]', table: 2 },
  { word: 'epileptic', ipa: '/ˌe.pɪˈlep.tɪk/', cue: 'phụ (,) [e], chính (\') [lep]', table: 2 },
  { word: 'obstetric', ipa: '/əbˈste.trɪk/', cue: 'trước [ic] → nhấn [ste]', table: 2 },
  { word: 'pandemic', ipa: '/pænˈde.mɪk/', cue: 'trước [ic] → nhấn [de]', table: 2 },
  { word: 'energetic', ipa: '/ˌe.nəˈdʒe.tɪk/', cue: '[g]+e=/dʒ/, phụ [e], chính [ge]', table: 2 },
  { word: 'epidemic', ipa: '/ˌe.pɪˈde.mɪk/', cue: 'phụ (,) [e], chính (\') [de]', table: 2 },
  { word: 'systemic', ipa: '/sɪˈste.mɪk/', cue: 'trước [ic] → nhấn [ste]', table: 2 },
  { word: 'technical', ipa: '/ˈtek.nɪ.kəl/', cue: '[ch] Hy Lạp=/k/, nhấn [tech]', table: 2 },
  { word: 'symmetric', ipa: '/sɪˈme.trɪk/', cue: 'trước [ic] → nhấn [me]', table: 2 },
];

// =========================================================================
// CHẶNG 4 · TRANG 198 – 200 · BÀI 54: editor – director (Đuôi [or])
// =========================================================================

export const B54_MINDMAP: MindmapBranch189[] = [
  { step: '1. Trọng âm', label: 'Dấu hiệu [or]', rule: 'Trước [or] có 1 PA → cách [or] 1 âm (editor); có 2 PA → ngay trước [or] (director). Trừ [ator]', tone: 'red' },
  { step: '2. Âm [e]', label: '/e/', rule: '[e] không thuộc quy luật /iː/ → đọc gọn là /e/', tone: 'amber' },
  { step: '3. Đuôi [or]', label: '/ə/ (Huyền)', rule: '[or] không nhấn trọng âm luôn đọc nhẹ là /ə/', tone: 'emerald' },
  { step: '4. Âm [di]', label: '/dɪ/ (Huyền)', rule: '[i] không nhấn trọng âm đọc /ɪ/ (thêm dấu huyền vào /ɪ/)', tone: 'blue' },
];

export const B54_PRACTICE_WORDS: StressRuleWord189[] = [
  // Bảng 1 (Trang 200)
  { word: 'acceptor', ipa: '/əkˈsep.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: '[cc]=/ks/, pt (2 PA) → nhấn [cep]', table: 1 },
  { word: 'aggressor', ipa: '/əˈɡre.sə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ss (2 PA) trước [or] → nhấn [gre]', table: 1 },
  { word: 'assessor', ipa: '/əˈse.sə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ss (2 PA) trước [or] → nhấn [se]', table: 1 },
  { word: 'collector', ipa: '/kəˈlek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [lec]', table: 1 },
  { word: 'confessor', ipa: '/kənˈfe.sə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ss (2 PA) trước [or] → nhấn [fe]', table: 1 },
  { word: 'connector', ipa: '/kəˈnek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [nec]', table: 1 },
  { word: 'corrector', ipa: '/kəˈrek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [rec]', table: 1 },
  { word: 'creditor', ipa: '/ˈkre.dɪ.tə/', pattern: '1_pa', stressLabel: 'Cách [or] 1 âm', cue: 't (1 PA) trước [or] → nhấn [cre]', table: 1 },
  { word: 'defector', ipa: '/dɪˈfek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [fec]', table: 1 },
  { word: 'deflector', ipa: '/dɪˈflek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [flec]', table: 1 },
  { word: 'detector', ipa: '/dɪˈtek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [tec]', table: 1 },
  { word: 'director', ipa: '/dɪˈrek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [rec]', table: 1 },
  { word: 'dissector', ipa: '/dɪˈsek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [sec]', table: 1 },
  { word: 'editor', ipa: '/ˈe.dɪ.tə/', pattern: '1_pa', stressLabel: 'Cách [or] 1 âm', cue: 't (1 PA) trước [or] → nhấn [e]', table: 1 },
  { word: 'effector', ipa: '/ɪˈfek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [fec]', table: 1 },
  { word: 'ejector', ipa: '/iˈdʒek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [jec]', table: 1 },
  { word: 'elector', ipa: '/ɪˈlek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [lec]', table: 1 },
  { word: 'emperor', ipa: '/ˈem.pə.rə/', pattern: '1_pa', stressLabel: 'Cách [or] 1 âm', cue: 'r (1 PA) trước [or] → nhấn [em]', table: 1 },
  { word: 'inheritor', ipa: '/ɪnˈhe.rɪ.tə/', pattern: '1_pa', stressLabel: 'Cách [or] 1 âm', cue: 't (1 PA) trước [or] → nhấn [he]', table: 1 },
  { word: 'injector', ipa: '/ɪnˈdʒek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [jec]', table: 1 },
  // Bảng 2 (Trang 200)
  { word: 'inspector', ipa: '/ɪnˈspek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [spec]', table: 2 },
  { word: 'inventor', ipa: '/ɪnˈven.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'nt (2 PA) trước [or] → nhấn [ven]', table: 2 },
  { word: 'investor', ipa: '/ɪnˈves.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'st (2 PA) trước [or] → nhấn [ves]', table: 2 },
  { word: 'metaphor', ipa: '/ˈme.tə.fə/', pattern: '1_pa', stressLabel: 'Cách [or] 1 âm', cue: '[ph] coi là 1 PA → cách [or] 1 âm!', table: 2 },
  { word: 'objector', ipa: '/əbˈdʒek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [jec]', table: 2 },
  { word: 'oppressor', ipa: '/əˈpre.sə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ss (2 PA) trước [or] → nhấn [pre]', table: 2 },
  { word: 'possessor', ipa: '/pəˈze.sə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ss (2 PA) trước [or] → nhấn [ze]', table: 2 },
  { word: 'predator', ipa: '/ˈpre.də.tə/', pattern: '1_pa', stressLabel: 'Cách [or] 1 âm', cue: 't (1 PA) trước [or] → nhấn [pre]', table: 2 },
  { word: 'professor', ipa: '/prəˈfe.sə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ss (2 PA) trước [or] → nhấn [fe]', table: 2 },
  { word: 'progenitor', ipa: '/prəʊˈdʒe.nɪ.tə/', pattern: '1_pa', stressLabel: 'Cách [or] 1 âm', cue: 't (1 PA) trước [or] → nhấn [ge]', table: 2 },
  { word: 'projector', ipa: '/prəˈdʒek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [jec]', table: 2 },
  { word: 'prospector', ipa: '/prəsˈpek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [pec]', table: 2 },
  { word: 'protector', ipa: '/prəˈtek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [tec]', table: 2 },
  { word: 'protestor', ipa: '/prəˈtes.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'st (2 PA) trước [or] → nhấn [tes]', table: 2 },
  { word: 'receptor', ipa: '/rɪˈsep.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'pt (2 PA) trước [or] → nhấn [cep]', table: 2 },
  { word: 'reflector', ipa: '/rɪˈflek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [flec]', table: 2 },
  { word: 'selector', ipa: '/sɪˈlek.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ct (2 PA) trước [or] → nhấn [lec]', table: 2 },
  { word: 'senator', ipa: '/ˈse.nə.tə/', pattern: '1_pa', stressLabel: 'Cách [or] 1 âm', cue: 't (1 PA) trước [or] → nhấn [se]', table: 2 },
  { word: 'successor', ipa: '/səkˈse.sə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: '[cc]=/ks/, ss (2 PA) → nhấn [ce]', table: 2 },
  { word: 'suppressor', ipa: '/səˈpre.sə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ss (2 PA) trước [or] → nhấn [pre]', table: 2 },
];

// =========================================================================
// CHẶNG 5 · TRANG 201 – 203 · BÀI 55: parental – decimal (Đuôi [al])
// =========================================================================

export const B55_MINDMAP: MindmapBranch189[] = [
  { step: '1. Trọng âm', label: 'Dấu hiệu [al]', rule: 'Trước [al] có 1 PA hoặc NA → cách [al] 1 âm (decimal, manual); có 2 PA → ngay trước [al] (parental)', tone: 'red' },
  { step: '2. Âm [e]', label: '/e/', rule: '[e] không thuộc quy luật /iː/ → đọc gọn là /e/', tone: 'amber' },
  { step: '3. Âm [a] nhẹ', label: '/ə/ ([al]=/əl/)', rule: '[a] không nhấn trong [pa] và [al] đọc nhẹ /ə/ (parental: /pəˈren.təl/)', tone: 'emerald' },
  { step: '4. Âm [c, p, r, l]', label: '[c]+i=/s/', rule: 'Trong decimal: [c]+i=/s/ → [ci]=/sɪ/ (dấu huyền); [p, r, l] giữ nguyên', tone: 'blue' },
];

export const B55_PRACTICE_WORDS: StressRuleWord189[] = [
  // Bảng Trang 202 (16 từ mẫu) — table: 3
  { word: 'decimal', ipa: '/ˈde.sɪ.məl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'm (1 PA) trước [al] → nhấn [de]', table: 3 },
  { word: 'several', ipa: '/ˈse.və.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [se]', table: 3 },
  { word: 'ancestral', ipa: '/ænˈses.trəl/', pattern: '2_pa', stressLabel: 'Ngay trước [al]', cue: 'str (nhiều PA) trước [al] → nhấn [ces]', table: 3 },
  { word: 'manual', ipa: '/ˈmæ.njʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [ma] /æ/', table: 3 },
  { word: 'parental', ipa: '/pəˈren.tl/', pattern: '2_pa', stressLabel: 'Ngay trước [al]', cue: 'nt (2 PA) trước [al] → nhấn [ren]', table: 3 },
  { word: 'actual', ipa: '/ˈæk.tʃʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [ac] /æ/', table: 3 },
  { word: 'admiral', ipa: '/ˈæd.mə.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [ad] /æ/', table: 3 },
  { word: 'natural', ipa: '/ˈnæ.tʃə.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [na] /æ/', table: 3 },
  { word: 'capital', ipa: '/ˈkæ.pɪ.tl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 't (1 PA) trước [al] → nhấn [ca] /æ/', table: 3 },
  { word: 'casual', ipa: '/ˈkæ.ʒjʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [ca] /æ/', table: 3 },
  { word: 'gradual', ipa: '/ˈɡræ.djʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [gra] /æ/', table: 3 },
  { word: 'animal', ipa: '/ˈæ.nɪ.məl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'm (1 PA) trước [al] → nhấn [a] /æ/', table: 3 },
  { word: 'general', ipa: '/ˈdʒe.nə.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [ge]', table: 3 },
  { word: 'maximal', ipa: '/ˈmæk.sɪ.məl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'm (1 PA) trước [al] → nhấn [max] /æ/', table: 3 },
  { word: 'epochal', ipa: '/ˈe.pə.kəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: '[ch]=/k/ (1 PA) → nhấn [e]', table: 3 },
  { word: 'menstrual', ipa: '/ˈmen.strʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [men]', table: 3 },
  // Bảng 1 (Trang 203) — 20 từ
  { word: 'segmental', ipa: '/seɡˈmen.təl/', pattern: '2_pa', stressLabel: 'Ngay trước [al]', cue: 'nt (2 PA) trước [al] → nhấn [men]', table: 1 },
  { word: 'sensual', ipa: '/ˈsen.sjʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [sen]', table: 1 },
  { word: 'temporal', ipa: '/ˈtem.pə.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [tem]', table: 1 },
  { word: 'textual', ipa: '/ˈteks.tjʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [tex]', table: 1 },
  { word: 'cerebral', ipa: '/ˈse.rɪ.brəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: '[br] coi là 1 PA → nhấn [ce]!', table: 1 },
  { word: 'federal', ipa: '/ˈfe.də.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [fe]', table: 1 },
  { word: 'effectual', ipa: '/ɪˈfek.tjʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [fec]', table: 1 },
  { word: 'helical', ipa: '/ˈhe.lɪ.kəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'c (1 PA) trước [al] → nhấn [he]', table: 1 },
  { word: 'orchestral', ipa: '/ɔːˈkes.trəl/', pattern: '2_pa', stressLabel: 'Ngay trước [al]', cue: 'str (nhiều PA) trước [al] → nhấn [ches]', table: 1 },
  { word: 'genital', ipa: '/ˈdʒe.nɪ.təl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 't (1 PA) trước [al] → nhấn [ge]', table: 1 },
  { word: 'sectoral', ipa: '/ˈsek.tə.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [sec]', table: 1 },
  { word: 'perpetual', ipa: '/pəˈpe.tʃʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [pe]', table: 1 },
  { word: 'sexual', ipa: '/ˈsek.sjʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [sex]', table: 1 },
  { word: 'skeletal', ipa: '/ˈske.lɪ.təl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 't (1 PA) trước [al] → nhấn [ske]', table: 1 },
  { word: 'annual', ipa: '/ˈæ.njʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [a] /æ/', table: 1 },
  { word: 'cannibal', ipa: '/ˈkæ.nɪ.bəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'b (1 PA) trước [al] → nhấn [ca] /æ/', table: 1 },
  { word: 'factual', ipa: '/ˈfæk.tʃʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [fac] /æ/', table: 1 },
  { word: 'tactual', ipa: '/ˈtæk.tjʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [tac] /æ/', table: 1 },
  { word: 'marital', ipa: '/ˈmæ.rɪ.tl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 't (1 PA) trước [al] → nhấn [ma] /æ/', table: 1 },
  { word: 'paginal', ipa: '/ˈpæ.dʒɪ.nl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'n (1 PA) trước [al] → nhấn [pa] /æ/', table: 1 },
  // Bảng 2 (Trang 203) — 20 từ (16 từ [al] + 4 từ [or] ôn tập)
  { word: 'accidental', ipa: '/ˌæk.sɪˈden.tl/', pattern: '2_pa', stressLabel: 'Ngay trước [al]', cue: 'nt (2 PA) trước [al] → nhấn [den]', table: 2 },
  { word: 'ephemeral', ipa: '/ɪˈfe.mə.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [phe]', table: 2 },
  { word: 'congenital', ipa: '/kənˈdʒe.nɪ.tl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 't (1 PA) trước [al] → nhấn [ge]', table: 2 },
  { word: 'elemental', ipa: '/ˌe.lɪˈmen.tl/', pattern: '2_pa', stressLabel: 'Ngay trước [al]', cue: 'nt (2 PA) trước [al] → nhấn [men]', table: 2 },
  { word: 'eventual', ipa: '/ɪˈven.tʃʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [ven]', table: 2 },
  { word: 'pectoral', ipa: '/ˈpek.tə.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [pec]', table: 2 },
  { word: 'biannual', ipa: '/baɪˈæ.njʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [a] /æ/', table: 2 },
  { word: 'bilateral', ipa: '/baɪˈlæ.tə.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [la] /æ/', table: 2 },
  { word: 'pentagonal', ipa: '/penˈtæ.ɡə.nl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'n (1 PA) trước [al] → nhấn [ta] /æ/', table: 2 },
  { word: 'collateral', ipa: '/kəˈlæ.tə.rəl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'r (1 PA) trước [al] → nhấn [la] /æ/', table: 2 },
  { word: 'diagonal', ipa: '/daɪˈæ.ɡə.nl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'n (1 PA) trước [al] → nhấn [a] /æ/', table: 2 },
  { word: 'octagonal', ipa: '/ɒkˈtæ.ɡə.nl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'n (1 PA) trước [al] → nhấn [ta] /æ/', table: 2 },
  { word: 'palatal', ipa: '/ˈpæ.lə.tl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 't (1 PA) trước [al] → nhấn [pa] /æ/', table: 2 },
  { word: 'pyramidal', ipa: '/pɪˈræ.mɪ.dl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'd (1 PA) trước [al] → nhấn [ra] /æ/', table: 2 },
  { word: 'contractual', ipa: '/kənˈtræk.tjʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [trac] /æ/', table: 2 },
  { word: 'conceptual', ipa: '/kənˈsep.tjʊ.əl/', pattern: '1_pa', stressLabel: 'Cách [al] 1 âm', cue: 'u (NA) trước [al] → nhấn [cep]', table: 2 },
  { word: 'bachelor', ipa: '/ˈbæ.tʃə.lə/', pattern: '1_pa', stressLabel: 'Cách [or] 1 âm', cue: 'ôn [or]: l (1 PA) → nhấn [ba] /æ/', table: 2 },
  { word: 'contractor', ipa: '/kənˈtræk.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ôn [or]: ct (2 PA) → nhấn [trac] /æ/', table: 2 },
  { word: 'extractor', ipa: '/ɪkˈstræk.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ôn [or]: ct (2 PA) → nhấn [strac] /æ/', table: 2 },
  { word: 'adaptor', ipa: '/əˈdæp.tə/', pattern: '2_pa', stressLabel: 'Ngay trước [or]', cue: 'ôn [or]: pt (2 PA) → nhấn [dap] /æ/', table: 2 },
];

// =========================================================================
// CHẶNG 6 · TRANG 204 – 206 · BÀI 56: pleasant – measurable ([ea]→/e/ & [s])
// =========================================================================

export const B56_CONSONANT_S_BRANCHES = [
  {
    id: 'sh',
    title: '1. Âm /ʃ/',
    condition: 'Phụ âm + [s] + [u, ia, io]',
    rule: 'Trước [s] là PHỤ ÂM, sau [s] là [u, ia, io] → đọc /ʃ/.',
    examples: [
      { word: 'tension', ipa: '/ˈten.ʃən/' },
      { word: 'pressure', ipa: '/ˈpre.ʃə/' },
    ],
  },
  {
    id: 'zh',
    title: '2. Âm /ʒ/',
    condition: 'Nguyên âm + [s] + [u, ia, io]',
    rule: 'Trước [s] là NGUYÊN ÂM, sau [s] là [u, ia, io] → đọc rung êm /ʒ/!',
    examples: [
      { word: 'measurable', ipa: '/ˈme.ʒə.rə.bəl/' },
      { word: 'pleasure', ipa: '/ˈple.ʒə/' },
      { word: 'treasure', ipa: '/ˈtre.ʒə/' },
      { word: 'measure', ipa: '/ˈme.ʒə/' },
    ],
  },
  {
    id: 'z',
    title: '3. Âm /z/',
    condition: '[s] kẹp giữa 2 nguyên âm (không có u, ia, io)',
    rule: '[s] ở giữa 2 nguyên âm thường đọc rung /z/.',
    examples: [
      { word: 'pleasant', ipa: '/ˈple.zənt/' },
      { word: 'peasant', ipa: '/ˈpe.zənt/' },
      { word: 'season', ipa: '/ˈsiː.zn/' },
      { word: 'easy', ipa: '/ˈiː.zi/' },
    ],
  },
  {
    id: 's',
    title: '4. Âm /s/',
    condition: 'Trường hợp còn lại',
    rule: '[s] đầu từ hoặc đi cạnh phụ âm → đọc gió nhẹ /s/.',
    examples: [
      { word: 'stealth', ipa: '/stelθ/' },
      { word: 'breakfast', ipa: '/ˈbrek.fəst/' },
    ],
  },
] as const;

export const B56_MINDMAP: MindmapBranch189[] = [
  { step: '1. Trọng âm', label: 'Ngay tại [ea]', rule: 'Từ có [ea] → trọng âm (\') rơi thẳng vào âm [ea]', tone: 'red' },
  { step: '2. Âm [ea]', label: '/e/ (Nhóm Bài 56)', rule: '[ea] có 2 âm /iː/ và /e/. 40 từ quen thuộc ở Bài 56 đều đọc ngắn /e/!', tone: 'amber' },
  { step: '3. Âm [s]', label: '/z/ vs /ʒ/', rule: 'pleasant: [s] giữa 2 NA → /z/; measurable: NA+[s]+u → /ʒ/', tone: 'emerald' },
  { step: '4. Âm [a]', label: '/ə/', rule: '[a] không nhấn ở đuôi [ant] đọc nhẹ /ə/ (/ˈple.zənt/)', tone: 'blue' },
];

export const B56_PRACTICE_WORDS: SimpleWord189[] = [
  // Bảng 1 (Trang 206) — 20 từ ngắn
  { word: 'deaf', ipa: '/def/', cue: '[ea] → /e/ (đừng đọc /diːf/!)', table: 1 },
  { word: 'breath', ipa: '/breθ/', cue: 'Danh từ: [ea]→/e/, [th]→/θ/', table: 1 },
  { word: 'dealt', ipa: '/delt/', cue: 'Quá khứ deal → [ea] thành /e/', table: 1 },
  { word: 'bread', ipa: '/bred/', cue: '[ea] → /e/', table: 1 },
  { word: 'dead', ipa: '/ded/', cue: '[ea] → /e/', table: 1 },
  { word: 'cleanse', ipa: '/klenz/', cue: '[ea] → /e/ (khác clean /iː/)', table: 1 },
  { word: 'death', ipa: '/deθ/', cue: '[ea] → /e/, [th] → /θ/', table: 1 },
  { word: 'leant', ipa: '/lent/', cue: 'Quá khứ lean → [ea] thành /e/', table: 1 },
  { word: 'dread', ipa: '/dred/', cue: '[ea] → /e/', table: 1 },
  { word: 'dreamt', ipa: '/dremt/', cue: 'Quá khứ dream → [ea] thành /e/', table: 1 },
  { word: 'leapt', ipa: '/lept/', cue: 'Quá khứ leap → [ea] thành /e/', table: 1 },
  { word: 'meant', ipa: '/ment/', cue: 'Quá khứ mean → [ea] thành /e/', table: 1 },
  { word: 'head', ipa: '/hed/', cue: '[ea] → /e/', table: 1 },
  { word: 'health', ipa: '/helθ/', cue: '[ea] → /e/, [th] → /θ/', table: 1 },
  { word: 'threat', ipa: '/θret/', cue: '[ea] → /e/, [th] → /θ/', table: 1 },
  { word: 'sweat', ipa: '/swet/', cue: '[ea] → /e/ (khác sweet /iː/)', table: 1 },
  { word: 'spread', ipa: '/spred/', cue: '[ea] → /e/', table: 1 },
  { word: 'stead', ipa: '/sted/', cue: '[ea] → /e/', table: 1 },
  { word: 'steady', ipa: '/ˈste.di/', cue: 'nhấn [ea] → /ˈste/', table: 1 },
  { word: 'stealth', ipa: '/stelθ/', cue: '[ea] → /e/, [th] → /θ/', table: 1 },
  // Bảng 2 (Trang 206) — 20 từ 2 âm tiết
  { word: 'feather', ipa: '/ˈfe.ðə/', cue: 'nhấn [ea]→/e/, [th]→/ð/', table: 2 },
  { word: 'instead', ipa: '/ɪnˈsted/', cue: 'nhấn [ea] ở âm 2 → /e/', table: 2 },
  { word: 'ready', ipa: '/ˈre.di/', cue: 'nhấn [ea] → /ˈre/', table: 2 },
  { word: 'pleasure', ipa: '/ˈple.ʒə/', cue: 'NA+[s]+u → /ʒ/, [ea]→/e/', table: 2 },
  { word: 'peasant', ipa: '/ˈpe.zənt/', cue: '[s] giữa 2 NA → /z/, [ea]→/e/', table: 2 },
  { word: 'leaden', ipa: '/ˈle.dən/', cue: 'nhấn [ea] → /ˈle/', table: 2 },
  { word: 'leather', ipa: '/ˈle.ðə/', cue: 'nhấn [ea]→/e/, [th]→/ð/', table: 2 },
  { word: 'meadow', ipa: '/ˈme.dəʊ/', cue: 'nhấn [ea] → /ˈme/', table: 2 },
  { word: 'measure', ipa: '/ˈme.ʒə/', cue: 'NA+[s]+u → /ʒ/, [ea]→/e/', table: 2 },
  { word: 'stealthy', ipa: '/ˈstel.θi/', cue: 'nhấn [ea] → /ˈstel/', table: 2 },
  { word: 'treasure', ipa: '/ˈtre.ʒə/', cue: 'NA+[s]+u → /ʒ/, [ea]→/e/', table: 2 },
  { word: 'weather', ipa: '/ˈwe.ðə/', cue: 'nhấn [ea]→/e/, [th]→/ð/', table: 2 },
  { word: 'wealthy', ipa: '/ˈwel.θi/', cue: 'nhấn [ea] → /ˈwel/', table: 2 },
  { word: 'heaven', ipa: '/ˈhe.vən/', cue: 'nhấn [ea] → /ˈhe/', table: 2 },
  { word: 'behead', ipa: '/bɪˈhed/', cue: 'nhấn [ea] ở âm 2 → /e/', table: 2 },
  { word: 'healthy', ipa: '/ˈhel.θi/', cue: 'nhấn [ea] → /ˈhel/', table: 2 },
  { word: 'pleasant', ipa: '/ˈple.zənt/', cue: '[s] giữa 2 NA → /z/, [ea]→/e/', table: 2 },
  { word: 'jealous', ipa: '/ˈdʒe.ləs/', cue: '[j]=/dʒ/, [ea]→/e/', table: 2 },
  { word: 'heavy', ipa: '/ˈhe.vi/', cue: 'nhấn [ea] → /ˈhe/', table: 2 },
  { word: 'breakfast', ipa: '/ˈbrek.fəst/', cue: 'khác break /eɪ/! [ea] → /e/', table: 2 },
];

// =========================================================================
// CHẶNG 7 · TRANG 207 – 210 · BÀI 57: bespeak – impeach ([ea]→/iː/ & [ch])
// =========================================================================

export const B57_CONSONANT_CH_BRANCHES = [
  {
    id: 'tsh',
    title: '1. Âm /tʃ/ (Phổ biến nhất)',
    condition: 'Quy luật chung tiếng Anh',
    rule: 'Hầu hết từ chứa [ch] đều đọc bật mạnh /tʃ/.',
    examples: [
      { word: 'impeach', ipa: '/ɪmˈpiːtʃ/' },
      { word: 'beach', ipa: '/biːtʃ/' },
      { word: 'bleach', ipa: '/bliːtʃ/' },
      { word: 'reach', ipa: '/riːtʃ/' },
    ],
  },
  {
    id: 'k',
    title: '2. Âm /k/',
    condition: 'Một số từ gốc Hy Lạp',
    rule: 'Từ khoa học, học thuật, âm nhạc gốc Hy Lạp đọc [ch] thành /k/.',
    examples: [
      { word: 'technical', ipa: '/ˈtek.nɪ.kəl/' },
      { word: 'orchestral', ipa: '/ɔːˈkes.trəl/' },
      { word: 'scholastic', ipa: '/skəˈlæs.tɪk/' },
      { word: 'epochal', ipa: '/ˈe.pə.kəl/' },
    ],
  },
  {
    id: 'sh',
    title: '3. Âm /ʃ/',
    condition: 'Một số từ mượn gốc tiếng Pháp',
    rule: 'Từ mượn tiếng Pháp đọc mềm [ch] thành /ʃ/.',
    examples: [
      { word: 'chef', ipa: '/ʃef/' },
      { word: 'machine', ipa: '/məˈʃiːn/' },
      { word: 'brochure', ipa: '/ˈbrəʊ.ʃə/' },
      { word: 'champagne', ipa: '/ʃæmˈpeɪn/' },
    ],
  },
] as const;

export const B57_MINDMAP: MindmapBranch189[] = [
  { step: '1. Trọng âm', label: 'Ngay tại [ea]', rule: 'Từ có [ea] → trọng âm (\') rơi thẳng vào âm [ea]', tone: 'red' },
  { step: '2. Âm [ea]', label: '/iː/ (Nhóm Bài 57)', rule: 'Đa số từ có [ea] trong tiếng Anh đọc căng dài /iː/ (bespeak, impeach, repeat...)', tone: 'amber' },
  { step: '3. Âm [ch]', label: '/tʃ/', rule: '[ch] ở impeach theo quy luật chung → đọc /tʃ/', tone: 'emerald' },
  { step: '4. Tiền tố [im/be]', label: '/ɪm/ · /bɪ/', rule: 'Tiền tố không nhấn đọc nhẹ dấu huyền: [im]=/ɪm/, [be]=/bɪ/', tone: 'blue' },
];

export const B57_EA_CONTRAST_QUIZ = [
  { word: 'breath', ipa: '/breθ/', correct: '/e/', explain: 'Danh từ "hơi thở" (Bài 56) → /breθ/.' },
  { word: 'breathe', ipa: '/briːð/', correct: '/iː/', explain: 'Động từ "thở" có [e] cuối (Bài 57) → /briːð/.' },
  { word: 'sweat', ipa: '/swet/', correct: '/e/', explain: 'Mồ hôi (Bài 56) đọc ngắn /swet/ (khác sweet /swiːt/).' },
  { word: 'seat', ipa: '/siːt/', correct: '/iː/', explain: 'Chỗ ngồi (Bài 57) đọc dài /siːt/.' },
  { word: 'pleasant', ipa: '/ˈple.zənt/', correct: '/e/', explain: 'Từ mẫu Bài 56 → /ˈple.zənt/.' },
  { word: 'season', ipa: '/ˈsiː.zn/', correct: '/iː/', explain: 'Từ nhóm Bài 57 → /ˈsiː.zn/.' },
  { word: 'breakfast', ipa: '/ˈbrek.fəst/', correct: '/e/', explain: 'Bữa sáng (Bài 56) đọc ngắn /ˈbrek.fəst/.' },
  { word: 'feature', ipa: '/ˈfiː.tʃə/', correct: '/iː/', explain: 'Đặc điểm (Bài 57) đọc dài /ˈfiː.tʃə/.' },
];

export const B57_EXCEPTIONS = [
  { word: 'colleague', ipa: '/ˈkɒ.liːɡ/', note: 'Nhấn âm 1 (/ˈkɒ/), KHÔNG nhấn vào [ea]!', meaning: 'đồng nghiệp' },
  { word: 'decrease', ipa: '/ˈdiː.kriːs/', note: 'Danh từ 2 âm nhấn âm 1 (/ˈdiː/) · Động từ nhấn âm 2', meaning: 'sự sụt giảm (N)' },
  { word: 'increase', ipa: '/ˈɪn.kriːs/', note: 'Danh từ 2 âm nhấn âm 1 (/ˈɪn/) · Động từ nhấn âm 2', meaning: 'sự gia tăng (N)' },
];

export const B57_PRACTICE_WORDS: SimpleWord189[] = [
  // Bảng 1 (Trang 209) — 20 từ 1 âm tiết
  { word: 'bean', ipa: '/biːn/', cue: '[ea] → /iː/', table: 1 },
  { word: 'beast', ipa: '/biːst/', cue: '[ea] → /iː/', table: 1 },
  { word: 'bead', ipa: '/biːd/', cue: '[ea] → /iː/', table: 1 },
  { word: 'beat', ipa: '/biːt/', cue: '[ea] → /iː/', table: 1 },
  { word: 'bleach', ipa: '/bliːtʃ/', cue: '[ea]→/iː/, [ch]→/tʃ/', table: 1 },
  { word: 'bleak', ipa: '/bliːk/', cue: '[ea] → /iː/', table: 1 },
  { word: 'breach', ipa: '/briːtʃ/', cue: '[ea]→/iː/, [ch]→/tʃ/', table: 1 },
  { word: 'bream', ipa: '/briːm/', cue: '[ea] → /iː/', table: 1 },
  { word: 'beach', ipa: '/biːtʃ/', cue: '[ea]→/iː/, [ch]→/tʃ/', table: 1 },
  { word: 'cease', ipa: '/siːs/', cue: '[c]+e=/s/, [ea]→/iː/', table: 1 },
  { word: 'clean', ipa: '/kliːn/', cue: '[ea] → /iː/', table: 1 },
  { word: 'breathe', ipa: '/briːð/', cue: 'Động từ → /iː/, [th]→/ð/', table: 1 },
  { word: 'cream', ipa: '/kriːm/', cue: '[ea] → /iː/', table: 1 },
  { word: 'crease', ipa: '/kriːs/', cue: '[ea] → /iː/', table: 1 },
  { word: 'seat', ipa: '/siːt/', cue: '[ea] → /iː/', table: 1 },
  { word: 'peace', ipa: '/piːs/', cue: '[c]+e=/s/, [ea]→/iː/', table: 1 },
  { word: 'dream', ipa: '/driːm/', cue: '[ea] → /iː/', table: 1 },
  { word: 'each', ipa: '/iːtʃ/', cue: '[ea]→/iː/, [ch]→/tʃ/', table: 1 },
  { word: 'east', ipa: '/iːst/', cue: '[ea] → /iː/', table: 1 },
  { word: 'reach', ipa: '/riːtʃ/', cue: '[ea]→/iː/, [ch]→/tʃ/', table: 1 },
  // Bảng 2 (Trang 209) — 24 từ 2 âm tiết
  { word: 'abeam', ipa: '/əˈbiːm/', cue: 'nhấn [ea] → /ˈbiːm/', table: 2 },
  { word: 'anneal', ipa: '/əˈniːl/', cue: 'nhấn [ea] → /ˈniːl/', table: 2 },
  { word: 'beacon', ipa: '/ˈbiː.kən/', cue: 'nhấn [ea] → /ˈbiː/', table: 2 },
  { word: 'appeal', ipa: '/əˈpiːl/', cue: 'nhấn [ea] → /ˈpiːl/', table: 2 },
  { word: 'appease', ipa: '/əˈpiːz/', cue: 'nhấn [ea] → /ˈpiːz/', table: 2 },
  { word: 'beneath', ipa: '/bɪˈniːθ/', cue: 'nhấn [ea] → /ˈniːθ/', table: 2 },
  { word: 'beagle', ipa: '/ˈbiː.ɡl/', cue: 'nhấn [ea] → /ˈbiː/', table: 2 },
  { word: 'decease', ipa: '/dɪˈsiːs/', cue: '[c]+e=/s/, nhấn [ea]', table: 2 },
  { word: 'beaten', ipa: '/ˈbiː.tn/', cue: 'nhấn [ea] → /ˈbiː/', table: 2 },
  { word: 'bereave', ipa: '/bɪˈriːv/', cue: 'nhấn [ea] → /ˈriːv/', table: 2 },
  { word: 'bequeath', ipa: '/bɪˈkwiːð/', cue: '[qu]=/kw/, nhấn [ea]', table: 2 },
  { word: 'demean', ipa: '/dɪˈmiːn/', cue: 'nhấn [ea] → /ˈmiːn/', table: 2 },
  { word: 'conceal', ipa: '/kənˈsiːl/', cue: '[c]+e=/s/, nhấn [ea]', table: 2 },
  { word: 'congeal', ipa: '/kənˈdʒiːl/', cue: '[g]+e=/dʒ/, nhấn [ea]', table: 2 },
  { word: 'creature', ipa: '/ˈkriː.tʃə/', cue: '[t]+u=/tʃ/, nhấn [ea]', table: 2 },
  { word: 'deacon', ipa: '/ˈdiː.kən/', cue: 'nhấn [ea] → /ˈdiː/', table: 2 },
  { word: 'defeat', ipa: '/dɪˈfiːt/', cue: 'nhấn [ea] → /ˈfiːt/', table: 2 },
  { word: 'eaglet', ipa: '/ˈiː.ɡlɪt/', cue: 'nhấn [ea] → /ˈiː/', table: 2 },
  { word: 'easel', ipa: '/ˈiː.zəl/', cue: '[s] giữa 2 NA → /z/', table: 2 },
  { word: 'entreat', ipa: '/ɪnˈtriːt/', cue: 'nhấn [ea] → /ˈtriːt/', table: 2 },
  { word: 'disease', ipa: '/dɪˈziːz/', cue: '[s] giữa 2 NA → /z/', table: 2 },
  { word: 'cleavage', ipa: '/ˈkliː.vɪdʒ/', cue: '[g]+e=/dʒ/, nhấn [ea]', table: 2 },
  { word: 'eagle', ipa: '/ˈiː.ɡl/', cue: 'nhấn [ea] → /ˈiː/', table: 2 },
  { word: 'feature', ipa: '/ˈfiː.tʃə/', cue: '[t]+u=/tʃ/, nhấn [ea]', table: 2 },
  // Bảng 3 (Trang 210) — 40 từ đa âm tiết
  { word: 'eastern', ipa: '/ˈiː.stən/', cue: 'nhấn [ea] → /ˈiː/', table: 3 },
  { word: 'easy', ipa: '/ˈiː.zi/', cue: '[s] giữa 2 NA → /z/', table: 3 },
  { word: 'impeach', ipa: '/ɪmˈpiːtʃ/', cue: '[ch]=/tʃ/, nhấn [ea]', table: 3 },
  { word: 'misread', ipa: '/mɪsˈriːd/', cue: 'nhấn [ea] → /ˈriːd/', table: 3 },
  { word: 'easily', ipa: '/ˈiː.zɪ.li/', cue: 'nhấn [ea] → /ˈiː/', table: 3 },
  { word: 'scream', ipa: '/skriːm/', cue: '[ea] → /iː/', table: 3 },
  { word: 'seasoning', ipa: '/ˈsiː.zə.nɪŋ/', cue: '[s] giữa 2 NA → /z/', table: 3 },
  { word: 'treasonous', ipa: '/ˈtriː.zə.nəs/', cue: '[s] giữa 2 NA → /z/', table: 3 },
  { word: 'leaflet', ipa: '/ˈliː.flɪt/', cue: 'nhấn [ea] → /ˈliː/', table: 3 },
  { word: 'reveal', ipa: '/rɪˈviːl/', cue: 'nhấn [ea] → /ˈviːl/', table: 3 },
  { word: 'repeat', ipa: '/rɪˈpiːt/', cue: 'nhấn [ea] → /ˈpiːt/', table: 3 },
  { word: 'release', ipa: '/rɪˈliːs/', cue: 'nhấn [ea] → /ˈliːs/', table: 3 },
  { word: 'repeal', ipa: '/rɪˈpiːl/', cue: 'nhấn [ea] → /ˈpiːl/', table: 3 },
  { word: 'retreat', ipa: '/rɪˈtriːt/', cue: 'nhấn [ea] → /ˈtriːt/', table: 3 },
  { word: 'decreasing', ipa: '/dɪˈkriː.sɪŋ/', cue: 'nhấn [ea] → /ˈkriː/', table: 3 },
  { word: 'bequeathing', ipa: '/bɪˈkwiː.ðɪŋ/', cue: '[qu]=/kw/, nhấn [ea]', table: 3 },
  { word: 'dealer', ipa: '/ˈdiː.lə/', cue: 'nhấn [ea] → /ˈdiː/', table: 3 },
  { word: 'defeating', ipa: '/dɪˈfiː.tɪŋ/', cue: 'nhấn [ea] → /ˈfiː/', table: 3 },
  { word: 'demeanour', ipa: '/dɪˈmiː.nə/', cue: 'nhấn [ea] → /ˈmiː/', table: 3 },
  { word: 'mistreat', ipa: '/mɪsˈtriːt/', cue: 'nhấn [ea] → /ˈtriːt/', table: 3 },
  { word: 'reason', ipa: '/ˈriː.zn/', cue: '[s] giữa 2 NA → /z/', table: 3 },
  { word: 'peanut', ipa: '/ˈpiː.nʌt/', cue: 'nhấn [ea] → /ˈpiː/', table: 3 },
  { word: 'entreating', ipa: '/ɪnˈtriː.tɪŋ/', cue: 'nhấn [ea] → /ˈtriː/', table: 3 },
  { word: 'feasible', ipa: '/ˈfiː.zə.bl/', cue: '[s] giữa 2 NA → /z/', table: 3 },
  { word: 'season', ipa: '/ˈsiː.zn/', cue: '[s] giữa 2 NA → /z/', table: 3 },
  { word: 'leadership', ipa: '/ˈliː.də.ʃɪp/', cue: 'nhấn [ea] → /ˈliː/', table: 3 },
  { word: 'mistreating', ipa: '/mɪsˈtriː.tɪŋ/', cue: 'nhấn [ea] → /ˈtriː/', table: 3 },
  { word: 'increasing', ipa: '/ɪnˈkriː.sɪŋ/', cue: 'nhấn [ea] → /ˈkriː/', table: 3 },
  { word: 'seasonal', ipa: '/ˈsiː.zə.nl/', cue: '[s] giữa 2 NA → /z/', table: 3 },
  { word: 'mislead', ipa: '/mɪsˈliːd/', cue: 'nhấn [ea] → /ˈliːd/', table: 3 },
  { word: 'releasable', ipa: '/rɪˈliː.sə.bl/', cue: 'nhấn [ea] → /ˈliː/', table: 3 },
  { word: 'releasing', ipa: '/rɪˈliː.sɪŋ/', cue: 'nhấn [ea] → /ˈliː/', table: 3 },
  { word: 'treason', ipa: '/ˈtriː.zn/', cue: '[s] giữa 2 NA → /z/', table: 3 },
  { word: 'revealable', ipa: '/rɪˈviː.lə.bl/', cue: 'nhấn [ea] → /ˈviː/', table: 3 },
  { word: 'retreating', ipa: '/rɪˈtriː.tɪŋ/', cue: 'nhấn [ea] → /ˈtriː/', table: 3 },
  { word: 'repeating', ipa: '/rɪˈpiː.tɪŋ/', cue: 'nhấn [ea] → /ˈpiː/', table: 3 },
  { word: 'repeatable', ipa: '/rɪˈpiː.tə.bl/', cue: 'nhấn [ea] → /ˈpiː/', table: 3 },
  { word: 'reasonable', ipa: '/ˈriː.zə.nə.bl/', cue: '[s] giữa 2 NA → /z/', table: 3 },
  { word: 'repealing', ipa: '/rɪˈpiː.lɪŋ/', cue: 'nhấn [ea] → /ˈpiː/', table: 3 },
  { word: 'leakage', ipa: '/ˈliː.kɪdʒ/', cue: '[g]+e=/dʒ/, nhấn [ea]', table: 3 },
];
