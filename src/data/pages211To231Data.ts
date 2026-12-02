// Dữ liệu chi tiết từ Trang 211 đến Trang 231 sách "Quy luật Đánh vần Tiếng Anh"
// PHẦN V: Quy luật nhận dạng cách đọc Nguyên âm [i] — Bài học 58 → Bài học 64

export interface MindmapBranch211 {
  index: string;
  label: string;
  detail: string;
  tone: 'red' | 'amber' | 'emerald' | 'purple';
}

export interface ConsonantBranch211 {
  id: string;
  num: string;
  sound: string;
  rule: string;
  examples: { word: string; ipa: string; note?: string }[];
  tone: 'red' | 'amber' | 'emerald' | 'purple';
}

export interface VowelIReflexWord {
  word: string;
  ipa: string;
  sound: 'ai' | 'i'; // /aɪ/ vs /ɪ/
  ruleHint: string;
  table: 1 | 2;
  note?: string;
}

export interface IClusterWord {
  word: string;
  ipa: string;
  clusterType: 'schwa' | 'ia_long' | 'ai_review' | 'ate_adj' | 'ate_verb';
  // schwa: [s,g,c,t] + ia/ie/io -> /ə/
  // ia_long: PA khác + ia/ie/io -> /i.ə/
  // ai_review: ôn [i] + 1 PA + [ing] -> /aɪ/
  // ate_adj: đuôi -ate tính/danh từ /ət/
  // ate_verb: đuôi -ate động từ /eɪt/
  table: 1 | 2;
  note?: string;
}

export interface SimpleWord211 {
  word: string;
  ipa: string;
  table: 1 | 2;
  note?: string;
  hasSecondaryStress?: boolean;
}

export interface ExceptionWord211 {
  word: string;
  ipa: string;
  meaning: string;
  note: string;
}

export interface PartVQuizItem {
  word: string;
  ipa: string;
  prompt: string;
  options: [string, string];
  correct: string;
  explain: string;
}

// =========================================================================
// CHẶNG 1 · TRANG 211 – 214 · MỞ KHÓA PHẦN V & BÀI 58: driving – drinking
// =========================================================================

export const B58_CONSONANT_N_BRANCHES: ConsonantBranch211[] = [
  {
    id: 'n-ng-k',
    num: '1',
    sound: '/ŋ/',
    rule: '[n] + [k] trên mặt chữ → [n] đọc ngọng mũi /ŋ/',
    examples: [
      { word: 'drinking', ipa: '/ˈdrɪŋ.kɪŋ/', note: '[n] đứng trước [k]' },
      { word: 'blink', ipa: '/blɪŋk/', note: '[n] + [k] → /ŋk/' },
      { word: 'brink', ipa: '/brɪŋk/', note: '[n] + [k] → /ŋk/' },
    ],
    tone: 'red',
  },
  {
    id: 'n-ng-gk',
    num: '2',
    sound: '/ŋ/',
    rule: '[n] + âm /ɡ, k/ trong phiên âm (như [ng], [nc], [nqu]) → đọc /ŋ/',
    examples: [
      { word: 'distinction', ipa: '/dɪˈstɪŋk.ʃən/', note: '[c] đọc /k/ ⇒ [n]+/k/→/ŋ/' },
      { word: 'extinction', ipa: '/ɪkˈstɪŋk.ʃən/', note: '[c] đọc /k/ ⇒ [n]+/k/→/ŋ/' },
      { word: 'linguistic', ipa: '/lɪŋˈɡwɪs.tɪk/', note: '[n] + /ɡ/ → /ŋ/' },
    ],
    tone: 'amber',
  },
  {
    id: 'n-n',
    num: '3',
    sound: '/n/',
    rule: 'Trường hợp còn lại → [n] giữ nguyên đọc /n/',
    examples: [
      { word: 'dining', ipa: '/ˈdaɪ.nɪŋ/', note: '[n] trước [i] → /n/' },
      { word: 'mining', ipa: '/ˈmaɪ.nɪŋ/', note: '[n] trước [i] → /n/' },
      { word: 'opinion', ipa: '/əˈpɪ.ni.ən/', note: '[n] không trước /g,k/' },
    ],
    tone: 'emerald',
  },
];

export const B58_MINDMAP: MindmapBranch211[] = [
  { index: '1', label: 'Trọng âm', detail: 'Từ 2 âm tiết có [ing] → trọng âm ở âm (1): [dri]', tone: 'red' },
  { index: '2', label: 'Âm [i]', detail: '[i] + 1 phụ âm [v] (trừ R) + [ing] → đọc /aɪ/', tone: 'amber' },
  { index: '3', label: 'Âm [ng]', detail: 'Hậu tố [ing] luôn đọc là /ɪŋ/ (âm [ng] → /ŋ/)', tone: 'emerald' },
  { index: '4', label: 'Âm [r, v]', detail: 'Phụ âm [d, r, v] giữ nguyên cách đọc', tone: 'purple' },
];

export const B58_EXCEPTIONS: ExceptionWord211[] = [
  {
    word: 'giving',
    ipa: '/ˈɡɪ.vɪŋ/',
    meaning: 'đang cho / tặng',
    note: 'Dù có [i] + 1 PA [v] + [ing], [i] vẫn đọc ngắn /ɪ/ (từ gốc give /ɡɪv/)',
  },
  {
    word: 'living',
    ipa: '/ˈlɪ.vɪŋ/',
    meaning: 'đang sống / sinh hoạt',
    note: 'Dù có [i] + 1 PA [v] + [ing], [i] vẫn đọc ngắn /ɪ/ (từ gốc live /lɪv/)',
  },
];

export const B58_PRACTICE_WORDS: VowelIReflexWord[] = [
  // Bảng từ ① (Trang 214 · 20 từ)
  { word: 'biding', ipa: '/ˈbaɪ.dɪŋ/', sound: 'ai', ruleHint: '[i] + d + [ing]', table: 1 },
  { word: 'biking', ipa: '/ˈbaɪ.kɪŋ/', sound: 'ai', ruleHint: '[i] + k + [ing]', table: 1 },
  { word: 'biting', ipa: '/ˈbaɪ.tɪŋ/', sound: 'ai', ruleHint: '[i] + t + [ing]', table: 1 },
  { word: 'bribing', ipa: '/ˈbraɪ.bɪŋ/', sound: 'ai', ruleHint: '[i] + b + [ing]', table: 1 },
  { word: 'chiding', ipa: '/ˈtʃaɪ.dɪŋ/', sound: 'ai', ruleHint: '[i] + d + [ing]', table: 1, note: '[ch] → /tʃ/' },
  { word: 'chiming', ipa: '/ˈtʃaɪ.mɪŋ/', sound: 'ai', ruleHint: '[i] + m + [ing]', table: 1, note: '[ch] → /tʃ/' },
  { word: 'citing', ipa: '/ˈsaɪ.tɪŋ/', sound: 'ai', ruleHint: '[i] + t + [ing]', table: 1, note: '[c]+i → /s/' },
  { word: 'dicing', ipa: '/ˈdaɪ.sɪŋ/', sound: 'ai', ruleHint: '[i] + c + [ing]', table: 1, note: '[c]+i → /s/' },
  { word: 'dining', ipa: '/ˈdaɪ.nɪŋ/', sound: 'ai', ruleHint: '[i] + n + [ing]', table: 1 },
  { word: 'diving', ipa: '/ˈdaɪ.vɪŋ/', sound: 'ai', ruleHint: '[i] + v + [ing]', table: 1 },
  { word: 'filing', ipa: '/ˈfaɪ.lɪŋ/', sound: 'ai', ruleHint: '[i] + l + [ing]', table: 1 },
  { word: 'fining', ipa: '/ˈfaɪ.nɪŋ/', sound: 'ai', ruleHint: '[i] + n + [ing]', table: 1 },
  { word: 'gliding', ipa: '/ˈɡlaɪ.dɪŋ/', sound: 'ai', ruleHint: '[i] + d + [ing]', table: 1 },
  { word: 'griping', ipa: '/ˈɡraɪ.pɪŋ/', sound: 'ai', ruleHint: '[i] + p + [ing]', table: 1 },
  { word: 'guiding', ipa: '/ˈɡaɪ.dɪŋ/', sound: 'ai', ruleHint: '[i] + d + [ing]', table: 1, note: '[gu] → /ɡ/ ([u] câm)' },
  { word: 'hiding', ipa: '/ˈhaɪ.dɪŋ/', sound: 'ai', ruleHint: '[i] + d + [ing]', table: 1 },
  { word: 'hiking', ipa: '/ˈhaɪ.kɪŋ/', sound: 'ai', ruleHint: '[i] + k + [ing]', table: 1 },
  { word: 'hiving', ipa: '/ˈhaɪ.vɪŋ/', sound: 'ai', ruleHint: '[i] + v + [ing]', table: 1 },
  { word: 'icing', ipa: '/ˈaɪ.sɪŋ/', sound: 'ai', ruleHint: '[i] + c + [ing]', table: 1, note: '[c]+i → /s/' },
  { word: 'knifing', ipa: '/ˈnaɪ.fɪŋ/', sound: 'ai', ruleHint: '[i] + f + [ing]', table: 1, note: '[kn] → /n/ ([k] câm)' },

  // Bảng từ ② (Trang 214 · 20 từ)
  { word: 'mining', ipa: '/ˈmaɪ.nɪŋ/', sound: 'ai', ruleHint: '[i] + n + [ing]', table: 2 },
  { word: 'piling', ipa: '/ˈpaɪ.lɪŋ/', sound: 'ai', ruleHint: '[i] + l + [ing]', table: 2 },
  { word: 'pining', ipa: '/ˈpaɪ.nɪŋ/', sound: 'ai', ruleHint: '[i] + n + [ing]', table: 2 },
  { word: 'piping', ipa: '/ˈpaɪ.pɪŋ/', sound: 'ai', ruleHint: '[i] + p + [ing]', table: 2 },
  { word: 'pricing', ipa: '/ˈpraɪ.sɪŋ/', sound: 'ai', ruleHint: '[i] + c + [ing]', table: 2, note: '[c]+i → /s/' },
  { word: 'priming', ipa: '/ˈpraɪ.mɪŋ/', sound: 'ai', ruleHint: '[i] + m + [ing]', table: 2 },
  { word: 'prising', ipa: '/ˈpraɪ.zɪŋ/', sound: 'ai', ruleHint: '[i] + s + [ing]', table: 2, note: '[s] giữa 2 NA → /z/' },
  { word: 'prizing', ipa: '/ˈpraɪ.zɪŋ/', sound: 'ai', ruleHint: '[i] + z + [ing]', table: 2 },
  { word: 'riding', ipa: '/ˈraɪ.dɪŋ/', sound: 'ai', ruleHint: '[i] + d + [ing]', table: 2 },
  { word: 'riling', ipa: '/ˈraɪ.lɪŋ/', sound: 'ai', ruleHint: '[i] + l + [ing]', table: 2 },
  { word: 'riping', ipa: '/ˈraɪ.pɪŋ/', sound: 'ai', ruleHint: '[i] + p + [ing]', table: 2 },
  { word: 'rising', ipa: '/ˈraɪ.zɪŋ/', sound: 'ai', ruleHint: '[i] + s + [ing]', table: 2, note: '[s] giữa 2 NA → /z/' },
  { word: 'scribing', ipa: '/ˈskraɪ.bɪŋ/', sound: 'ai', ruleHint: '[i] + b + [ing]', table: 2 },
  { word: 'scything', ipa: '/ˈsaɪ.ðɪŋ/', sound: 'ai', ruleHint: '[y] + th + [ing]', table: 2, note: '[sc]+y→/s/, [th]→/ð/' },
  { word: 'shining', ipa: '/ˈʃaɪ.nɪŋ/', sound: 'ai', ruleHint: '[i] + n + [ing]', table: 2, note: '[sh] → /ʃ/' },
  { word: 'siding', ipa: '/ˈsaɪ.dɪŋ/', sound: 'ai', ruleHint: '[i] + d + [ing]', table: 2 },
  { word: 'smiling', ipa: '/ˈsmaɪ.lɪŋ/', sound: 'ai', ruleHint: '[i] + l + [ing]', table: 2 },
  { word: 'sniping', ipa: '/ˈsnaɪ.pɪŋ/', sound: 'ai', ruleHint: '[i] + p + [ing]', table: 2 },
  { word: 'smiting', ipa: '/ˈsmaɪ.tɪŋ/', sound: 'ai', ruleHint: '[i] + t + [ing]', table: 2 },
  { word: 'spicing', ipa: '/ˈspaɪ.sɪŋ/', sound: 'ai', ruleHint: '[i] + c + [ing]', table: 2, note: '[c]+i → /s/' },
];

// =========================================================================
// CHẶNG 2 · TRANG 215 – 216 · BÀI 59: bride – bridge ([i]+1 PA+[e] vs còn lại)
// =========================================================================

export const B59_PRACTICE_WORDS: VowelIReflexWord[] = [
  // Bảng từ ① (Trang 216 · 20 từ /aɪ/)
  { word: 'bike', ipa: '/baɪk/', sound: 'ai', ruleHint: '[i] + k + [e] → /aɪ/', table: 1 },
  { word: 'cite', ipa: '/saɪt/', sound: 'ai', ruleHint: '[i] + t + [e] → /aɪ/', table: 1, note: '[c]+i → /s/' },
  { word: 'dine', ipa: '/daɪn/', sound: 'ai', ruleHint: '[i] + n + [e] → /aɪ/', table: 1 },
  { word: 'dive', ipa: '/daɪv/', sound: 'ai', ruleHint: '[i] + v + [e] → /aɪ/', table: 1 },
  { word: 'file', ipa: '/faɪl/', sound: 'ai', ruleHint: '[i] + l + [e] → /aɪ/', table: 1 },
  { word: 'life', ipa: '/laɪf/', sound: 'ai', ruleHint: '[i] + f + [e] → /aɪ/', table: 1 },
  { word: 'hide', ipa: '/haɪd/', sound: 'ai', ruleHint: '[i] + d + [e] → /aɪ/', table: 1 },
  { word: 'hike', ipa: '/haɪk/', sound: 'ai', ruleHint: '[i] + k + [e] → /aɪ/', table: 1 },
  { word: 'like', ipa: '/laɪk/', sound: 'ai', ruleHint: '[i] + k + [e] → /aɪ/', table: 1 },
  { word: 'mile', ipa: '/maɪl/', sound: 'ai', ruleHint: '[i] + l + [e] → /aɪ/', table: 1 },
  { word: 'bride', ipa: '/braɪd/', sound: 'ai', ruleHint: '[i] + d + [e] → /aɪ/', table: 1 },
  { word: 'crime', ipa: '/kraɪm/', sound: 'ai', ruleHint: '[i] + m + [e] → /aɪ/', table: 1, note: '[c]+r → /k/' },
  { word: 'price', ipa: '/praɪs/', sound: 'ai', ruleHint: '[i] + c + [e] → /aɪ/', table: 1, note: '[c]+e → /s/' },
  { word: 'guide', ipa: '/ɡaɪd/', sound: 'ai', ruleHint: '[i] + d + [e] → /aɪ/', table: 1, note: '[gu] → /ɡ/' },
  { word: 'knife', ipa: '/naɪf/', sound: 'ai', ruleHint: '[i] + f + [e] → /aɪ/', table: 1, note: '[kn] → /n/' },
  { word: 'prime', ipa: '/praɪm/', sound: 'ai', ruleHint: '[i] + m + [e] → /aɪ/', table: 1 },
  { word: 'twice', ipa: '/twaɪs/', sound: 'ai', ruleHint: '[i] + c + [e] → /aɪ/', table: 1, note: '[c]+e → /s/' },
  { word: 'white', ipa: '/waɪt/', sound: 'ai', ruleHint: '[i] + t + [e] → /aɪ/', table: 1, note: '[wh] → /w/' },
  { word: 'shine', ipa: '/ʃaɪn/', sound: 'ai', ruleHint: '[i] + n + [e] → /aɪ/', table: 1, note: '[sh] → /ʃ/' },
  { word: 'slide', ipa: '/slaɪd/', sound: 'ai', ruleHint: '[i] + d + [e] → /aɪ/', table: 1 },

  // Bảng từ ② (Trang 216 · 20 từ /ɪ/)
  { word: 'since', ipa: '/sɪns/', sound: 'i', ruleHint: '2 PA [nc] + [e] → /ɪ/', table: 2, note: '[c]+e → /s/' },
  { word: 'pick', ipa: '/pɪk/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2, note: '[ck] → /k/' },
  { word: 'drink', ipa: '/drɪŋk/', sound: 'i', ruleHint: '2 PA [nk] → /ɪ/', table: 2, note: '[n]+k → /ŋ/' },
  { word: 'quit', ipa: '/kwɪt/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2, note: '[qu] → /kw/' },
  { word: 'bring', ipa: '/brɪŋ/', sound: 'i', ruleHint: '2 PA [ng] → /ɪ/', table: 2, note: '[ng] → /ŋ/' },
  { word: 'binge', ipa: '/bɪndʒ/', sound: 'i', ruleHint: '2 PA [ng] + [e] → /ɪ/', table: 2, note: '[g]+e → /dʒ/' },
  { word: 'bitch', ipa: '/bɪtʃ/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2, note: '[tch] → /tʃ/' },
  { word: 'blink', ipa: '/blɪŋk/', sound: 'i', ruleHint: '2 PA [nk] → /ɪ/', table: 2, note: '[n]+k → /ŋ/' },
  { word: 'brick', ipa: '/brɪk/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2 },
  { word: 'brink', ipa: '/brɪŋk/', sound: 'i', ruleHint: '2 PA [nk] → /ɪ/', table: 2, note: '[n]+k → /ŋ/' },
  { word: 'built', ipa: '/bɪlt/', sound: 'i', ruleHint: '2 PA [lt] → /ɪ/', table: 2, note: '[u] câm trong [ui]' },
  { word: 'chick', ipa: '/tʃɪk/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2, note: '[ch] → /tʃ/' },
  { word: 'click', ipa: '/klɪk/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2 },
  { word: 'crypt', ipa: '/krɪpt/', sound: 'i', ruleHint: '2 PA [pt] → [y] đọc /ɪ/', table: 2, note: '[y] đóng vai trò [i]' },
  { word: 'dish', ipa: '/dɪʃ/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2, note: '[sh] → /ʃ/' },
  { word: 'fish', ipa: '/fɪʃ/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2, note: '[sh] → /ʃ/' },
  { word: 'jilt', ipa: '/dʒɪlt/', sound: 'i', ruleHint: '2 PA [lt] → /ɪ/', table: 2, note: '[j] → /dʒ/' },
  { word: 'kick', ipa: '/kɪk/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2 },
  { word: 'guild', ipa: '/ɡɪld/', sound: 'i', ruleHint: '2 PA [ld] → /ɪ/', table: 2, note: '[gu] → /ɡ/' },
  { word: 'gym', ipa: '/dʒɪm/', sound: 'i', ruleHint: 'Không có [e] cuối → /ɪ/', table: 2, note: '[g]+y → /dʒ/' },
];

// =========================================================================
// CHẶNG 3 · TRANG 217 – 219 · BÀI 60: edition – opinion ([io])
// =========================================================================

export const IA_IE_IO_IU_BRANCHES: ConsonantBranch211[] = [
  {
    id: 'sgct',
    num: '1',
    sound: '/ə/',
    rule: '[s, g, c, t] + [ia, ie, io] → cụm nguyên âm đọc gọn /ə/',
    examples: [
      { word: 'edition', ipa: '/ɪˈdɪ.ʃən/', note: '[t] + [io] → /ʃə/' },
      { word: 'official', ipa: '/əˈfɪ.ʃəl/', note: '[c] + [ia] → /ʃə/' },
      { word: 'efficient', ipa: '/ɪˈfɪ.ʃənt/', note: '[c] + [ie] → /ʃə/' },
    ],
    tone: 'red',
  },
  {
    id: 'other-pa',
    num: '2',
    sound: '/i.ə/',
    rule: 'Phụ âm khác (n, l, p, d, m…) + [ia, ie, io] → đọc tách 2 âm /i.ə/',
    examples: [
      { word: 'opinion', ipa: '/əˈpɪ.ni.ən/', note: '[n] + [io] → /ni.ə/' },
      { word: 'familiar', ipa: '/fəˈmɪ.li.ə/', note: '[l] + [ia] → /li.ə/' },
      { word: 'recipient', ipa: '/rɪˈsɪ.pi.ənt/', note: '[p] + [ie] → /pi.ə/' },
    ],
    tone: 'amber',
  },
  {
    id: 'iu-always',
    num: '3',
    sound: '/i.ə/',
    rule: 'Cụm [iu] → LUÔN đọc tách 2 âm /i.ə/ (bất kể đứng sau phụ âm nào)',
    examples: [
      { word: 'medium', ipa: '/ˈmiː.di.əm/', note: '[iu] → /i.ə/' },
      { word: 'stadium', ipa: '/ˈsteɪ.di.əm/', note: '[iu] → /i.ə/' },
      { word: 'calcium', ipa: '/ˈkæl.si.əm/', note: '[c] + [iu] vẫn /si.ə/' },
    ],
    tone: 'emerald',
  },
];

export const B60_MINDMAP: MindmapBranch211[] = [
  { index: '1', label: 'Trọng âm', detail: 'Chứa [io] → trọng âm rơi ngay trước [io] là âm [pi]', tone: 'red' },
  { index: '2', label: 'Âm [i]', detail: '[i] đứng trước [ia, ie, io, iu] → LUÔN đọc /ɪ/', tone: 'amber' },
  { index: '3', label: 'Âm [n]', detail: '[n] không đứng trước /ɡ, k/ → giữ nguyên đọc /n/', tone: 'emerald' },
  { index: '4', label: 'Âm [io]', detail: '[io] đứng sau [n] (không thuộc [s,g,c,t]) → đọc /i.ə/', tone: 'purple' },
];

export const B60_PRACTICE_WORDS: IClusterWord[] = [
  // Bảng từ ① (Trang 219 · 20 từ)
  { word: 'addition', ipa: '/əˈdɪ.ʃən/', clusterType: 'schwa', table: 1, note: '[t]+io → /ʃən/' },
  { word: 'addiction', ipa: '/əˈdɪk.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'commission', ipa: '/kəˈmɪ.ʃən/', clusterType: 'schwa', table: 1, note: '[ss]+io → /ʃən/' },
  { word: 'constriction', ipa: '/kənˈstrɪk.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'additional', ipa: '/əˈdɪ.ʃə.nl/', clusterType: 'schwa', table: 1 },
  { word: 'billion', ipa: '/ˈbɪ.li.ən/', clusterType: 'ia_long', table: 1, note: '[l]+io → /li.ən/' },
  { word: 'conscription', ipa: '/kənˈskrɪp.ʃn/', clusterType: 'schwa', table: 1 },
  { word: 'condition', ipa: '/kənˈdɪ.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'admission', ipa: '/ədˈmɪ.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'attrition', ipa: '/əˈtrɪ.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'ascription', ipa: '/əˈskrɪp.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'conditional', ipa: '/kənˈdɪ.ʃə.nl/', clusterType: 'schwa', table: 1 },
  { word: 'attritional', ipa: '/əˈtrɪ.ʃə.nəl/', clusterType: 'schwa', table: 1 },
  { word: 'contrition', ipa: '/kənˈtrɪ.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'conviction', ipa: '/kənˈvɪk.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'decision', ipa: '/dɪˈsɪ.ʒən/', clusterType: 'schwa', table: 1, note: 'NA+[s]+io → /ʒən/' },
  { word: 'collision', ipa: '/kəˈlɪ.ʒən/', clusterType: 'schwa', table: 1, note: 'NA+[s]+io → /ʒən/' },
  { word: 'delicious', ipa: '/dɪˈlɪ.ʃəs/', clusterType: 'schwa', table: 1, note: '[c]+io → /ʃə/' },
  { word: 'description', ipa: '/dɪˈskrɪp.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'diction', ipa: '/ˈdɪk.ʃən/', clusterType: 'schwa', table: 1 },

  // Bảng từ ② (Trang 219 · 20 từ)
  { word: 'distinction', ipa: '/dɪˈstɪŋk.ʃən/', clusterType: 'schwa', table: 2, note: '[n]+/k/ → /ŋ/' },
  { word: 'division', ipa: '/dɪˈvɪ.ʒən/', clusterType: 'schwa', table: 2, note: 'NA+[s]+io → /ʒən/' },
  { word: 'divisional', ipa: '/dɪˈvɪ.ʒə.nl/', clusterType: 'schwa', table: 2 },
  { word: 'elision', ipa: '/ɪˈlɪ.ʒən/', clusterType: 'schwa', table: 2, note: 'NA+[s]+io → /ʒən/' },
  { word: 'dominion', ipa: '/dəˈmɪ.ni.ən/', clusterType: 'ia_long', table: 2, note: '[n]+io → /ni.ən/' },
  { word: 'edition', ipa: '/ɪˈdɪ.ʃən/', clusterType: 'schwa', table: 2 },
  { word: 'emission', ipa: '/ɪˈmɪ.ʃən/', clusterType: 'schwa', table: 2 },
  { word: 'encryption', ipa: '/ɪnˈkrɪp.ʃən/', clusterType: 'schwa', table: 2, note: '[y] đọc /ɪ/' },
  { word: 'disposition', ipa: '/ˌdɪs.pəˈzɪ.ʃn/', clusterType: 'schwa', table: 2, note: 'Có trọng âm phụ (,)' },
  { word: 'envision', ipa: '/ɪnˈvɪ.ʒən/', clusterType: 'schwa', table: 2, note: 'NA+[s]+io → /ʒən/' },
  { word: 'eviction', ipa: '/iˈvɪk.ʃən/', clusterType: 'schwa', table: 2 },
  { word: 'extinction', ipa: '/ɪkˈstɪŋk.ʃən/', clusterType: 'schwa', table: 2, note: '[n]+/k/ → /ŋ/' },
  { word: 'disquisition', ipa: '/ˌdɪs.kwɪˈzɪ.ʃn/', clusterType: 'schwa', table: 2, note: 'Có trọng âm phụ (,)' },
  { word: 'fiction', ipa: '/ˈfɪk.ʃən/', clusterType: 'schwa', table: 2 },
  { word: 'fictional', ipa: '/ˈfɪk.ʃə.nl/', clusterType: 'schwa', table: 2 },
  { word: 'fictitious', ipa: '/fɪkˈtɪ.ʃəs/', clusterType: 'schwa', table: 2 },
  { word: 'fission', ipa: '/ˈfɪ.ʃən/', clusterType: 'schwa', table: 2 },
  { word: 'friction', ipa: '/ˈfrɪk.ʃən/', clusterType: 'schwa', table: 2 },
  { word: 'frictional', ipa: '/ˈfrɪk.ʃə.nəl/', clusterType: 'schwa', table: 2 },
  { word: 'fruition', ipa: '/fruˈɪ.ʃən/', clusterType: 'schwa', table: 2 },
];

// =========================================================================
// CHẶNG 4 · TRANG 220 – 222 · BÀI 61: official – familiar ([ia])
// =========================================================================

export const B61_MINDMAP: MindmapBranch211[] = [
  { index: '1', label: 'Trọng âm', detail: 'Chứa [ia] → trọng âm rơi ngay trước [ia] là âm [fi]', tone: 'red' },
  { index: '2', label: 'Âm [i]', detail: '[i] nhấn trọng âm trước [ia, ien, io, iu] → LUÔN đọc /ɪ/', tone: 'amber' },
  { index: '3', label: 'Âm [c]', detail: '[c] đứng trước [ia] → đọc chu môi mạnh /ʃ/', tone: 'emerald' },
  { index: '4', label: 'Âm [ia]', detail: '[ia] đứng sau [c] (nhóm [s, g, c, t]) → đọc gọn /ə/', tone: 'purple' },
];

export const B61_PRACTICE_WORDS: IClusterWord[] = [
  // Bảng từ ① (Trang 222 · 24 từ [ia])
  { word: 'billiard', ipa: '/ˈbɪ.li.əd/', clusterType: 'ia_long', table: 1, note: '[l]+ia → /li.ə/' },
  { word: 'brilliant', ipa: '/ˈbrɪ.li.ənt/', clusterType: 'ia_long', table: 1, note: '[l]+ia → /li.ə/' },
  { word: 'christian', ipa: '/ˈkrɪs.tʃən/', clusterType: 'schwa', table: 1, note: '[st]+ia → /stʃə/' },
  { word: 'clinician', ipa: '/klɪˈnɪ.ʃən/', clusterType: 'schwa', table: 1, note: '[c]+ia → /ʃə/' },
  { word: 'brilliance', ipa: '/ˈbrɪ.li.əns/', clusterType: 'ia_long', table: 1, note: '[l]+ia → /li.ə/' },
  { word: 'civilian', ipa: '/səˈvɪ.li.ən/', clusterType: 'ia_long', table: 1, note: '[l]+ia → /li.ə/' },
  { word: 'Egyptian', ipa: '/ɪˈdʒɪp.ʃən/', clusterType: 'schwa', table: 1, note: '[t]+ia → /ʃə/, [g]+y→/dʒ/' },
  { word: 'familiar', ipa: '/fəˈmɪ.li.ə/', clusterType: 'ia_long', table: 1, note: '[l]+ia → /li.ə/' },
  { word: 'filial', ipa: '/ˈfɪ.li.əl/', clusterType: 'ia_long', table: 1, note: '[l]+ia → /li.ə/' },
  { word: 'Indian', ipa: '/ˈɪn.di.ən/', clusterType: 'ia_long', table: 1, note: '[d]+ia → /di.ə/' },
  { word: 'initial', ipa: '/ɪˈnɪ.ʃəl/', clusterType: 'schwa', table: 1, note: '[t]+ia → /ʃə/' },
  { word: 'initiate', ipa: '/ɪˈnɪ.ʃi.eɪt/', clusterType: 'schwa', table: 1, note: 'Động từ -ate → /eɪt/' },
  { word: 'judicial', ipa: '/dʒuˈdɪ.ʃəl/', clusterType: 'schwa', table: 1, note: '[c]+ia → /ʃə/' },
  { word: 'magician', ipa: '/məˈdʒɪ.ʃən/', clusterType: 'schwa', table: 1, note: '[g]+i→/dʒ/, [c]+ia→/ʃə/' },
  { word: 'miniature', ipa: '/ˈmɪ.nə.tʃə/', clusterType: 'schwa', table: 1, note: '[ture] → /tʃə/' },
  { word: 'musician', ipa: '/mjuˈzɪ.ʃən/', clusterType: 'schwa', table: 1, note: '[c]+ia → /ʃə/' },
  { word: 'official', ipa: '/əˈfɪ.ʃəl/', clusterType: 'schwa', table: 1, note: '[c]+ia → /ʃə/' },
  { word: 'officially', ipa: '/əˈfɪ.ʃə.li/', clusterType: 'schwa', table: 1 },
  { word: 'Parisian', ipa: '/pəˈrɪ.ʒən/', clusterType: 'schwa', table: 1, note: 'NA+[s]+ia → /ʒə/' },
  { word: 'patrician', ipa: '/pəˈtrɪ.ʃən/', clusterType: 'schwa', table: 1, note: '[c]+ia → /ʃə/' },
  { word: 'physician', ipa: '/fɪˈzɪ.ʃən/', clusterType: 'schwa', table: 1, note: '[ph]→/f/, [c]+ia→/ʃə/' },
  { word: 'provincial', ipa: '/prəˈvɪn.ʃəl/', clusterType: 'schwa', table: 1, note: '[c]+ia → /ʃə/' },
  { word: 'sicilian', ipa: '/sɪˈsɪ.li.ən/', clusterType: 'ia_long', table: 1, note: '[l]+ia → /li.ə/' },
  { word: 'subsidiary', ipa: '/səbˈsɪ.di.ə.ri/', clusterType: 'ia_long', table: 1, note: '[d]+ia → /di.ə/' },

  // Bảng từ ② (Trang 222 · 16 từ ôn [i]+1 PA+[ing] → /aɪ/)
  { word: 'spiking', ipa: '/ˈspaɪ.kɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'splicing', ipa: '/ˈsplaɪ.sɪŋ/', clusterType: 'ai_review', table: 2, note: '[c]+i → /s/' },
  { word: 'striding', ipa: '/ˈstraɪ.dɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'striking', ipa: '/ˈstraɪ.kɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'striping', ipa: '/ˈstraɪ.pɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'striving', ipa: '/ˈstraɪ.vɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'tiding', ipa: '/ˈtaɪ.dɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'thriving', ipa: '/ˈθraɪ.vɪŋ/', clusterType: 'ai_review', table: 2, note: '[th] → /θ/' },
  { word: 'tiling', ipa: '/ˈtaɪ.lɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'timing', ipa: '/ˈtaɪ.mɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'tithing', ipa: '/ˈtaɪ.ðɪŋ/', clusterType: 'ai_review', table: 2, note: '[th] → /ð/' },
  { word: 'twining', ipa: '/ˈtwaɪ.nɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'whiling', ipa: '/ˈwaɪ.lɪŋ/', clusterType: 'ai_review', table: 2, note: '[wh] → /w/' },
  { word: 'viking', ipa: '/ˈvaɪ.kɪŋ/', clusterType: 'ai_review', table: 2 },
  { word: 'whining', ipa: '/ˈwaɪ.nɪŋ/', clusterType: 'ai_review', table: 2, note: '[wh] → /w/' },
  { word: 'whiting', ipa: '/ˈwaɪ.tɪŋ/', clusterType: 'ai_review', table: 2, note: '[wh] → /w/' },
];

// =========================================================================
// CHẶNG 5 · TRANG 223 – 225 · BÀI 62: efficient – recipient ([ien] & -ate)
// =========================================================================

export const B62_MINDMAP: MindmapBranch211[] = [
  { index: '1', label: 'Trọng âm', detail: 'Chứa [ien] → trọng âm rơi ngay trước [ien] là âm [ci]', tone: 'red' },
  { index: '2', label: 'Âm [i]', detail: '[i] đứng trước [ia, ien, io, iu] → đọc ngắn /ɪ/', tone: 'amber' },
  { index: '3', label: 'Âm [c]', detail: '[c] đứng trước [i] (không phải [ia, ie, io]) → đọc /s/', tone: 'emerald' },
  { index: '4', label: 'Âm [ie]', detail: '[ie] đứng sau [p] (không thuộc [s, g, c, t]) → đọc /i.ə/', tone: 'purple' },
];

export const B62_PRACTICE_WORDS: IClusterWord[] = [
  // Bảng từ ① (Trang 225 · 20 từ [ien/io])
  { word: 'deficiency', ipa: '/dɪˈfɪ.ʃən.si/', clusterType: 'schwa', table: 1, note: '[c]+ie → /ʃə/' },
  { word: 'deficient', ipa: '/dɪˈfɪ.ʃənt/', clusterType: 'schwa', table: 1, note: '[c]+ie → /ʃə/' },
  { word: 'efficiency', ipa: '/ɪˈfɪ.ʃən.si/', clusterType: 'schwa', table: 1, note: '[c]+ie → /ʃə/' },
  { word: 'efficient', ipa: '/ɪˈfɪ.ʃənt/', clusterType: 'schwa', table: 1, note: '[c]+ie → /ʃə/' },
  { word: 'inefficient', ipa: '/ˌɪ.nɪˈfɪ.ʃənt/', clusterType: 'schwa', table: 1, note: 'Có trọng âm phụ (,)' },
  { word: 'proficiency', ipa: '/prəˈfɪ.ʃən.si/', clusterType: 'schwa', table: 1 },
  { word: 'proficient', ipa: '/prəˈfɪ.ʃənt/', clusterType: 'schwa', table: 1 },
  { word: 'sufficient', ipa: '/səˈfɪ.ʃənt/', clusterType: 'schwa', table: 1 },
  { word: 'infliction', ipa: '/ɪnˈflɪk.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'inhibition', ipa: '/ˌɪn.hɪˈbɪ.ʃən/', clusterType: 'schwa', table: 1, note: 'Có trọng âm phụ (,)' },
  { word: 'inquisition', ipa: '/ˌɪn.kwɪˈzɪ.ʃən/', clusterType: 'schwa', table: 1, note: 'Có trọng âm phụ (,)' },
  { word: 'inscription', ipa: '/ɪnˈskrɪp.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'intuition', ipa: '/ˌɪn.tjuˈɪ.ʃən/', clusterType: 'schwa', table: 1, note: 'Có trọng âm phụ (,)' },
  { word: 'litigious', ipa: '/lɪˈtɪ.dʒəs/', clusterType: 'schwa', table: 1, note: '[g]+io → /dʒə/' },
  { word: 'malicious', ipa: '/məˈlɪ.ʃəs/', clusterType: 'schwa', table: 1, note: '[c]+io → /ʃə/' },
  { word: 'million', ipa: '/ˈmɪ.li.ən/', clusterType: 'ia_long', table: 1, note: '[l]+io → /li.ən/' },
  { word: 'minion', ipa: '/ˈmɪ.ni.ən/', clusterType: 'ia_long', table: 1, note: '[n]+io → /ni.ən/' },
  { word: 'nutrition', ipa: '/njuˈtrɪ.ʃən/', clusterType: 'schwa', table: 1 },
  { word: 'nutritious', ipa: '/njuˈtrɪ.ʃəs/', clusterType: 'schwa', table: 1 },
  { word: 'officious', ipa: '/əˈfɪ.ʃəs/', clusterType: 'schwa', table: 1 },

  // Bảng từ ② (Trang 225 · 19 từ độc nhất + chú ý 2 dạng -ate: /ət/ vs /eɪt/)
  { word: 'certificate', ipa: '/səˈtɪ.fɪ.kət/', clusterType: 'ate_adj', table: 2, note: 'Danh từ → -ate /ət/' },
  { word: 'considerate', ipa: '/kənˈsɪ.də.rət/', clusterType: 'ate_adj', table: 2, note: 'Tính từ → -ate /ət/' },
  { word: 'deliberate', ipa: '/dɪˈlɪ.bə.rət/', clusterType: 'ate_adj', table: 2, note: 'Tính từ → -ate /ət/' },
  { word: 'discriminate', ipa: '/dɪˈskrɪ.mɪ.nət/', clusterType: 'ate_adj', table: 2, note: 'Tính từ → -ate /ət/' },
  { word: 'disparate', ipa: '/ˈdɪs.pə.rət/', clusterType: 'ate_adj', table: 2, note: 'Tính từ → -ate /ət/' },
  { word: 'distillate', ipa: '/ˈdɪs.tɪ.lət/', clusterType: 'ate_adj', table: 2, note: 'Danh từ → -ate /ət/' },
  { word: 'illiterate', ipa: '/ɪˈlɪ.tə.rət/', clusterType: 'ate_adj', table: 2, note: 'Tính từ → -ate /ət/' },
  { word: 'initiate (n)', ipa: '/ɪˈnɪ.ʃi.ət/', clusterType: 'ate_adj', table: 2, note: 'Danh từ → -ate /ət/' },
  { word: 'intricate', ipa: '/ˈɪn.trɪ.kət/', clusterType: 'ate_adj', table: 2, note: 'Tính từ → -ate /ət/' },
  { word: 'literate', ipa: '/ˈlɪ.tə.rət/', clusterType: 'ate_adj', table: 2, note: 'Tính từ → -ate /ət/' },
  { word: 'legitimate', ipa: '/lɪˈdʒɪ.tɪ.mət/', clusterType: 'ate_adj', table: 2, note: '[g]+i → /dʒ/' },
  { word: 'precipitate', ipa: '/prɪˈsɪ.pɪ.tət/', clusterType: 'ate_adj', table: 2, note: '[c]+i → /s/' },
  { word: 'silicate', ipa: '/ˈsɪ.lɪ.kət/', clusterType: 'ate_adj', table: 2, note: 'Danh từ → -ate /ət/' },
  { word: 'syndicate', ipa: '/ˈsɪn.dɪ.kət/', clusterType: 'ate_adj', table: 2, note: '[y] đọc /ɪ/' },
  { word: 'triplicate', ipa: '/ˈtrɪ.plɪ.kət/', clusterType: 'ate_adj', table: 2, note: 'Danh/Tính từ → /ət/' },
  { word: 'affiliate', ipa: '/əˈfɪ.li.eɪt/', clusterType: 'ate_verb', table: 2, note: 'Động từ → -ate /eɪt/' },
  { word: 'anticipate', ipa: '/ænˈtɪ.sɪ.peɪt/', clusterType: 'ate_verb', table: 2, note: 'Động từ → -ate /eɪt/' },
  { word: 'assimilate', ipa: '/əˈsɪ.mɪ.leɪt/', clusterType: 'ate_verb', table: 2, note: 'Động từ → -ate /eɪt/' },
  { word: 'conciliate', ipa: '/kənˈsɪ.li.eɪt/', clusterType: 'ate_verb', table: 2, note: 'Động từ → -ate /eɪt/' },
];

// =========================================================================
// CHẶNG 6 · TRANG 226 – 228 · BÀI 63: facility – frigidity ([ty] & [c, g])
// =========================================================================

export const B63_CONSONANT_C_BRANCHES: ConsonantBranch211[] = [
  {
    id: 'c-sh',
    num: '1',
    sound: '/ʃ/',
    rule: '[c] + [ia, ie, io] → đọc /ʃ/',
    examples: [
      { word: 'official', ipa: '/əˈfɪ.ʃəl/' },
      { word: 'efficient', ipa: '/ɪˈfɪ.ʃənt/' },
      { word: 'delicious', ipa: '/dɪˈlɪ.ʃəs/' },
    ],
    tone: 'red',
  },
  {
    id: 'c-s',
    num: '2',
    sound: '/s/',
    rule: '[c] + [e, i, y] → đọc mềm /s/',
    examples: [
      { word: 'facility', ipa: '/fəˈsɪ.lɪ.ti/', note: '[c]+i → /s/' },
      { word: 'acidity', ipa: '/əˈsɪ.dɪ.ti/', note: '[c]+i → /s/' },
      { word: 'vicinity', ipa: '/vɪˈsɪ.nɪ.ti/', note: '[c]+i → /s/' },
    ],
    tone: 'amber',
  },
  {
    id: 'c-k',
    num: '3',
    sound: '/k/',
    rule: 'Trường hợp còn lại → đọc cứng /k/',
    examples: [
      { word: 'credibility', ipa: '/ˌkre.dɪˈbɪ.lɪ.ti/', note: '[c]+r → /k/' },
      { word: 'complicity', ipa: '/kəmˈplɪ.sɪ.ti/', note: '[c]+o→/k/, [c]+i→/s/' },
      { word: 'cupidity', ipa: '/kjuˈpɪ.dɪ.ti/', note: '[c]+u → /k/' },
    ],
    tone: 'emerald',
  },
  {
    id: 'c-ch',
    num: '4',
    sound: '/tʃ/',
    rule: 'Một số từ gốc Ý → đọc /tʃ/',
    examples: [
      { word: 'cello', ipa: '/ˈtʃe.ləʊ/' },
      { word: 'cappuccino', ipa: '/ˌkæ.pʊˈtʃiː.nəʊ/' },
    ],
    tone: 'purple',
  },
];

export const B63_MINDMAP: MindmapBranch211[] = [
  { index: '1', label: 'Trọng âm', detail: 'Đuôi [ty] → trọng âm cách [ty] 1 âm tiết là âm [ci]', tone: 'red' },
  { index: '2', label: 'Âm [i]', detail: '[i] không ở quy luật /aɪ/ → đọc ngắn /ɪ/', tone: 'amber' },
  { index: '3', label: 'Âm [c]', detail: '[c] đứng trước [i] → đọc mềm /s/ (còn [g]+[i] → /dʒ/)', tone: 'emerald' },
  { index: '4', label: 'Âm [f, l]', detail: 'Phụ âm [f, l] giữ nguyên · đuôi [ty] đọc nhẹ /ti/ (dấu huyền)', tone: 'purple' },
];

export const B63_PRACTICE_WORDS: SimpleWord211[] = [
  // Bảng từ ① (Trang 228 · 20 từ)
  { word: 'ability', ipa: '/əˈbɪ.lɪ.ti/', table: 1 },
  { word: 'acidity', ipa: '/əˈsɪ.dɪ.ti/', table: 1, note: '[c]+i → /s/' },
  { word: 'avidity', ipa: '/əˈvɪ.dɪ.ti/', table: 1 },
  { word: 'civility', ipa: '/sɪˈvɪ.lɪ.ti/', table: 1, note: '[c]+i → /s/' },
  { word: 'dignity', ipa: '/ˈdɪɡ.nɪ.ti/', table: 1, note: '[g]+n → /ɡ/' },
  { word: 'affinity', ipa: '/əˈfɪ.nɪ.ti/', table: 1 },
  { word: 'debility', ipa: '/dɪˈbɪ.lɪ.ti/', table: 1 },
  { word: 'felicity', ipa: '/fɪˈlɪ.sɪ.ti/', table: 1, note: '[c]+i → /s/' },
  { word: 'disability', ipa: '/ˌdɪ.səˈbɪ.lɪ.ti/', table: 1, hasSecondaryStress: true, note: 'Trọng âm phụ (,)' },
  { word: 'complicity', ipa: '/kəmˈplɪ.sɪ.ti/', table: 1, note: '[c]+i → /s/' },
  { word: 'credibility', ipa: '/ˌkre.dɪˈbɪ.lɪ.ti/', table: 1, hasSecondaryStress: true, note: 'Trọng âm phụ (,)' },
  { word: 'cupidity', ipa: '/kjuˈpɪ.dɪ.ti/', table: 1 },
  { word: 'divinity', ipa: '/dɪˈvɪ.nɪ.ti/', table: 1 },
  { word: 'agility', ipa: '/əˈdʒɪ.lɪ.ti/', table: 1, note: '[g]+i → /dʒ/' },
  { word: 'benignity', ipa: '/bɪˈnɪɡ.nɪ.ti/', table: 1, note: '[g]+n → /ɡ/' },
  { word: 'declivity', ipa: '/dɪˈklɪ.vɪ.ti/', table: 1 },
  { word: 'fluidity', ipa: '/fluˈɪ.dɪ.ti/', table: 1 },
  { word: 'divisibility', ipa: '/dɪˌvɪ.zɪˈbɪ.lɪ.ti/', table: 1, hasSecondaryStress: true, note: 'Trọng âm phụ (,)' },
  { word: 'duplicity', ipa: '/djuˈplɪ.sɪ.ti/', table: 1, note: '[c]+i → /s/' },
  { word: 'futility', ipa: '/fjuˈtɪ.lɪ.ti/', table: 1 },

  // Bảng từ ② (Trang 228 · 20 từ)
  { word: 'infinity', ipa: '/ɪnˈfɪ.nɪ.ti/', table: 2 },
  { word: 'instability', ipa: '/ˌɪn.stəˈbɪ.lɪ.ti/', table: 2, hasSecondaryStress: true, note: 'Trọng âm phụ (,)' },
  { word: 'senility', ipa: '/sɪˈnɪ.lɪ.ti/', table: 2 },
  { word: 'solidity', ipa: '/səˈlɪ.dɪ.ti/', table: 2 },
  { word: 'humidity', ipa: '/hjuˈmɪ.dɪ.ti/', table: 2 },
  { word: 'malignity', ipa: '/məˈlɪɡ.nɪ.ti/', table: 2, note: '[g]+n → /ɡ/' },
  { word: 'utility', ipa: '/juˈtɪ.lɪ.ti/', table: 2 },
  { word: 'stability', ipa: '/stəˈbɪ.lɪ.ti/', table: 2 },
  { word: 'humility', ipa: '/hjuˈmɪ.lɪ.ti/', table: 2 },
  { word: 'vicinity', ipa: '/vɪˈsɪ.nɪ.ti/', table: 2, note: '[c]+i → /s/' },
  { word: 'sublimity', ipa: '/səˈblɪ.mɪ.ti/', table: 2 },
  { word: 'timidity', ipa: '/tɪˈmɪ.dɪ.ti/', table: 2 },
  { word: 'imbecility', ipa: '/ˌɪm.bɪˈsɪ.lɪ.ti/', table: 2, hasSecondaryStress: true, note: 'Trọng âm phụ (,)' },
  { word: 'validity', ipa: '/vəˈlɪ.dɪ.ti/', table: 2 },
  { word: 'liquidity', ipa: '/lɪˈkwɪ.dɪ.ti/', table: 2, note: '[qu] → /kw/' },
  { word: 'visibility', ipa: '/ˌvɪ.zɪˈbɪ.lɪ.ti/', table: 2, hasSecondaryStress: true, note: 'Trọng âm phụ (,)' },
  { word: 'inability', ipa: '/ˌɪ.nəˈbɪ.lɪ.ti/', table: 2, hasSecondaryStress: true, note: 'Trọng âm phụ (,)' },
  { word: 'fertility', ipa: '/fəˈtɪ.lɪ.ti/', table: 2 },
  { word: 'simplicity', ipa: '/sɪmˈplɪ.sɪ.ti/', table: 2, note: '[c]+i → /s/' },
  { word: 'indignity', ipa: '/ɪnˈdɪɡ.nɪ.ti/', table: 2, note: '[g]+n → /ɡ/' },
];

// =========================================================================
// CHẶNG 7 · TRANG 229 – 231 · BÀI 64: pacific – fantastic ([ic] & Tổng kết)
// =========================================================================

export const B64_MINDMAP: MindmapBranch211[] = [
  { index: '1', label: 'Trọng âm', detail: 'Đuôi [ic] → trọng âm rơi ngay trước [ic] là âm [ci]', tone: 'red' },
  { index: '2', label: 'Âm [i]', detail: '[i] không thuộc quy luật /aɪ/ → đọc ngắn /ɪ/', tone: 'amber' },
  { index: '3', label: 'Âm [c]', detail: '[c] đứng trước [i] đọc /s/ · [c] ở đuôi [ic] đọc /k/', tone: 'emerald' },
  { index: '4', label: 'Âm [p, f]', detail: 'Phụ âm [p, f] giữ nguyên · [ic] đọc nhẹ /ɪk/ (dấu huyền)', tone: 'purple' },
];

export const B64_PRACTICE_WORDS: SimpleWord211[] = [
  // Bảng từ ① (Trang 231 · 24 từ [ic, ical])
  { word: 'civic', ipa: '/ˈsɪ.vɪk/', table: 1, note: '[c]+i→/s/, [ic]→/ɪk/' },
  { word: 'citric', ipa: '/ˈsɪ.trɪk/', table: 1, note: '[c]+i→/s/' },
  { word: 'clinic', ipa: '/ˈklɪ.nɪk/', table: 1 },
  { word: 'critic', ipa: '/ˈkrɪ.tɪk/', table: 1 },
  { word: 'acidic', ipa: '/əˈsɪ.dɪk/', table: 1, note: '[c]+i→/s/' },
  { word: 'ballistic', ipa: '/bəˈlɪs.tɪk/', table: 1 },
  { word: 'clinical', ipa: '/ˈklɪ.nɪ.kəl/', table: 1 },
  { word: 'critical', ipa: '/ˈkrɪ.tɪ.kəl/', table: 1 },
  { word: 'ecliptic', ipa: '/ɪˈklɪp.tɪk/', table: 1 },
  { word: 'elliptic', ipa: '/ɪˈlɪp.tɪk/', table: 1 },
  { word: 'holistic', ipa: '/həˈlɪs.tɪk/', table: 1 },
  { word: 'intrinsic', ipa: '/ɪnˈtrɪn.sɪk/', table: 1 },
  { word: 'linguistic', ipa: '/lɪŋˈɡwɪs.tɪk/', table: 1, note: '[n]+/ɡ/ → /ŋ/' },
  { word: 'lyric', ipa: '/ˈlɪ.rɪk/', table: 1, note: '[y] đóng vai trò [i]' },
  { word: 'mimic', ipa: '/ˈmɪ.mɪk/', table: 1 },
  { word: 'picnic', ipa: '/ˈpɪk.nɪk/', table: 1 },
  { word: 'political', ipa: '/pəˈlɪ.tɪ.kəl/', table: 1 },
  { word: 'satiric', ipa: '/səˈtɪ.rɪk/', table: 1 },
  { word: 'sadistic', ipa: '/səˈdɪs.tɪk/', table: 1 },
  { word: 'semitic', ipa: '/sɪˈmɪ.tɪk/', table: 1 },
  { word: 'specific', ipa: '/spɪˈsɪ.fɪk/', table: 1, note: '[c]+i→/s/' },
  { word: 'statistic', ipa: '/stəˈtɪs.tɪk/', table: 1 },
  { word: 'statistical', ipa: '/stəˈtɪs.tɪ.kəl/', table: 1 },
  { word: 'terrific', ipa: '/təˈrɪ.fɪk/', table: 1 },

  // Bảng từ ② (Trang 231 · 16 từ ôn [ate] & [io])
  { word: 'eliminate', ipa: '/ɪˈlɪ.mɪ.neɪt/', table: 2, note: 'Đuôi -ate cách 1 âm' },
  { word: 'habituate', ipa: '/həˈbɪ.tʃu.eɪt/', table: 2, note: 'Đuôi -ate cách 1 âm' },
  { word: 'imitate', ipa: '/ˈɪ.mɪ.teɪt/', table: 2, note: 'Đuôi -ate cách 1 âm' },
  { word: 'illustrate', ipa: '/ˈɪ.ləs.treɪt/', table: 2, note: 'Đuôi -ate cách 1 âm' },
  { word: 'immigrate', ipa: '/ˈɪ.mɪ.ɡreɪt/', table: 2, note: 'Đuôi -ate cách 1 âm' },
  { word: 'implicate', ipa: '/ˈɪm.plɪ.keɪt/', table: 2, note: 'Đuôi -ate cách 1 âm' },
  { word: 'indicate', ipa: '/ˈɪn.dɪ.keɪt/', table: 2, note: 'Đuôi -ate cách 1 âm' },
  { word: 'innovate', ipa: '/ˈɪ.nəʊ.veɪt/', table: 2, note: 'Đuôi -ate cách 1 âm' },
  { word: 'liquidate', ipa: '/ˈlɪ.kwɪ.deɪt/', table: 2, note: '[qu] → /kw/' },
  { word: 'originate', ipa: '/əˈrɪ.dʒɪ.neɪt/', table: 2, note: '[g]+i → /dʒ/' },
  { word: 'stimulate', ipa: '/ˈstɪ.mju.leɪt/', table: 2, note: 'Đuôi -ate cách 1 âm' },
  { word: 'refrigerate', ipa: '/rɪˈfrɪ.dʒə.reɪt/', table: 2, note: '[g]+e → /dʒ/' },
  { word: 'mission', ipa: '/ˈmɪ.ʃən/', table: 2, note: '[ss]+io → /ʃən/' },
  { word: 'omission', ipa: '/əˈmɪ.ʃən/', table: 2, note: '[ss]+io → /ʃən/' },
  { word: 'missionary', ipa: '/ˈmɪ.ʃə.nə.ri/', table: 2, note: '[ss]+io → /ʃə/' },
  { word: 'opinion', ipa: '/əˈpɪ.ni.ən/', table: 2, note: '[n]+io → /ni.ən/' },
];

export const PART_V_RAPID_QUIZ: PartVQuizItem[] = [
  {
    word: 'driving',
    ipa: '/ˈdraɪ.vɪŋ/',
    prompt: 'Âm [i] trong "driving" đọc là gì?',
    options: ['/aɪ/', '/ɪ/'],
    correct: '/aɪ/',
    explain: '[i] + 1 phụ âm [v] (trừ R) + [ing] → đọc /aɪ/ (Bài 58).',
  },
  {
    word: 'living',
    ipa: '/ˈlɪ.vɪŋ/',
    prompt: 'Cẩn thận bẫy ngoại lệ! [i] trong "living" đọc là gì?',
    options: ['/aɪ/', '/ɪ/'],
    correct: '/ɪ/',
    explain: 'Ngoại lệ Trang 213 cùng với "giving": dù có [i]+1 PA+[ing] vẫn đọc /ɪ/!',
  },
  {
    word: 'bridge',
    ipa: '/brɪdʒ/',
    prompt: 'Âm [i] trong "bridge" đọc là gì?',
    options: ['/aɪ/', '/ɪ/'],
    correct: '/ɪ/',
    explain: 'Giữa [i] và [e] có 2 phụ âm [dg] → không thuộc TH(1) ⇒ đọc /ɪ/ (Bài 59).',
  },
  {
    word: 'opinion',
    ipa: '/əˈpɪ.ni.ən/',
    prompt: 'Cụm [io] trong "opinion" đọc thế nào?',
    options: ['/ə/', '/i.ə/'],
    correct: '/i.ə/',
    explain: '[io] đứng sau [n] (không thuộc [s, g, c, t]) → đọc tách /i.ə/ (Bài 60).',
  },
  {
    word: 'official',
    ipa: '/əˈfɪ.ʃəl/',
    prompt: 'Cụm [cia] trong "official" đọc thế nào?',
    options: ['/ʃə/', '/si.ə/'],
    correct: '/ʃə/',
    explain: '[c] đứng trước [ia] đọc /ʃ/, và [ia] sau [c] đọc gọn /ə/ ⇒ /ʃə/ (Bài 61).',
  },
  {
    word: 'recipient',
    ipa: '/rɪˈsɪ.pi.ənt/',
    prompt: 'Cụm [ie] trong "recipient" đọc thế nào?',
    options: ['/ə/', '/i.ə/'],
    correct: '/i.ə/',
    explain: '[ie] đứng sau [p] (không thuộc [s, g, c, t]) → đọc /i.ə/ (Bài 62).',
  },
  {
    word: 'frigidity',
    ipa: '/frɪˈdʒɪ.dɪ.ti/',
    prompt: 'Trọng âm (\') của "frigidity" rơi vào âm nào?',
    options: ['[gi] (âm 2)', '[di] (âm 3)'],
    correct: '[gi] (âm 2)',
    explain: 'Đuôi [ty] → trọng âm cách [ty] 1 âm tiết là [gi], [g]+i đọc /dʒ/ (Bài 63).',
  },
  {
    word: 'linguistic',
    ipa: '/lɪŋˈɡwɪs.tɪk/',
    prompt: 'Phụ âm [n] trong "linguistic" đọc là gì?',
    options: ['/ŋ/', '/n/'],
    correct: '/ŋ/',
    explain: '[n] đứng trước âm /ɡ/ trong phiên âm → TH(2) đọc ngọng mũi /ŋ/ (Bài 58 & 64).',
  },
];
