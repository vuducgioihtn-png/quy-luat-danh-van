import { SyllablePiece } from './curriculumData';

export interface AnalyzedStep {
  stepNumber: number;
  title: string;
  tag: string;
  tone: 'red' | 'blue' | 'emerald' | 'amber';
  highlightLetters: string;
  summary: string;
  detail: string;
}

export interface WordAnalysis {
  word: string;
  ipa: string;
  meaning: string;
  source: 'curated' | 'heuristic';
  vietnameseReading: string;
  syllables: SyllablePiece[];
  steps: AnalyzedStep[];
}

export const CURATED_ANALYSES: Record<string, WordAnalysis> = {
  apple: {
    word: 'apple',
    ipa: '/ˈæp.əl/',
    meaning: 'quả táo',
    source: 'curated',
    vietnameseReading: 'ép - pồl',
    syllables: [
      { text: 'ap', ipa: 'ˈæp', vietTone: 'ép', stress: 'primary' },
      { text: 'ple', ipa: 'əl', vietTone: 'pồl', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Xác định Trọng âm', tag: 'Đuôi [-le]', tone: 'red', highlightLetters: 'le', summary: 'Từ 2 âm tiết có đuôi [-le] → nhấn âm tiết 1.', detail: 'Dấu trọng âm (\') đặt ngay trước nguyên âm đầu tiên [a].' },
      { stepNumber: 2, title: 'Đọc Nguyên âm nhấn', tag: '[a] + 2 phụ âm', tone: 'blue', highlightLetters: 'app', summary: '[a] theo sau là 2 phụ âm [pp] → đọc /æ/.', detail: 'Khác với maple (chỉ có 1 phụ âm p → /eɪ/), 2 chữ p khóa nguyên âm [a] thành âm ngắn /æ/.' },
      { stepNumber: 3, title: 'Phụ âm & Đuôi [-le]', tag: '[-pp-] → /p/', tone: 'emerald', highlightLetters: 'ple', summary: '2 phụ âm giống nhau [pp] chỉ đọc 1 âm /p/; [-le] đọc /əl/.', detail: 'Chữ [e] cuối là âm câm, không tạo thêm âm tiết mới.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc + Huyền', tone: 'amber', highlightLetters: 'ˈæp.əl', summary: 'Đọc: ép - pồl (cao ở âm 1, hạ nhẹ âm 2).', detail: 'Trọng âm nằm ở đầu từ nên thêm dấu sắc; âm không nhấn thêm dấu huyền.' },
    ],
  },
  maple: {
    word: 'maple',
    ipa: '/ˈmeɪ.pəl/',
    meaning: 'cây phong',
    source: 'curated',
    vietnameseReading: 'mấy - pồl',
    syllables: [
      { text: 'ma', ipa: 'ˈmeɪ', vietTone: 'mấy', stress: 'primary' },
      { text: 'ple', ipa: 'pəl', vietTone: 'pồl', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Xác định Trọng âm', tag: 'Đuôi [-le]', tone: 'red', highlightLetters: 'le', summary: 'Từ 2 âm tiết đuôi [-le] → nhấn âm tiết 1.', detail: 'Có 1 phụ âm [m] đứng trước [a] nên đặt dấu (\') trước [m].' },
      { stepNumber: 2, title: 'Đọc Nguyên âm nhấn', tag: '[a] + 1 phụ âm + le', tone: 'blue', highlightLetters: 'ap', summary: '[a] + 1 phụ âm [p] + [-le] → đọc /eɪ/.', detail: 'Chỉ có 1 phụ âm đứng chắn nên [a] mở ra đọc đúng tên chữ cái là /eɪ/.' },
      { stepNumber: 3, title: 'Phụ âm & Tách âm', tag: '1 phụ âm giữa', tone: 'emerald', highlightLetters: 'p', summary: 'Tách âm trước [p]: ˈmeɪ.pəl.', detail: '[m], [p], [l] đều thuộc nhóm phụ âm giữ nguyên cách viết phiên âm.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc + Huyền', tone: 'amber', highlightLetters: 'ˈmeɪ.pəl', summary: 'Đọc: mấy - pồl.', detail: 'Âm đầu nâng cao thêm dấu sắc (mấy), âm sau hạ thấp nhẹ nhàng (pồl).' },
    ],
  },
  coding: {
    word: 'coding',
    ipa: '/ˈkəʊ.dɪŋ/',
    meaning: 'viết mã, lập trình',
    source: 'curated',
    vietnameseReading: 'kấu - đìng',
    syllables: [
      { text: 'co', ipa: 'ˈkəʊ', vietTone: 'kấu', stress: 'primary' },
      { text: 'ding', ipa: 'dɪŋ', vietTone: 'đìng', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Xác định Trọng âm', tag: 'Đuôi [-ing]', tone: 'red', highlightLetters: 'ing', summary: 'Từ 2 âm tiết đuôi [-ing] → nhấn âm tiết 1.', detail: 'Trọng âm rơi vào âm tiết [co].' },
      { stepNumber: 2, title: 'Đọc Nguyên âm nhấn', tag: '[o] + 1 phụ âm + ing', tone: 'blue', highlightLetters: 'od', summary: 'Sau [o] chỉ có 1 phụ âm [d] + [-ing] → đọc /əʊ/.', detail: 'Tương tự driving (/aɪ/) và baking (/eɪ/): 1 phụ âm + ing kéo nguyên âm về âm đôi dài.' },
      { stepNumber: 3, title: 'Phụ âm [c] & [ng]', tag: 'Sơ đồ [c] · [ng]', tone: 'emerald', highlightLetters: 'c · ng', summary: '[c] + [o] → /k/; đuôi [-ing] → /ɪŋ/.', detail: 'Theo sơ đồ [c]: không đứng trước e/i/y/ia/io nên đọc /k/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc + Huyền', tone: 'amber', highlightLetters: 'ˈkəʊ.dɪŋ', summary: 'Đọc: kấu - đìng.', detail: 'Nhấn cao ở âm "kấu", hạ nhẹ đuôi "đìng".' },
    ],
  },
  nodding: {
    word: 'nodding',
    ipa: '/ˈnɒ.dɪŋ/',
    meaning: 'gật đầu',
    source: 'curated',
    vietnameseReading: 'nó - đìng',
    syllables: [
      { text: 'nod', ipa: 'ˈnɒ', vietTone: 'nó', stress: 'primary' },
      { text: 'ding', ipa: 'dɪŋ', vietTone: 'đìng', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Xác định Trọng âm', tag: 'Đuôi [-ing]', tone: 'red', highlightLetters: 'ing', summary: 'Từ 2 âm tiết đuôi [-ing] → nhấn âm tiết 1.', detail: 'Trọng âm đặt trước phụ âm [n].' },
      { stepNumber: 2, title: 'Đọc Nguyên âm nhấn', tag: '[o] + 2 phụ âm', tone: 'blue', highlightLetters: 'odd', summary: 'Sau [o] có 2 phụ âm [dd] → đọc ngắn /ɒ/.', detail: '2 phụ âm khóa âm tiết làm [o] không thể đọc /əʊ/ như coding.' },
      { stepNumber: 3, title: 'Phụ âm đôi [dd]', tag: 'Gộp phụ âm', tone: 'emerald', highlightLetters: 'dd · ng', summary: '[dd] gộp thành 1 âm /d/; [ng] → /ŋ/.', detail: 'Khi 2 phụ âm giống nhau đứng cạnh nhau, chỉ phát âm 1 lần.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc + Huyền', tone: 'amber', highlightLetters: 'ˈnɒ.dɪŋ', summary: 'Đọc: nó - đìng.', detail: 'Bật gọn âm "nó" rồi hạ giọng xuống "đìng".' },
    ],
  },
  additive: {
    word: 'additive',
    ipa: '/ˈæ.dɪ.tɪv/',
    meaning: 'chất phụ gia',
    source: 'curated',
    vietnameseReading: 'é - đì - tịv',
    syllables: [
      { text: 'ad', ipa: 'ˈæ', vietTone: 'é', stress: 'primary' },
      { text: 'di', ipa: 'dɪ', vietTone: 'đì', stress: 'unstressed' },
      { text: 'tive', ipa: 'tɪv', vietTone: 'tịv', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Đếm phụ âm trước [-ive]', tag: '1 phụ âm [t]', tone: 'red', highlightLetters: 't + ive', summary: 'Trước [-ive] chỉ có 1 phụ âm [t] → nhấn CÁCH 1 âm (âm 1).', detail: 'Quy luật đếm phụ âm: 1 phụ âm trước [-ive] đẩy trọng âm lùi về âm tiết đầu tiên [a].' },
      { stepNumber: 2, title: 'Đọc Nguyên âm nhấn [a]', tag: '[a] + 2 phụ âm dd', tone: 'blue', highlightLetters: 'add', summary: '[a] theo sau là [dd] → đọc /æ/.', detail: 'Âm "e bẹt" rõ và gọn.' },
      { stepNumber: 3, title: 'Âm không nhấn [i] & [-ive]', tag: 'Âm lướt /ɪ/', tone: 'emerald', highlightLetters: 'i · ive', summary: 'Cả [i] giữa từ và đuôi [-ive] đều đọc /ɪ/.', detail: 'Hậu tố [-ive] không nhấn luôn đọc /ɪv/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈæ.dɪ.tɪv', summary: 'Đọc: é - đì - tịv.', detail: 'Âm 1 cao rõ, 2 âm sau lướt xuống đều.' },
    ],
  },
  addictive: {
    word: 'addictive',
    ipa: '/əˈdɪk.tɪv/',
    meaning: 'gây nghiện',
    source: 'curated',
    vietnameseReading: 'ờ - đík - tịv',
    syllables: [
      { text: 'ad', ipa: 'ə', vietTone: 'ờ', stress: 'unstressed' },
      { text: 'dic', ipa: 'ˈdɪk', vietTone: 'đík', stress: 'primary' },
      { text: 'tive', ipa: 'tɪv', vietTone: 'tịv', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Đếm phụ âm trước [-ive]', tag: '2 phụ âm [ct]', tone: 'red', highlightLetters: 'ct + ive', summary: 'Trước [-ive] có 2 phụ âm [ct] → nhấn NGAY TRƯỚC [-ive] (âm 2)!', detail: 'Chỉ khác additive đúng 1 chữ [c], nhưng đủ để kéo trọng âm nhảy sang âm tiết thứ hai.' },
      { stepNumber: 2, title: 'Đọc Nguyên âm nhấn [i]', tag: '[i] + 2 phụ âm', tone: 'blue', highlightLetters: 'ict', summary: '[i] + [ct] → đọc ngắn /ɪ/.', detail: 'Tạo thành âm tiết nhấn ˈdɪk.' },
      { stepNumber: 3, title: 'Âm không nhấn [a] & [c]', tag: 'Schwa /ə/ & /k/', tone: 'emerald', highlightLetters: 'a · c', summary: '[a] không nhấn rút về /ə/; [c] trước [t] → /k/.', detail: 'Tách âm giữa [c] và [t] vì [ct] không phải nhóm phụ âm.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'əˈdɪk.tɪv', summary: 'Đọc: ờ - đík - tịv.', detail: 'Nhấn bật cao ngay giữa từ tạo nhịp điệu rất rõ.' },
    ],
  },
  delicious: {
    word: 'delicious',
    ipa: '/dɪˈlɪ.ʃəs/',
    meaning: 'ngon miệng',
    source: 'curated',
    vietnameseReading: 'đì - lí - shờs',
    syllables: [
      { text: 'de', ipa: 'dɪ', vietTone: 'đì', stress: 'unstressed' },
      { text: 'li', ipa: 'ˈlɪ', vietTone: 'lí', stress: 'primary' },
      { text: 'cious', ipa: 'ʃəs', vietTone: 'shờs', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-ious]', tag: 'Ngay trước [-ious]', tone: 'red', highlightLetters: 'ious', summary: 'Thấy [-ious] → đặt trọng âm NGAY TRƯỚC nó (vào âm [li]).', detail: 'Họ [ia, ie, io, iu, ious] luôn kéo trọng âm đứng sát phía trước.' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [i]', tag: '[i] trước [io]', tone: 'blue', highlightLetters: 'i', summary: '[i] đứng trước [io/ious] → LUÔN đọc ngắn /ɪ/.', detail: 'Đây là điểm khác biệt quan trọng của [i] so với [a, e, o].' },
      { stepNumber: 3, title: 'Sơ đồ [c] & "Sài Gòn City"', tag: '[c] + [io] → /ʃə/', tone: 'emerald', highlightLetters: 'ciou', summary: '[c] → /ʃ/; sau S-G-C-T nên [iou] gộp thành 1 âm /ə/.', detail: 'Âm đầu [de-] không nhấn đọc /dɪ/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'dɪˈlɪ.ʃəs', summary: 'Đọc: đì - lí - shờs.', detail: 'Không đọc "đi-li-xớt"! Hãy nhấn cao ở "lí" và chu môi "shờs".' },
    ],
  },
  family: {
    word: 'family',
    ipa: '/ˈfæ.mɪ.li/',
    meaning: 'gia đình',
    source: 'curated',
    vietnameseReading: 'phé - mì - lì',
    syllables: [
      { text: 'fa', ipa: 'ˈfæ', vietTone: 'phé', stress: 'primary' },
      { text: 'mi', ipa: 'mɪ', vietTone: 'mì', stress: 'unstressed' },
      { text: 'ly', ipa: 'li', vietTone: 'lì', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-y] từ 3 âm tiết', tag: 'Từ 3 âm đuôi [-y]', tone: 'red', highlightLetters: 'y', summary: 'Từ 3 âm tiết kết thúc bằng [-y] → nhấn âm 1.', detail: 'Trọng âm rơi vào âm tiết đầu [fa].' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [a]', tag: '[a] → /æ/', tone: 'blue', highlightLetters: 'a', summary: '[a] không thuộc nhóm +1pa+[e/ing/le/y/er] trực tiếp → đọc /æ/.', detail: 'Phát âm e bẹt rõ nét /ˈfæ/.' },
      { stepNumber: 3, title: 'Âm không nhấn [i] & [y]', tag: 'Đọc /ɪ/ · /i/', tone: 'emerald', highlightLetters: 'i · y', summary: '[i] và [y] không nhấn đọc nhẹ /ɪ/ và /i/.', detail: 'Tất cả phụ âm f, m, l giữ nguyên.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈfæ.mɪ.li', summary: 'Đọc: phé - mì - lì (không đọc "phe-mi-li").', detail: 'Âm đầu nhấn cao hẳn lên, 2 âm sau lướt nhẹ xuống.' },
    ],
  },
  usually: {
    word: 'usually',
    ipa: '/ˈjuː.ʒu.ə.li/',
    meaning: 'thường xuyên',
    source: 'curated',
    vietnameseReading: 'diú - giù - ờ - lì',
    syllables: [
      { text: 'u', ipa: 'ˈjuː', vietTone: 'diú', stress: 'primary' },
      { text: 'su', ipa: 'ʒu', vietTone: 'giù', stress: 'unstressed' },
      { text: 'al', ipa: 'ə', vietTone: 'ờ', stress: 'unstressed' },
      { text: 'ly', ipa: 'li', vietTone: 'lì', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Gốc từ usual + [-ly]', tag: 'Hậu tố [-ly]', tone: 'red', highlightLetters: 'u', summary: 'Hậu tố [-ly] không làm đổi trọng âm → nhấn âm 1.', detail: 'Trọng âm rơi ngay vào chữ [u] đầu từ.' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [u]', tag: '[u] + 1 phụ âm → /juː/', tone: 'blue', highlightLetters: 'u', summary: '[u] đứng đầu từ, sau là 1 phụ âm [s] → đọc /juː/.', detail: 'Luôn có âm lướt /j/ ở đầu.' },
      { stepNumber: 3, title: 'Sơ đồ phụ âm [s]', tag: 'Nguyên âm + [s] + [u]', tone: 'emerald', highlightLetters: 's', summary: 'Nguyên âm [u] + [s] + [u] → [s] biến thành /ʒ/!', detail: 'Chu môi rung cổ họng tạo âm /ʒ/, tuyệt đối không đọc /z/ hay /s/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈjuː.ʒu.ə.li', summary: 'Đọc: diú - giù - ờ - lì.', detail: 'Lướt nhanh 3 âm sau để nghe mượt mà tự nhiên.' },
    ],
  },
  together: {
    word: 'together',
    ipa: '/təˈge.ðə/',
    meaning: 'cùng nhau',
    source: 'curated',
    vietnameseReading: 'tờ - gé - đờ',
    syllables: [
      { text: 'to', ipa: 'tə', vietTone: 'tờ', stress: 'unstressed' },
      { text: 'ge', ipa: 'ˈge', vietTone: 'gé', stress: 'primary' },
      { text: 'ther', ipa: 'ðə', vietTone: 'đờ', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Xác định Trọng âm', tag: 'Âm tiết thứ 2', tone: 'red', highlightLetters: 'ge', summary: 'Tiền tố [to-] không nhấn → trọng âm rơi vào âm 2 [ge].', detail: 'Đặt dấu (\') ngay trước phụ âm [g].' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [e]', tag: '[e] → /e/', tone: 'blue', highlightLetters: 'e', summary: '[e] không thuộc nhánh /iː/ → đọc /e/.', detail: 'Ngoại lệ của [g]: together giữ âm cứng /g/ (giống get, begin, forget).' },
      { stepNumber: 3, title: 'Sơ đồ [th] & [er]', tag: 'Đuôi [-ther]', tone: 'emerald', highlightLetters: 'ther', summary: '[th] trong [-ther] đọc rung /ð/; [er] không nhấn → /ə/.', detail: 'Âm [o] ở đầu không nhấn cũng rút về /ə/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'təˈge.ðə', summary: 'Đọc: tờ - gé - đờ.', detail: 'Đặt nhẹ đầu lưỡi giữa hai răng cho âm /ð/ ở âm cuối.' },
    ],
  },
  creation: {
    word: 'creation',
    ipa: '/kriˈeɪ.ʃən/',
    meaning: 'sự sáng tạo',
    source: 'curated',
    vietnameseReading: 'krì - ấy - shờn',
    syllables: [
      { text: 'cre', ipa: 'kri', vietTone: 'krì', stress: 'unstressed' },
      { text: 'a', ipa: 'ˈeɪ', vietTone: 'ấy', stress: 'primary' },
      { text: 'tion', ipa: 'ʃən', vietTone: 'shờn', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-io]', tag: 'Ngay trước [-io]', tone: 'red', highlightLetters: 'io', summary: 'Thấy [-io] → trọng âm rơi ngay trước nó vào chữ [a].', detail: 'Trước [a] là nguyên âm [e] nên dấu (\') đứng ngay trước [a].' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [a]', tag: '[a] + 1 phụ âm + io', tone: 'blue', highlightLetters: 'at', summary: '[a] + 1 phụ âm [t] + [io] → đọc /eɪ/.', detail: 'Nhấn cao mượt mà thành âm "ấy".' },
      { stepNumber: 3, title: 'Sơ đồ [t] & "Sài Gòn City"', tag: '[t] + [io] → /ʃə/', tone: 'emerald', highlightLetters: 'tion', summary: '[t] → /ʃ/; sau S-G-C-T nên [io] thu gọn thành /ə/.', detail: '[c] + [r] giữ nguyên /k/, [e] không nhấn đọc /i/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'kriˈeɪ.ʃən', summary: 'Đọc: krì - ấy - shờn.', detail: 'Tách rõ 3 âm tiết theo nhịp thấp - cao - thấp.' },
    ],
  },
  important: {
    word: 'important',
    ipa: '/ɪmˈpɔː.tənt/',
    meaning: 'quan trọng',
    source: 'curated',
    vietnameseReading: 'ìm - pó - tờnt',
    syllables: [
      { text: 'im', ipa: 'ɪm', vietTone: 'ìm', stress: 'unstressed' },
      { text: 'por', ipa: 'ˈpɔː', vietTone: 'pó', stress: 'primary' },
      { text: 'tant', ipa: 'tənt', vietTone: 'tờnt', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Đếm phụ âm trước [-ant]', tag: '2 phụ âm [rt]', tone: 'red', highlightLetters: 'rt + ant', summary: 'Trước [-ant] có 2 phụ âm [rt] → nhấn ngay trước [-ant] (âm 2).', detail: 'Tách giữa [m] và [p] vì [mp] không phải nhóm phụ âm.' },
      { stepNumber: 2, title: 'Nguyên âm + R: [or]', tag: '[or] nhấn → /ɔː/', tone: 'blue', highlightLetters: 'or', summary: '[or] không đứng sau [w] → đọc /ɔː/ kéo dài.', detail: 'Tròn môi rõ âm /pɔː/.' },
      { stepNumber: 3, title: 'Âm không nhấn [i] & [a]', tag: '[i] → /ɪ/ · [a] → /ə/', tone: 'emerald', highlightLetters: 'i · a', summary: 'Đầu từ [im-] đọc /ɪm/; đuôi [-tant] đọc /tənt/.', detail: 'Phụ âm p, m, t, n giữ nguyên.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'ɪmˈpɔː.tənt', summary: 'Đọc: ìm - pó - tờnt.', detail: 'Âm giữa lên cao và dài, hai bên hạ thấp gọn gàng.' },
    ],
  },
  experience: {
    word: 'experience',
    ipa: '/ɪkˈspɪə.ri.əns/',
    meaning: 'kinh nghiệm',
    source: 'curated',
    vietnameseReading: 'ìk - spía - rì - ờns',
    syllables: [
      { text: 'ex', ipa: 'ɪk', vietTone: 'ìk', stress: 'unstressed' },
      { text: 'pe', ipa: 'ˈspɪə', vietTone: 'spía', stress: 'primary' },
      { text: 'ri', ipa: 'ri', vietTone: 'rì', stress: 'unstressed' },
      { text: 'ence', ipa: 'əns', vietTone: 'ờns', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-ien]', tag: 'Ngay trước [-ien]', tone: 'red', highlightLetters: 'ien', summary: 'Thấy [-ien] → trọng âm rơi ngay trước nó vào [er].', detail: 'Cụm [sp] là Nhóm phụ âm nên dấu (\') đặt trước cả cụm /ˈsp/.' },
      { stepNumber: 2, title: 'Nguyên âm [er] + [ie]', tag: '[er] + [ie] → /ɪə/', tone: 'blue', highlightLetters: 'erie', summary: '[er] đứng trước [ie] → đọc nguyên âm đôi /ɪə/.', detail: 'Không đọc /ɜː/ vì phía sau [r] là nguyên âm [i].' },
      { stepNumber: 3, title: 'Sơ đồ [x] & [c]', tag: '[x] → /ks/ · [c+e] → /s/', tone: 'emerald', highlightLetters: 'x · c', summary: '[x] trước trọng âm + sau nó là phụ âm [p] → /ks/; [c+e] → /s/.', detail: 'Sau [r] (không thuộc Sài Gòn City) nên [ie] tách thành /i.ə/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ɪkˈspɪə.ri.əns', summary: 'Đọc: ìk - spía - rì - ờns.', detail: 'Bật cụm spía rõ ràng, 2 âm cuối lướt rất nhẹ.' },
    ],
  },
  example: {
    word: 'example',
    ipa: '/ɪgˈzɑːm.pəl/',
    meaning: 'ví dụ',
    source: 'curated',
    vietnameseReading: 'ìg - zám - pồl',
    syllables: [
      { text: 'ex', ipa: 'ɪg', vietTone: 'ìg', stress: 'unstressed' },
      { text: 'am', ipa: 'ˈzɑːm', vietTone: 'zám', stress: 'primary' },
      { text: 'ple', ipa: 'pəl', vietTone: 'pồl', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Đếm phụ âm trước [-le]', tag: '2 phụ âm [mp]', tone: 'red', highlightLetters: 'mp + le', summary: 'Từ 3 âm đuôi [-le]: trước [-le] có 2 phụ âm [mp] → nhấn ngay trước (âm 2).', detail: 'Trọng âm rơi vào nguyên âm [a].' },
      { stepNumber: 2, title: 'Sơ đồ phụ âm [x]', tag: 'Trước trọng âm + giữa 2 nguyên âm', tone: 'blue', highlightLetters: 'x', summary: '[x] kẹp giữa [e] và [a] ngay trước trọng âm → đọc /gˈz/!', detail: 'Chữ /g/ khép âm đầu, chữ /z/ mở âm nhấn.' },
      { stepNumber: 3, title: 'Nguyên âm [a] & Đuôi [-le]', tag: 'Anh Anh /ɑː/ (Mỹ /æ/)', tone: 'emerald', highlightLetters: 'am · le', summary: 'Anh Anh đọc /ɑː/ (Anh Mỹ /æ/); [-le] đọc /əl/.', detail: '[e] ở âm đầu không nhấn → /ɪ/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'ɪgˈzɑːm.pəl', summary: 'Đọc: ìg - zám - pồl.', detail: 'Chú ý bật rung /z/ ở đầu âm tiết thứ hai!' },
    ],
  },
  community: {
    word: 'community',
    ipa: '/kəˈmjuː.nɪ.ti/',
    meaning: 'cộng đồng',
    source: 'curated',
    vietnameseReading: 'kờ - miú - nì - tì',
    syllables: [
      { text: 'com', ipa: 'kə', vietTone: 'kờ', stress: 'unstressed' },
      { text: 'mu', ipa: 'ˈmjuː', vietTone: 'miú', stress: 'primary' },
      { text: 'ni', ipa: 'nɪ', vietTone: 'nì', stress: 'unstressed' },
      { text: 'ty', ipa: 'ti', vietTone: 'tì', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-ty]', tag: 'Cách [-ty] 1 âm', tone: 'red', highlightLetters: 'ty', summary: 'Hậu tố [-ty] đẩy trọng âm lùi cách 1 âm tiết → vào [mu].', detail: 'Mọi từ kết thúc bằng [-ty] (facility, quality, community) đều theo quy luật này.' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [u]', tag: '[u] + 1 phụ âm → /juː/', tone: 'blue', highlightLetters: 'mu', summary: 'Sau [u] chỉ có 1 phụ âm [n] và trước là [m] → đọc /juː/.', detail: 'Không đứng sau r, l, tr, ch, j nên giữ nguyên âm lướt /j/.' },
      { stepNumber: 3, title: 'Âm không nhấn & [mm]', tag: 'Gộp [mm] → /m/', tone: 'emerald', highlightLetters: 'com · i · y', summary: '[com-] không nhấn → /kə/; [i, y] cuối đọc /ɪ, i/.', detail: '2 chữ [m] đọc gọn thành 1 âm /m/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'kəˈmjuː.nɪ.ti', summary: 'Đọc: kờ - miú - nì - tì.', detail: 'Kéo nhẹ âm miú ở cao độ cao nhất từ.' },
    ],
  },
  gymnastic: {
    word: 'gymnastic',
    ipa: '/dʒɪmˈnæs.tɪk/',
    meaning: 'thể dục dụng cụ',
    source: 'curated',
    vietnameseReading: 'gìm - nés - tịk',
    syllables: [
      { text: 'gym', ipa: 'dʒɪm', vietTone: 'gìm', stress: 'unstressed' },
      { text: 'nas', ipa: 'ˈnæs', vietTone: 'nés', stress: 'primary' },
      { text: 'tic', ipa: 'tɪk', vietTone: 'tịk', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-ic]', tag: 'Ngay trước [-ic]', tone: 'red', highlightLetters: 'ic', summary: 'Thấy [-ic] → đặt trọng âm NGAY TRƯỚC nó (vào [a]).', detail: 'electric, pacific, economic, gymnastic đều nhấn ngay trước [-ic].' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [a]', tag: '[a] + 2 phụ âm st', tone: 'blue', highlightLetters: 'ast', summary: '[a] theo sau là [st] → đọc /æ/.', detail: 'Đặt âm /ˈnæs/ sắc gọn.' },
      { stepNumber: 3, title: 'Sơ đồ [g] & [y]', tag: '[g+y] → /dʒ/ · [y] → /ɪ/', tone: 'emerald', highlightLetters: 'gy · c', summary: '[g] trước [y] đọc mềm /dʒ/; [y] giữa từ là nguyên âm /ɪ/; [c] cuối → /k/.', detail: 'Phối hợp trọn vẹn Bài 1 + Sơ đồ [g] + Sơ đồ [c]!' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'dʒɪmˈnæs.tɪk', summary: 'Đọc: gìm - nés - tịk.', detail: 'Hạ âm đầu, bật cao âm giữa.' },
    ],
  },
  departure: {
    word: 'departure',
    ipa: '/dɪˈpɑː.tʃə/',
    meaning: 'sự khởi hành',
    source: 'curated',
    vietnameseReading: 'đì - pá - chờ',
    syllables: [
      { text: 'de', ipa: 'dɪ', vietTone: 'đì', stress: 'unstressed' },
      { text: 'par', ipa: 'ˈpɑː', vietTone: 'pá', stress: 'primary' },
      { text: 'ture', ipa: 'tʃə', vietTone: 'chờ', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-ture]', tag: 'Trước [-ture] là phụ âm', tone: 'red', highlightLetters: 'r + ture', summary: 'Trước [-ture] có phụ âm [r] → nhấn ngay trước [-ture] (âm 2).', detail: 'Tiền tố [de-] ở âm đầu không nhấn đọc /dɪ/.' },
      { stepNumber: 2, title: 'Nguyên âm + R: [ar]', tag: '[ar] + phụ âm [t]', tone: 'blue', highlightLetters: 'art', summary: '[ar] + phụ âm [t] → đọc /ɑː/ sâu kéo dài.', detail: 'Khác với paring ([ar] + nguyên âm → /eə/).' },
      { stepNumber: 3, title: 'Sơ đồ [t] & Đuôi [-ture]', tag: '[t] + [u] không nhấn → /tʃ/', tone: 'emerald', highlightLetters: 'ture', summary: '[t] biến thành /tʃ/; [ur] không nhấn rút về /ə/.', detail: 'Tạo đuôi quen thuộc /tʃə/ (future, nature, departure).' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'dɪˈpɑː.tʃə', summary: 'Đọc: đì - pá - chờ.', detail: 'Mở miệng sâu ở âm pá rồi khép nhanh ở chờ.' },
    ],
  },
  engineer: {
    word: 'engineer',
    ipa: '/ˌen.dʒɪˈnɪə/',
    meaning: 'kỹ sư',
    source: 'curated',
    vietnameseReading: 'en - gì - nia—',
    syllables: [
      { text: 'en', ipa: 'ˌen', vietTone: 'en', stress: 'secondary' },
      { text: 'gi', ipa: 'dʒɪ', vietTone: 'gì', stress: 'unstressed' },
      { text: 'neer', ipa: 'ˈnɪə', vietTone: 'nia—', stress: 'primary', endStressNoSac: true },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-eer]', tag: 'Nhấn chính [-eer]', tone: 'red', highlightLetters: 'eer', summary: 'Đuôi [-eer] tự hút trọng âm chính rơi vào âm cuối!', detail: 'Trọng âm phụ (,) đặt cách trọng âm chính 1 âm tiết (vào âm đầu [en]).' },
      { stepNumber: 2, title: 'Nguyên âm đôi [eer]', tag: '[eer] → /ɪə/', tone: 'blue', highlightLetters: 'eer', summary: 'Cụm [eer] luôn đọc /ɪə/.', detail: 'Giống cheer /tʃɪə/, pioneer /ˌpaɪəˈnɪə/.' },
      { stepNumber: 3, title: 'Sơ đồ [g] + [i]', tag: '[g+i] → /dʒ/', tone: 'emerald', highlightLetters: 'gi', summary: '[g] đứng trước [i] đọc mềm /dʒ/; [i] không nhấn → /ɪ/.', detail: 'Tách giữa [n] và [g] vì [ng] ở ranh giới âm tiết tách thành /n.dʒ/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Ngang - Huyền - Kéo dài', tone: 'amber', highlightLetters: 'ˌen.dʒɪˈnɪə', summary: 'Đọc: en (ngang) - gì (huyền) - nia— (kéo dài, KHÔNG sắc).', detail: 'Áp dụng trọn vẹn Bài 7: trọng âm phụ đọc ngang, trọng âm cuối kéo dài không thêm dấu sắc!' },
    ],
  },
  prepare: {
    word: 'prepare',
    ipa: '/prɪˈpeə/',
    meaning: 'chuẩn bị',
    source: 'curated',
    vietnameseReading: 'prì - pe-ờ—',
    syllables: [
      { text: 'pre', ipa: 'prɪ', vietTone: 'prì', stress: 'unstressed' },
      { text: 'pare', ipa: 'ˈpeə', vietTone: 'pe-ờ—', stress: 'primary', endStressNoSac: true },
    ],
    steps: [
      { stepNumber: 1, title: 'Tiền tố [pre-]', tag: 'Nhấn âm 2', tone: 'red', highlightLetters: 'pre', summary: 'Động từ 2 âm tiết có tiền tố [pre-] → nhấn âm thứ 2.', detail: 'Âm đầu [pre-] không nhấn đọc lướt thành /prɪ/.' },
      { stepNumber: 2, title: 'Nguyên âm [ar] + [e]', tag: '[ar] + nguyên âm → /eə/', tone: 'blue', highlightLetters: 'are', summary: 'Sau [ar] là nguyên âm [e] → đọc /eə/.', detail: 'Không đọc /ɑː/ như parking.' },
      { stepNumber: 3, title: 'Nhóm phụ âm [pr]', tag: 'Giữ nguyên cụm', tone: 'emerald', highlightLetters: 'pr', summary: '[pr] thuộc Nhóm phụ âm nên đọc liền mạch /pr/.', detail: 'Chữ [e] cuối câm hoàn toàn.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Kéo dài', tone: 'amber', highlightLetters: 'prɪˈpeə', summary: 'Đọc: prì - pe-ờ— (kéo dài ngang, không dấu sắc).', detail: 'Trọng âm rơi ở âm cuối nên không thêm dấu sắc.' },
    ],
  },
  solution: {
    word: 'solution',
    ipa: '/səˈluː.ʃən/',
    meaning: 'giải pháp',
    source: 'curated',
    vietnameseReading: 'sờ - lú - shờn',
    syllables: [
      { text: 'so', ipa: 'sə', vietTone: 'sờ', stress: 'unstressed' },
      { text: 'lu', ipa: 'ˈluː', vietTone: 'lú', stress: 'primary' },
      { text: 'tion', ipa: 'ʃən', vietTone: 'shờn', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-io]', tag: 'Ngay trước [-io]', tone: 'red', highlightLetters: 'io', summary: 'Đuôi [-tion] kéo trọng âm ngay trước nó vào [lu].', detail: 'Âm đầu [so-] không nhấn rút về /sə/.' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [u]', tag: '[l] + [u] → /uː/', tone: 'blue', highlightLetters: 'lu', summary: '[u] đứng ngay sau [l] → đọc tròn môi /uː/ (không có /j/).', detail: 'Nhớ 5 phụ âm bỏ /j/: r, l, tr, ch, j.' },
      { stepNumber: 3, title: 'Mẹo "Sài Gòn City"', tag: '[t] + [io] → /ʃə/', tone: 'emerald', highlightLetters: 'tion', summary: '[t] → /ʃ/; sau chữ t nên [io] gộp gọn thành /ə/.', detail: 'Cả cụm [-tion] luôn đọc /ʃən/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'səˈluː.ʃən', summary: 'Đọc: sờ - lú - shờn.', detail: 'Kéo rõ âm /uː/ ở giữa từ.' },
    ],
  },
  available: {
    word: 'available',
    ipa: '/əˈveɪ.lə.bəl/',
    meaning: 'có sẵn',
    source: 'curated',
    vietnameseReading: 'ờ - vấy - lờ - bồl',
    syllables: [
      { text: 'a', ipa: 'ə', vietTone: 'ờ', stress: 'unstressed' },
      { text: 'vai', ipa: 'ˈveɪ', vietTone: 'vấy', stress: 'primary' },
      { text: 'la', ipa: 'lə', vietTone: 'lờ', stress: 'unstressed' },
      { text: 'ble', ipa: 'bəl', vietTone: 'bồl', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [ai]', tag: 'Nhấn chính [ai]', tone: 'red', highlightLetters: 'ai', summary: 'Cụm [ai] tự hút trọng âm rơi thẳng vào chính nó!', detail: 'Giống container, explain, remain.' },
      { stepNumber: 2, title: 'Nguyên âm [ai]', tag: '[ai] → /eɪ/', tone: 'blue', highlightLetters: 'ai', summary: '[ai] nhấn trọng âm luôn đọc /eɪ/.', detail: 'Phát âm cao rõ thành "vấy".' },
      { stepNumber: 3, title: 'Âm không nhấn [a] & [-ble]', tag: 'Thu về /ə/', tone: 'emerald', highlightLetters: 'a · ble', summary: 'Hai chữ [a] không nhấn đều đọc /ə/; [-ble] đọc /bəl/.', detail: 'Phụ âm v, l, b giữ nguyên.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'əˈveɪ.lə.bəl', summary: 'Đọc: ờ - vấy - lờ - bồl.', detail: 'Bốn âm tiết nghe cực mượt khi lướt đúng 3 âm schwa.' },
    ],
  },
  positive: {
    word: 'positive',
    ipa: '/ˈpɒ.zɪ.tɪv/',
    meaning: 'tích cực',
    source: 'curated',
    vietnameseReading: 'pó - zì - tịv',
    syllables: [
      { text: 'po', ipa: 'ˈpɒ', vietTone: 'pó', stress: 'primary' },
      { text: 'si', ipa: 'zɪ', vietTone: 'zì', stress: 'unstressed' },
      { text: 'tive', ipa: 'tɪv', vietTone: 'tịv', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Đếm phụ âm trước [-ive]', tag: '1 phụ âm [t]', tone: 'red', highlightLetters: 't + ive', summary: 'Trước [-ive] có 1 phụ âm [t] → nhấn cách 1 âm (âm 1).', detail: 'Trọng âm rơi vào âm tiết đầu [po].' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [o]', tag: '[o] → /ɒ/', tone: 'blue', highlightLetters: 'o', summary: '[o] không thuộc nhánh mở /əʊ/ → đọc gọn /ɒ/.', detail: 'Tương tự hospital, monitor.' },
      { stepNumber: 3, title: 'Sơ đồ phụ âm [s]', tag: '[s] giữa 2 nguyên âm → /z/', tone: 'emerald', highlightLetters: 's', summary: '[s] đứng giữa [o] và [i] → đọc rung thành /z/!', detail: 'Đuôi [-ive] không nhấn đọc /ɪv/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈpɒ.zɪ.tɪv', summary: 'Đọc: pó - zì - tịv.', detail: 'Không đọc "po-si-típ"! Hãy rung chữ /z/ ở giữa.' },
    ],
  },
  official: {
    word: 'official',
    ipa: '/əˈfɪ.ʃəl/',
    meaning: 'chính thức',
    source: 'curated',
    vietnameseReading: 'ờ - phí - shồl',
    syllables: [
      { text: 'of', ipa: 'ə', vietTone: 'ờ', stress: 'unstressed' },
      { text: 'fi', ipa: 'ˈfɪ', vietTone: 'phí', stress: 'primary' },
      { text: 'cial', ipa: 'ʃəl', vietTone: 'shồl', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-ia]', tag: 'Ngay trước [-ia]', tone: 'red', highlightLetters: 'ia', summary: 'Thấy [-ia] → đặt trọng âm ngay trước nó (vào [fi]).', detail: 'Âm [of-] đầu từ không nhấn rút về /ə/.' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [i]', tag: '[i] trước [ia]', tone: 'blue', highlightLetters: 'i', summary: '[i] trước [ia] luôn đọc ngắn /ɪ/.', detail: 'Giống edition, delicious, efficient.' },
      { stepNumber: 3, title: 'Sơ đồ [c] & "Sài Gòn City"', tag: '[c] + [ia] → /ʃə/', tone: 'emerald', highlightLetters: 'cial', summary: '[c] → /ʃ/; sau S-G-C-T nên [ia] gộp thành 1 âm /ə/.', detail: '2 chữ [ff] gộp thành 1 âm /f/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Sắc - Huyền', tone: 'amber', highlightLetters: 'əˈfɪ.ʃəl', summary: 'Đọc: ờ - phí - shồl.', detail: 'Chu môi rõ ở âm cuối shồl.' },
    ],
  },
  circular: {
    word: 'circular',
    ipa: '/ˈsɜː.kjʊ.lə/',
    meaning: 'hình tròn',
    source: 'curated',
    vietnameseReading: 'sớ - kiù - lờ',
    syllables: [
      { text: 'cir', ipa: 'ˈsɜː', vietTone: 'sớ', stress: 'primary' },
      { text: 'cu', ipa: 'kjʊ', vietTone: 'kiù', stress: 'unstressed' },
      { text: 'lar', ipa: 'lə', vietTone: 'lờ', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-ula]', tag: 'Ngay trước [-ula]', tone: 'red', highlightLetters: 'ula', summary: 'Đuôi [-ula] đặt trọng âm ngay trước nó (vào [cir]).', detail: 'Giống singular, popular, regular.' },
      { stepNumber: 2, title: 'Nguyên âm + R: [ir]', tag: '[ir] + phụ âm [c]', tone: 'blue', highlightLetters: 'irc', summary: '[ir] + phụ âm → đọc âm "ơ" kéo dài /ɜː/.', detail: 'Giống confirm, thirty.' },
      { stepNumber: 3, title: 'Hai chữ [c] & Âm lướt', tag: '[c+i] → /s/ · [c+u] → /k/', tone: 'emerald', highlightLetters: 'c · u · ar', summary: 'Chữ c1 trước i → /s/; chữ c2 trước u → /k/; [u]+1pa → /jʊ/; [ar] không nhấn → /ə/.', detail: 'Một từ hội tụ đủ cả sơ đồ [c], [ir], [u] và [ar] không nhấn!' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈsɜː.kjʊ.lə', summary: 'Đọc: sớ - kiù - lờ.', detail: 'Kéo dài âm sớ ở đầu từ.' },
    ],
  },
  converse: {
    word: 'converse',
    ipa: '/kənˈvɜːs/',
    meaning: 'trò chuyện',
    source: 'curated',
    vietnameseReading: 'kờn - vơ—s',
    syllables: [
      { text: 'con', ipa: 'kən', vietTone: 'kờn', stress: 'unstressed' },
      { text: 'verse', ipa: 'ˈvɜːs', vietTone: 'vơ—s', stress: 'primary', endStressNoSac: true },
    ],
    steps: [
      { stepNumber: 1, title: 'Tiền tố [con-]', tag: 'Nhấn âm 2', tone: 'red', highlightLetters: 'con', summary: 'Động từ 2 âm tiết có tiền tố [con-] → nhấn âm tiết 2.', detail: 'Tương tự confirm, compete, conserve.' },
      { stepNumber: 2, title: 'Nguyên âm + R: [er]', tag: '[er] + phụ âm [s]', tone: 'blue', highlightLetters: 'ers', summary: '[er] + phụ âm → đọc /ɜː/ kéo dài.', detail: 'Chữ [e] cuối câm hoàn toàn.' },
      { stepNumber: 3, title: 'Âm không nhấn [con-]', tag: '[c] → /k/ · [o] → /ə/', tone: 'emerald', highlightLetters: 'con', summary: 'Tiền tố [con-] không nhấn luôn đọc nhẹ /kən/.', detail: '[s] sau phụ âm [r] đọc vô thanh /s/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Huyền - Kéo dài', tone: 'amber', highlightLetters: 'kənˈvɜːs', summary: 'Đọc: kờn - vơ—s (kéo dài ngang, không thêm dấu sắc).', detail: 'Trọng âm rơi ở âm tiết cuối cùng của từ.' },
    ],
  },
  library: {
    word: 'library',
    ipa: '/ˈlaɪ.brə.ri/',
    meaning: 'thư viện',
    source: 'curated',
    vietnameseReading: 'lái - brờ - rì',
    syllables: [
      { text: 'li', ipa: 'ˈlaɪ', vietTone: 'lái', stress: 'primary' },
      { text: 'bra', ipa: 'brə', vietTone: 'brờ', stress: 'unstressed' },
      { text: 'ry', ipa: 'ri', vietTone: 'rì', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-y] 3 âm tiết', tag: 'Từ 3 âm đuôi [-y]', tone: 'red', highlightLetters: 'y', summary: 'Từ 3 âm tiết kết thúc bằng [-y] → nhấn âm tiết đầu.', detail: 'Trọng âm rơi vào âm tiết [li].' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [i]', tag: '[i] + [br] → /aɪ/', tone: 'blue', highlightLetters: 'ibr', summary: '[i] đứng trước cụm [br, cr, dr, pr] → đọc /aɪ/!', detail: 'Giống hybrid, hydro, migrate.' },
      { stepNumber: 3, title: 'Nhóm phụ âm [br] & Âm lướt', tag: '[br] đi liền nhau', tone: 'emerald', highlightLetters: 'br · a · y', summary: '[br] thuộc Nhóm phụ âm nên tách trước [br]; [a] không nhấn → /ə/.', detail: 'Chữ [y] cuối từ đọc /i/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈlaɪ.brə.ri', summary: 'Đọc: lái - brờ - rì.', detail: 'Tách rõ cụm brờ ở giữa từ.' },
    ],
  },
  hospital: {
    word: 'hospital',
    ipa: '/ˈhɒs.pɪ.təl/',
    meaning: 'bệnh viện',
    source: 'curated',
    vietnameseReading: 'hós - pì - tồl',
    syllables: [
      { text: 'hos', ipa: 'ˈhɒs', vietTone: 'hós', stress: 'primary' },
      { text: 'pi', ipa: 'pɪ', vietTone: 'pì', stress: 'unstressed' },
      { text: 'tal', ipa: 'təl', vietTone: 'tồl', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Đếm phụ âm trước [-al]', tag: '1 phụ âm [t]', tone: 'red', highlightLetters: 't + al', summary: 'Trước [-al] có 1 phụ âm [t] → nhấn cách 1 âm (âm 1).', detail: 'Khác parental (2 phụ âm nt → nhấn ngay trước).' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [o]', tag: '[o] + 2 phụ âm sp', tone: 'blue', highlightLetters: 'osp', summary: '[o] theo sau là [sp] → đọc gọn /ɒ/.', detail: 'Âm o ngắn dứt khoát.' },
      { stepNumber: 3, title: 'Âm không nhấn [i] & [-al]', tag: '[i] → /ɪ/ · [a] → /ə/', tone: 'emerald', highlightLetters: 'i · al', summary: '[i] giữa đọc /ɪ/; đuôi [-al] không nhấn đọc /əl/.', detail: 'Tất cả phụ âm h, s, p, t, l giữ nguyên.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈhɒs.pɪ.təl', summary: 'Đọc: hós - pì - tồl.', detail: 'Âm đầu lên cao rõ, hai âm sau lướt nhẹ.' },
    ],
  },
  elevate: {
    word: 'elevate',
    ipa: '/ˈe.lɪ.veɪt/',
    meaning: 'nâng lên, đề cao',
    source: 'curated',
    vietnameseReading: 'é - lì - vềyt',
    syllables: [
      { text: 'e', ipa: 'ˈe', vietTone: 'é', stress: 'primary' },
      { text: 'le', ipa: 'lɪ', vietTone: 'lì', stress: 'unstressed' },
      { text: 'vate', ipa: 'veɪt', vietTone: 'vềyt', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-ate]', tag: 'Cách [-ate] 1 âm', tone: 'red', highlightLetters: 'ate', summary: 'Hậu tố [-ate] luôn đẩy trọng âm cách nó 1 âm tiết → âm 1.', detail: 'Giống cultivate, coordinate, negotiate.' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [e]', tag: '[e] → /e/', tone: 'blue', highlightLetters: 'e', summary: '[e] nhấn trọng âm (ngoài nhánh /iː/) → đọc /e/.', detail: 'Bật gọn âm é.' },
      { stepNumber: 3, title: 'Đuôi [-ate] là Động từ', tag: 'Động từ → /eɪt/', tone: 'emerald', highlightLetters: 'ate', summary: 'Động từ đuôi [-ate] giữ âm /eɪt/ (nếu là Danh/Tính từ sẽ đọc /ət/).', detail: 'Âm [e] ở giữa không nhấn đọc /ɪ/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈe.lɪ.veɪt', summary: 'Đọc: é - lì - vềyt.', detail: 'Đừng nhấn nhầm vào đuôi -vate nhé!' },
    ],
  },
  architect: {
    word: 'architect',
    ipa: '/ˈɑː.kɪ.tekt/',
    meaning: 'kiến trúc sư',
    source: 'curated',
    vietnameseReading: 'á - kì - tèkt',
    syllables: [
      { text: 'ar', ipa: 'ˈɑː', vietTone: 'á', stress: 'primary' },
      { text: 'chi', ipa: 'kɪ', vietTone: 'kì', stress: 'unstressed' },
      { text: 'tect', ipa: 'tekt', vietTone: 'tèkt', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Xác định Trọng âm', tag: 'Âm tiết thứ 1', tone: 'red', highlightLetters: 'ar', summary: 'Danh từ 3 âm tiết gốc Hy Lạp [arch-] nhấn ở âm đầu tiên.', detail: 'Trọng âm rơi ngay vào cụm [ar].' },
      { stepNumber: 2, title: 'Nguyên âm + R: [ar]', tag: '[ar] + phụ âm [ch]', tone: 'blue', highlightLetters: 'arch', summary: '[ar] đứng trước phụ âm → đọc /ɑː/ sâu dài.', detail: 'Giống parking, departure.' },
      { stepNumber: 3, title: 'Sơ đồ [ch] gốc Hy Lạp & [ec]', tag: '[arch] → /k/ · [ec] → /e/', tone: 'emerald', highlightLetters: 'ch · ec', summary: '[ch] trong cụm [arch-] gốc Hy Lạp đọc /k/ (không đọc /tʃ/)!; [ec] không nhấn giữ /e/.', detail: 'Bài 12: các cụm [ec, ep, ex] không nhấn vẫn giữ nguyên âm /e/.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈɑː.kɪ.tekt', summary: 'Đọc: á - kì - tèkt.', detail: 'Phát rõ âm /k/ ở âm giữa và cụm /kt/ cuối từ.' },
    ],
  },
  robot: {
    word: 'robot',
    ipa: '/ˈrəʊ.bət/',
    meaning: 'người máy (Trang 20 — không đọc là "rô bốt")',
    source: 'curated',
    vietnameseReading: 'rấu - bợt',
    syllables: [
      { text: 'ro', ipa: 'ˈrəʊ', vietTone: 'rấu', stress: 'primary' },
      { text: 'bot', ipa: 'bət', vietTone: 'bợt', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Xác định Trọng âm', tag: 'Danh từ 2 âm tiết', tone: 'red', highlightLetters: 'ro', summary: 'Trọng âm chính rơi vào âm tiết đầu tiên [ro].', detail: 'Đặt dấu trọng âm (\') ngay trước phụ âm [r].' },
      { stepNumber: 2, title: 'Chữ [o] ĐẦU TIÊN (nhấn)', tag: '[o] + 1 phụ âm → /əʊ/', tone: 'blue', highlightLetters: 'o (1)', summary: 'Chữ [o] đầu mang trọng âm đọc thành nguyên âm đôi /əʊ/.', detail: 'Không đọc là "ô" kiểu Việt hóa!' },
      { stepNumber: 3, title: 'Chữ [o] THỨ HAI (không nhấn)', tag: '[o] không nhấn → /ə/', tone: 'emerald', highlightLetters: 'o (2)', summary: 'Chữ [o] thứ hai không nhấn rút gọn về âm lướt /ə/ ("ờ").', detail: 'Cùng là chữ [o] nhưng mặt chữ khác hoàn toàn phiên âm (Trang 20).' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc + Huyền', tone: 'amber', highlightLetters: 'ˈrəʊ.bət', summary: 'Đọc chuẩn: rấu - bợt (tuyệt đối không đọc "rô bốt").', detail: 'Âm đầu cao thêm dấu sắc, âm cuối hạ nhẹ dấu huyền.' },
    ],
  },
  elephant: {
    word: 'elephant',
    ipa: '/ˈe.lɪ.fənt/',
    meaning: 'con voi (Trang 17 & 19)',
    source: 'curated',
    vietnameseReading: 'é - lì - phờnt',
    syllables: [
      { text: 'e', ipa: 'ˈe', vietTone: 'é', stress: 'primary' },
      { text: 'le', ipa: 'lɪ', vietTone: 'lì', stress: 'unstressed' },
      { text: 'phant', ipa: 'fənt', vietTone: 'phờnt', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Đếm phụ âm trước [-ant]', tag: '1 âm phụ âm [ph]', tone: 'red', highlightLetters: 'ph + ant', summary: 'Trước [-ant] là tổ hợp [ph] (/f/ = 1 phụ âm) → nhấn cách 1 âm (âm 1).', detail: 'Không có phụ âm trước [e] nên dấu (\') đặt ngay trước [e].' },
      { stepNumber: 2, title: 'Nguyên âm nhấn [e]', tag: '[e] → /e/', tone: 'blue', highlightLetters: 'e', summary: '[e] nhấn trọng âm đọc gọn /e/.', detail: 'Bật cao rõ thành "é".' },
      { stepNumber: 3, title: 'Âm lướt [le] & [phant]', tag: '[ph] → /f/ · [a] → /ə/', tone: 'emerald', highlightLetters: 'le · phant', summary: '[le] không nhấn đọc /lɪ/; [ph] đọc /f/; [a] không nhấn → /ə/.', detail: 'Trang 19: Tiếng Anh chữ viết khác hoàn toàn cách phát âm.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈe.lɪ.fənt', summary: 'Đọc chuẩn: é - lì - phờnt.', detail: 'Âm đầu lên cao dấu sắc, hai âm sau lướt xuống dấu huyền.' },
    ],
  },
  dynamite: {
    word: 'dynamite',
    ipa: '/ˈdaɪ.nə.maɪt/',
    meaning: 'thuốc nổ (Trang 17 — chữ [y] ở giữa từ)',
    source: 'curated',
    vietnameseReading: 'đái - nờ - màit',
    syllables: [
      { text: 'dy', ipa: 'ˈdaɪ', vietTone: 'đái', stress: 'primary' },
      { text: 'na', ipa: 'nə', vietTone: 'nờ', stress: 'unstressed' },
      { text: 'mite', ipa: 'maɪt', vietTone: 'màit', stress: 'unstressed' },
    ],
    steps: [
      { stepNumber: 1, title: 'Dấu hiệu [-ite]', tag: 'Cách [-ite] 1 âm', tone: 'red', highlightLetters: 'ite', summary: 'Đuôi [-ite] đẩy trọng âm cách nó 1 âm tiết → vào âm 1 [dy].', detail: 'Giống satellite, hydrophyte.' },
      { stepNumber: 2, title: 'Chữ [y] đặc biệt ở GIỮA từ', tag: '[y] là Nguyên âm → /aɪ/', tone: 'blue', highlightLetters: 'y', summary: 'Trang 17: [y] đứng ở giữa từ là NGUYÊN ÂM, ở đây đọc /aɪ/.', detail: 'Không phải phụ âm /j/ như yes, yellow.' },
      { stepNumber: 3, title: 'Âm không nhấn [a] & [-mite]', tag: '[a] → /ə/ · [i+1pa+e] → /aɪ/', tone: 'emerald', highlightLetters: 'a · ite', summary: '[a] giữa từ rút về /ə/; đuôi [-ite] giữ nguyên âm đôi /aɪt/.', detail: 'Chữ [e] cuối câm hoàn toàn.' },
      { stepNumber: 4, title: 'Ghép Dấu Tiếng Việt', tag: 'Sắc - Huyền - Huyền', tone: 'amber', highlightLetters: 'ˈdaɪ.nə.maɪt', summary: 'Đọc chuẩn: đái - nờ - màit.', detail: 'Nhấn cao mạnh ở âm đầu "đái".' },
    ],
  },
};

export const PRESET_DECODER_WORDS = Object.keys(CURATED_ANALYSES);

function splitHeuristicSyllables(clean: string): string[] {
  const matches = clean.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))*/gi);
  if (!matches || matches.length === 0) return [clean];
  if (matches.length > 1 && /^[^aeiouy]*e$/i.test(matches[matches.length - 1]) && !/le$/i.test(clean)) {
    const last = matches.pop()!;
    matches[matches.length - 1] += last;
  }
  return matches;
}

export function analyzeEnglishWord(rawInput: string): WordAnalysis {
  const clean = rawInput.trim().toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) {
    return CURATED_ANALYSES.apple;
  }

  if (CURATED_ANALYSES[clean]) {
    return CURATED_ANALYSES[clean];
  }

  const rawSyllables = splitHeuristicSyllables(clean);
  const count = rawSyllables.length;

  // Step 1: Stress Detection based on book rules
  let stressIndex = 0;
  let stressTag = 'Quy tắc cơ bản';
  let stressHighlight = clean.slice(0, Math.min(3, clean.length));
  let stressSummary = 'Từ 1 âm tiết không cần dấu trọng âm.';
  let stressDetail = 'Đọc rõ nguyên âm chính và bật phụ âm cuối.';

  if (count >= 2) {
    const endSelf = clean.match(/(eer|ee|oo|ai|ay|oa|au|aw|ange)$/);
    const endImmediate = clean.match(/(tion|sion|cial|tial|cious|tious|ia|ie|ien|io|iu|ic|sive|ish|ula|val|sal)$/);
    const endSkip1 = clean.match(/(ate|ator|ity|ty|ise|ize|yse|ute|ude|ite|yte|fy|my)$/);
    const endCountCons = clean.match(/([a-z]{1,2})(ive|ant|ance|ent|ence|al|ous|ary|ory)$/);
    const prefix2 = clean.match(/^(re|de|en|be|ex|con|com|in|im|di|dis|pro|pre|su|a)/);

    if (endSelf) {
      stressIndex = count - 1;
      stressTag = `Hút trọng âm [${endSelf[1]}]`;
      stressHighlight = endSelf[1];
      stressSummary = `Cụm [${endSelf[1]}] hút trọng âm chính rơi thẳng vào chính nó (âm ${stressIndex + 1}).`;
      stressDetail = 'Theo sách, các cụm nguyên âm đôi mạnh (ee, eer, ai, ay, oa, au, aw, ange) thường mang trọng âm chính.';
    } else if (endImmediate) {
      stressIndex = Math.max(0, count - 2);
      stressTag = `Trước dấu hiệu [-${endImmediate[1]}]`;
      stressHighlight = endImmediate[1];
      stressSummary = `Đuôi [-${endImmediate[1]}] đặt trọng âm NGAY TRƯỚC nó (âm tiết ${stressIndex + 1}).`;
      stressDetail = 'Nhóm dấu hiệu mạnh nhất trong sách: [ia, ie, io, iu, ious, ic, sive, ish, ula, val, sal].';
    } else if (endSkip1 && count >= 3) {
      stressIndex = Math.max(0, count - 3);
      stressTag = `Cách [-${endSkip1[1]}] 1 âm`;
      stressHighlight = endSkip1[1];
      stressSummary = `Đuôi [-${endSkip1[1]}] đẩy trọng âm cách nó 1 âm tiết (âm tiết ${stressIndex + 1}).`;
      stressDetail = 'Bỏ qua 1 âm tiết kề đuôi, đặt dấu trọng âm (\') ở âm thứ 3 từ cuối lên.';
    } else if (endCountCons && count >= 3) {
      const before = endCountCons[1];
      const consonantsBefore = before.replace(/[aeiouy]/g, '').length;
      if (consonantsBefore >= 2) {
        stressIndex = Math.max(0, count - 2);
        stressTag = `2 phụ âm trước [-${endCountCons[2]}]`;
        stressHighlight = `${before} + ${endCountCons[2]}`;
        stressSummary = `Trước [-${endCountCons[2]}] có 2 phụ âm → nhấn NGAY TRƯỚC hậu tố (âm ${stressIndex + 1}).`;
        stressDetail = 'Áp dụng quy tắc đếm phụ âm (giống addictive, parental, enormous).';
      } else {
        stressIndex = Math.max(0, count - 3);
        stressTag = `1 phụ âm trước [-${endCountCons[2]}]`;
        stressHighlight = `${before} + ${endCountCons[2]}`;
        stressSummary = `Trước [-${endCountCons[2]}] có 1 phụ âm → nhấn CÁCH 1 âm (âm ${stressIndex + 1}).`;
        stressDetail = 'Áp dụng quy tắc đếm phụ âm (giống additive, positive, hospital).';
      }
    } else if (count === 3 && clean.endsWith('y')) {
      stressIndex = 0;
      stressTag = 'Từ 3 âm đuôi [-y]';
      stressHighlight = 'y';
      stressSummary = 'Từ 3 âm tiết tận cùng bằng [-y] → nhấn âm tiết 1.';
      stressDetail = 'Giống family, library, warranty, novelty.';
    } else if (count === 2 && /(le|ing|y|ey|er|et|ge|al|il|x)$/.test(clean)) {
      stressIndex = 0;
      stressTag = 'Từ 2 âm tiết nhấn âm 1';
      stressHighlight = rawSyllables[0];
      stressSummary = 'Từ 2 âm tiết kết thúc bằng đuôi quen thuộc → nhấn âm tiết 1.';
      stressDetail = 'Giống apple, maple, coding, baker, budget.';
    } else if (prefix2 && count >= 2) {
      stressIndex = 1;
      stressTag = `Tiền tố [${prefix2[1]}-]`;
      stressHighlight = prefix2[1];
      stressSummary = `Có tiền tố [${prefix2[1]}-] ở đầu từ → ưu tiên nhấn âm tiết thứ 2.`;
      stressDetail = 'Các tiền tố phổ biến (re-, de-, en-, con-, ex-, pro-...) thường không nhận trọng âm.';
    } else {
      stressIndex = 0;
      stressTag = 'Ưu tiên âm tiết 1';
      stressHighlight = rawSyllables[0];
      stressSummary = `Tách thành ${count} âm tiết, dự đoán trọng âm ở âm tiết 1.`;
      stressDetail = 'Bấm nút Nghe Phát Âm bên trên để kiểm chứng trực tiếp bằng giọng chuẩn!';
    }
  }

  // Step 2: Analyze stressed vowel / vowel+R
  const stressedChunk = rawSyllables[stressIndex] || clean;
  const rMatch = stressedChunk.match(/(ar|er|ir|or|ur)/);
  let vowelTag = 'Nguyên âm chính';
  let vowelHighlight = stressedChunk;
  let vowelSummary = '';
  let vowelDetail = '';

  if (rMatch) {
    const vr = rMatch[1];
    const afterR = clean.slice(clean.indexOf(vr) + 2, clean.indexOf(vr) + 3);
    const isNextVowel = /[aeiouy]/.test(afterR);
    vowelTag = `Nguyên âm + R [${vr}]`;
    vowelHighlight = vr;
    if (vr === 'ar') {
      vowelSummary = clean.includes('war')
        ? '[w] + [ar] → đọc /ɔː/.'
        : isNextVowel
        ? '[ar] + nguyên âm → đọc /eə/ (giống paring, various).'
        : '[ar] + phụ âm → đọc /ɑː/ (giống parking, departure).';
    } else if (vr === 'er') {
      vowelSummary = isNextVowel
        ? '[er] + nguyên âm → thường đọc /ɪə/ (experience) hoặc /e/.'
        : '[er] + phụ âm → đọc /ɜː/ (giống converse, commercial).';
    } else if (vr === 'ir') {
      vowelSummary = isNextVowel
        ? '[ir] + nguyên âm → đọc /aɪə/ (giống require).'
        : '[ir] + phụ âm → đọc /ɜː/ (giống circular, confirm).';
    } else if (vr === 'or') {
      vowelSummary = clean.includes('wor')
        ? '[w] + [or] → đọc /ɜː/ (giống work, world).'
        : '[or] nhấn trọng âm → đọc /ɔː/ (giống important, explore).';
    } else {
      vowelSummary = isNextVowel
        ? '[ur] + nguyên âm → đọc /jʊə/ (giống curious).'
        : '[ur] + phụ âm → đọc /ɜː/ (giống burgle, returning).';
    }
    vowelDetail = 'Nhóm Nguyên âm + [R] luôn làm biến đổi hoàn toàn cách đọc của nguyên âm đứng trước nó.';
  } else {
    const vMatch = stressedChunk.match(/(ai|ay|ea|ee|oa|ou|au|aw|oi|oy|[aeiouy])/);
    const v = vMatch ? vMatch[1] : 'a';
    vowelTag = `Nguyên âm [${v}]`;
    vowelHighlight = v;
    if (v === 'ai' || v === 'ay') vowelSummary = `[${v}] đọc thành nguyên âm đôi /eɪ/.`;
    else if (v === 'ee') vowelSummary = '[ee] đọc kéo dài /iː/.';
    else if (v === 'oa') vowelSummary = '[oa] đọc thành nguyên âm đôi /əʊ/.';
    else if (v === 'au' || v === 'aw') vowelSummary = `[${v}] đọc âm "o" dài /ɔː/.`;
    else if (v === 'oi' || v === 'oy') vowelSummary = `[${v}] đọc thành /ɔɪ/.`;
    else if (v === 'ou') vowelSummary = '[ou] quy luật chung đọc /aʊ/ (lưu ý nhóm /ʌ/ như country, enough).';
    else if (v === 'ea') vowelSummary = '[ea] đa phần đọc /iː/ (clean), một nhóm nhỏ đọc /e/ (pleasant, bread).';
    else {
      const idxInWord = clean.indexOf(v);
      const after = clean.slice(idxInWord + 1);
      const openPattern = /^[^aeiouyr](e$|ing|le|ia|ie|io|iu|y|er)/.test(after);
      if (v === 'a') {
        vowelSummary = openPattern ? '[a] + 1 phụ âm + đuôi mở → đọc /eɪ/ (như maple, baking).' : '[a] rơi vào âm tiết đóng → đọc /æ/ (như apple, gymnastic).';
      } else if (v === 'e') {
        vowelSummary = openPattern ? '[e] + 1 phụ âm + đuôi mở → đọc /iː/ (như deletion).' : '[e] rơi vào nhóm còn lại → đọc /e/ (như elevate, electric).';
      } else if (v === 'i' || v === 'y') {
        vowelSummary = openPattern ? `[${v}] + 1 phụ âm + đuôi mở → đọc /aɪ/ (như driving).` : `[${v}] đọc ngắn /ɪ/ (như drinking, official).`;
      } else if (v === 'o') {
        vowelSummary = openPattern ? '[o] + 1 phụ âm + đuôi mở → đọc /əʊ/ (như coding, emotion).' : '[o] rơi vào nhóm còn lại → đọc /ɒ/ (như nodding, hospital).';
      } else {
        vowelSummary = openPattern ? '[u] âm tiết mở → /juː/ (hoặc /uː/ sau r, l, tr, ch, j).' : '[u] + ≥ 2 phụ âm → đọc /ʌ/ (như budget, industrial).';
      }
    }
    vowelDetail = 'So sánh số phụ âm đứng ngay sau nguyên âm nhấn để chọn giữa âm dài/đôi (mở) và âm ngắn (đóng).';
  }

  // Step 3: Consonant & suffix alerts
  const alerts: string[] = [];
  if (/(c|t)(ia|ie|io)/.test(clean)) alerts.push('[c/t] + [ia/ie/io] → đọc /ʃə/ (Mẹo "Sài Gòn City")');
  else if (/c[eiy]/.test(clean)) alerts.push('[c] + [e, i, y] → đọc mềm /s/ (Sơ đồ [c])');
  if (/g[eiy]/.test(clean)) alerts.push('[g] + [e, i, y] → thường đọc mềm /dʒ/ (Sơ đồ [g])');
  if (/[aeiou]s[u]|([aeiou]s(ia|io))/.test(clean)) alerts.push('Nguyên âm + [s] + [u/ia/io] → đọc /ʒ/ (Sơ đồ [s])');
  else if (/[aeiou]s[aeiou]/.test(clean) && !clean.endsWith('sive')) alerts.push('[s] giữa 2 nguyên âm → thường đọc rung /z/ (Sơ đồ [s])');
  if (/ture$/.test(clean)) alerts.push('Đuôi [-ture] không nhấn → đọc /tʃə/ (Sơ đồ [t])');
  if (/x/.test(clean)) alerts.push('Chứa [x]: trước trọng âm + giữa 2 nguyên âm → /gz/, còn lại → /ks/');
  if (/ch/.test(clean)) alerts.push('Chứa [ch]: chung → /tʃ/, gốc Hy Lạp (arch/chr/sch) → /k/, gốc Pháp → /ʃ/');
  if (/th/.test(clean)) alerts.push('Chứa [th]: kiểm tra rung /ð/ (từ chức năng, -ther) hay không rung /θ/');
  if (/n[kg]/.test(clean)) alerts.push('[n] trước [k, g] → đọc âm mũi /ŋ/ (Sơ đồ [n])');

  const consSummary =
    alerts.length > 0
      ? alerts.slice(0, 2).join(' · ')
      : 'Các phụ âm trong từ thuộc nhóm giữ nguyên cách đọc; các nguyên âm không nhấn lướt nhẹ về /ə/ hoặc /ɪ/.';

  // Step 4: Syllables + Vietnamese tone guide
  const isEndStress = count > 1 && stressIndex === count - 1;
  const syllables: SyllablePiece[] = rawSyllables.map((part, idx) => {
    const isPrimary = idx === stressIndex;
    const toneHint =
      count === 1
        ? `${part} (1 âm)`
        : isPrimary
        ? isEndStress
          ? `${part}— (kéo dài)`
          : `${part} ↑ (dấu sắc)`
        : `${part} ↓ (dấu huyền)`;
    return {
      text: part,
      ipa: isPrimary && count > 1 ? `ˈ${part}` : part,
      vietTone: toneHint,
      stress: isPrimary ? 'primary' : 'unstressed',
      endStressNoSac: isPrimary && isEndStress,
    };
  });

  const toneGuideSummary =
    count === 1
      ? 'Từ 1 âm tiết: đọc rõ ràng, không cần thêm dấu trọng âm.'
      : isEndStress
      ? `Trọng âm rơi vào âm CUỐI (âm ${stressIndex + 1}): đọc kéo dài ngang (không thêm dấu sắc), các âm trước thêm dấu huyền.`
      : `Trọng âm ở âm ${stressIndex + 1}: nâng giọng thêm DẤU SẮC; các âm còn lại hạ giọng thêm DẤU HUYỀN.`;

  return {
    word: clean,
    ipa: `/${syllables.map((s) => s.ipa).join('.')}/ (dự đoán theo quy luật)`,
    meaning: 'Phân tích tự động theo quy luật sách — bấm loa để đối chiếu giọng bản xứ',
    source: 'heuristic',
    vietnameseReading: syllables.map((s) => s.vietTone).join(' · '),
    syllables,
    steps: [
      {
        stepNumber: 1,
        title: 'Phát hiện Dấu hiệu Trọng âm',
        tag: stressTag,
        tone: 'red',
        highlightLetters: stressHighlight,
        summary: stressSummary,
        detail: stressDetail,
      },
      {
        stepNumber: 2,
        title: 'Phân tích Nguyên âm nhấn',
        tag: vowelTag,
        tone: 'blue',
        highlightLetters: vowelHighlight,
        summary: vowelSummary,
        detail: vowelDetail,
      },
      {
        stepNumber: 3,
        title: 'Phụ âm biến đổi & Âm lướt',
        tag: alerts.length > 0 ? `${alerts.length} lưu ý phụ âm` : 'Phụ âm chuẩn',
        tone: 'emerald',
        highlightLetters: alerts.length > 0 ? 'c · g · s · t · x' : clean,
        summary: consSummary,
        detail: 'Mọi nguyên âm không mang trọng âm ưu tiên đọc lướt nhẹ về /ə/ ("ờ") hoặc /ɪ/ ("ì").',
      },
      {
        stepNumber: 4,
        title: 'Ghép Ngữ điệu Dấu Tiếng Việt',
        tag: isEndStress ? 'Huyền + Kéo dài' : count === 1 ? 'Đơn âm' : 'Sắc + Huyền',
        tone: 'amber',
        highlightLetters: syllables[stressIndex]?.text || clean,
        summary: toneGuideSummary,
        detail: 'Bấm nút Nghe chuẩn hoặc Nghe chậm 0.6x để nghe trực tiếp và nhại lại theo cao độ.',
      },
    ],
  };
}
