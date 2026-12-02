import { useEffect, useState } from 'react';
import Navbar, { AppTab } from './components/Navbar';
import Pages1To20View from './components/Pages1To20View';
import Pages21To41View from './components/Pages21To41View';
import Pages42To62View from './components/Pages42To62View';
import Pages63To83View from './components/Pages63To83View';
import Pages84To104View from './components/Pages84To104View';
import Pages105To125View from './components/Pages105To125View';
import Pages126To146View from './components/Pages126To146View';
import Pages147To167View from './components/Pages147To167View';
import Pages168To188View from './components/Pages168To188View';
import Pages189To210View from './components/Pages189To210View';
import Pages211To231View from './components/Pages211To231View';
import Pages232To252View from './components/Pages232To252View';
import Pages253To273View from './components/Pages253To273View';
import Pages274To294View from './components/Pages274To294View';
import Pages295To320View from './components/Pages295To320View';
import Pages321To341View from './components/Pages321To341View';
import Pages342To362View from './components/Pages342To362View';
import Pages363To383View from './components/Pages363To383View';
import Pages384To410View from './components/Pages384To410View';
import Pages411To431View from './components/Pages411To431View';
import Pages432To452View from './components/Pages432To452View';
import Pages453To473View from './components/Pages453To473View';
import Pages474To494View from './components/Pages474To494View';
import Pages495To520View from './components/Pages495To520View';
import Pages521To542View from './components/Pages521To542View';
import CurriculumView from './components/CurriculumView';
import MindmapHub from './components/MindmapHub';
import WordDecoderLab from './components/WordDecoderLab';
import IpaChartView from './components/IpaChartView';
import PracticeQuizView from './components/PracticeQuizView';
import { LESSONS } from './data/curriculumData';
import { Accent, stopSpeaking } from './utils/speech';

const STORAGE_COMPLETED = 'qldvta_completed_lessons_v1';
const STORAGE_P1_20 = 'qldvta_completed_p1_20_v1';
const STORAGE_P21_41 = 'qldvta_completed_p21_41_v1';
const STORAGE_P42_62 = 'qldvta_completed_p42_62_v1';
const STORAGE_P63_83 = 'qldvta_completed_p63_83_v1';
const STORAGE_P84_104 = 'qldvta_completed_p84_104_v1';
const STORAGE_P105_125 = 'qldvta_completed_p105_125_v1';
const STORAGE_P126_146 = 'qldvta_completed_p126_146_v1';
const STORAGE_P147_167 = 'qldvta_completed_p147_167_v1';
const STORAGE_P168_188 = 'qldvta_completed_p168_188_v1';
const STORAGE_P189_210 = 'qldvta_completed_p189_210_v1';
const STORAGE_P211_231 = 'qldvta_completed_p211_231_v1';
const STORAGE_P232_252 = 'qldvta_completed_p232_252_v1';
const STORAGE_P253_273 = 'qldvta_completed_p253_273_v1';
const STORAGE_P274_294 = 'qldvta_completed_p274_294_v1';
const STORAGE_P295_320 = 'qldvta_completed_p295_320_v1';
const STORAGE_P321_341 = 'qldvta_completed_p321_341_v1';
const STORAGE_P342_362 = 'qldvta_completed_p342_362_v1';
const STORAGE_P363_383 = 'qldvta_completed_p363_383_v1';
const STORAGE_P384_410 = 'qldvta_completed_p384_410_v1';
const STORAGE_P411_431 = 'qldvta_completed_p411_431_v1';
const STORAGE_P432_452 = 'qldvta_completed_p432_452_v1';
const STORAGE_P453_473 = 'qldvta_completed_p453_473_v1';
const STORAGE_P474_494 = 'qldvta_completed_p474_494_v1';
const STORAGE_P495_520 = 'qldvta_completed_p495_520_v1';
const STORAGE_P521_542 = 'qldvta_completed_p521_542_v1';
const STORAGE_BEST_SCORE = 'qldvta_best_quiz_score_v1';
const STORAGE_ACCENT = 'qldvta_accent_v1';

type BookPageRange =
  | 'p1_20'
  | 'p21_41'
  | 'p42_62'
  | 'p63_83'
  | 'p84_104'
  | 'p105_125'
  | 'p126_146'
  | 'p147_167'
  | 'p168_188'
  | 'p189_210'
  | 'p211_231'
  | 'p232_252'
  | 'p253_273'
  | 'p274_294'
  | 'p295_320'
  | 'p321_341'
  | 'p342_362'
  | 'p363_383'
  | 'p384_410'
  | 'p411_431'
  | 'p432_452'
  | 'p453_473'
  | 'p474_494'
  | 'p495_520'
  | 'p521_542';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [bookRange, setBookRange] = useState<BookPageRange>('p521_542');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(LESSONS[0].id);
  const [decoderWord, setDecoderWord] = useState<string>('addictive');

  const [accent, setAccent] = useState<Accent>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ACCENT);
      return saved === 'en-US' ? 'en-US' : 'en-GB';
    } catch {
      return 'en-GB';
    }
  });

  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_COMPLETED);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP1To20, setCompletedP1To20] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P1_20);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP21To41, setCompletedP21To41] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P21_41);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP42To62, setCompletedP42To62] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P42_62);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP63To83, setCompletedP63To83] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P63_83);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP84To104, setCompletedP84To104] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P84_104);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP105To125, setCompletedP105To125] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P105_125);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP126To146, setCompletedP126To146] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P126_146);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP147To167, setCompletedP147To167] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P147_167);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP168To188, setCompletedP168To188] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P168_188);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP189To210, setCompletedP189To210] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P189_210);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP211To231, setCompletedP211To231] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P211_231);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP232To252, setCompletedP232To252] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P232_252);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP253To273, setCompletedP253To273] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P253_273);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP274To294, setCompletedP274To294] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P274_294);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP295To320, setCompletedP295To320] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P295_320);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP321To341, setCompletedP321To341] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P321_341);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP342To362, setCompletedP342To362] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P342_362);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP363To383, setCompletedP363To383] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P363_383);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP384To410, setCompletedP384To410] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P384_410);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP411To431, setCompletedP411To431] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P411_431);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP432To452, setCompletedP432To452] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P432_452);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP453To473, setCompletedP453To473] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P453_473);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP474To494, setCompletedP474To494] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P474_494);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP495To520, setCompletedP495To520] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P495_520);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedP521To542, setCompletedP521To542] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_P521_542);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [bestQuizScore, setBestQuizScore] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BEST_SCORE);
      return raw ? Number(raw) || 0 : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED, JSON.stringify(completedLessons));
    } catch {
      // ignore storage quota errors
    }
  }, [completedLessons]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P1_20, JSON.stringify(completedP1To20));
    } catch {
      // ignore
    }
  }, [completedP1To20]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P21_41, JSON.stringify(completedP21To41));
    } catch {
      // ignore
    }
  }, [completedP21To41]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P42_62, JSON.stringify(completedP42To62));
    } catch {
      // ignore
    }
  }, [completedP42To62]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P63_83, JSON.stringify(completedP63To83));
    } catch {
      // ignore
    }
  }, [completedP63To83]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P84_104, JSON.stringify(completedP84To104));
    } catch {
      // ignore
    }
  }, [completedP84To104]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P105_125, JSON.stringify(completedP105To125));
    } catch {
      // ignore
    }
  }, [completedP105To125]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P126_146, JSON.stringify(completedP126To146));
    } catch {
      // ignore
    }
  }, [completedP126To146]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P147_167, JSON.stringify(completedP147To167));
    } catch {
      // ignore
    }
  }, [completedP147To167]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P168_188, JSON.stringify(completedP168To188));
    } catch {
      // ignore
    }
  }, [completedP168To188]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P189_210, JSON.stringify(completedP189To210));
    } catch {
      // ignore
    }
  }, [completedP189To210]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P211_231, JSON.stringify(completedP211To231));
    } catch {
      // ignore
    }
  }, [completedP211To231]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P232_252, JSON.stringify(completedP232To252));
    } catch {
      // ignore
    }
  }, [completedP232To252]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P253_273, JSON.stringify(completedP253To273));
    } catch {
      // ignore
    }
  }, [completedP253To273]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P274_294, JSON.stringify(completedP274To294));
    } catch {
      // ignore
    }
  }, [completedP274To294]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P295_320, JSON.stringify(completedP295To320));
    } catch {
      // ignore
    }
  }, [completedP295To320]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P321_341, JSON.stringify(completedP321To341));
    } catch {
      // ignore
    }
  }, [completedP321To341]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P342_362, JSON.stringify(completedP342To362));
    } catch {
      // ignore
    }
  }, [completedP342To362]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P363_383, JSON.stringify(completedP363To383));
    } catch {
      // ignore
    }
  }, [completedP363To383]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P384_410, JSON.stringify(completedP384To410));
    } catch {
      // ignore
    }
  }, [completedP384To410]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P411_431, JSON.stringify(completedP411To431));
    } catch {
      // ignore
    }
  }, [completedP411To431]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P432_452, JSON.stringify(completedP432To452));
    } catch {
      // ignore
    }
  }, [completedP432To452]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P453_473, JSON.stringify(completedP453To473));
    } catch {
      // ignore
    }
  }, [completedP453To473]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P474_494, JSON.stringify(completedP474To494));
    } catch {
      // ignore
    }
  }, [completedP474To494]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P495_520, JSON.stringify(completedP495To520));
    } catch {
      // ignore
    }
  }, [completedP495To520]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_P521_542, JSON.stringify(completedP521To542));
    } catch {
      // ignore
    }
  }, [completedP521To542]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BEST_SCORE, String(bestQuizScore));
    } catch {
      // ignore
    }
  }, [bestQuizScore]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ACCENT, accent);
    } catch {
      // ignore
    }
  }, [accent]);

  const handleSelectTab = (tab: AppTab, lessonId?: string) => {
    stopSpeaking();
    if (lessonId) {
      setSelectedLessonId(lessonId);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBookRange = (range: BookPageRange) => {
    stopSpeaking();
    setBookRange(range);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDecodeWord = (word: string) => {
    stopSpeaking();
    setDecoderWord(word);
    setActiveTab('decoder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = (lessonId: string) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const handleToggleP1To20 = (chapterId: string) => {
    setCompletedP1To20((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP21To41 = (chapterId: string) => {
    setCompletedP21To41((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP42To62 = (chapterId: string) => {
    setCompletedP42To62((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP63To83 = (chapterId: string) => {
    setCompletedP63To83((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP84To104 = (chapterId: string) => {
    setCompletedP84To104((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP105To125 = (chapterId: string) => {
    setCompletedP105To125((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP126To146 = (chapterId: string) => {
    setCompletedP126To146((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP147To167 = (chapterId: string) => {
    setCompletedP147To167((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP168To188 = (chapterId: string) => {
    setCompletedP168To188((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP189To210 = (chapterId: string) => {
    setCompletedP189To210((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP211To231 = (chapterId: string) => {
    setCompletedP211To231((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP232To252 = (chapterId: string) => {
    setCompletedP232To252((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP253To273 = (chapterId: string) => {
    setCompletedP253To273((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP274To294 = (chapterId: string) => {
    setCompletedP274To294((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP295To320 = (chapterId: string) => {
    setCompletedP295To320((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP321To341 = (chapterId: string) => {
    setCompletedP321To341((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP342To362 = (chapterId: string) => {
    setCompletedP342To362((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP363To383 = (chapterId: string) => {
    setCompletedP363To383((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP384To410 = (chapterId: string) => {
    setCompletedP384To410((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP411To431 = (chapterId: string) => {
    setCompletedP411To431((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP432To452 = (chapterId: string) => {
    setCompletedP432To452((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP453To473 = (chapterId: string) => {
    setCompletedP453To473((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP474To494 = (chapterId: string) => {
    setCompletedP474To494((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP495To520 = (chapterId: string) => {
    setCompletedP495To520((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleToggleP521To542 = (chapterId: string) => {
    setCompletedP521To542((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const totalBookDone =
    completedP1To20.length +
    completedP21To41.length +
    completedP42To62.length +
    completedP63To83.length +
    completedP84To104.length +
    completedP105To125.length +
    completedP126To146.length +
    completedP147To167.length +
    completedP168To188.length +
    completedP189To210.length +
    completedP211To231.length +
    completedP232To252.length +
    completedP253To273.length +
    completedP274To294.length +
    completedP295To320.length +
    completedP321To341.length +
    completedP342To362.length +
    completedP363To383.length +
    completedP384To410.length +
    completedP411To431.length +
    completedP432To452.length +
    completedP453To473.length +
    completedP474To494.length +
    completedP495To520.length +
    completedP521To542.length;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => handleSelectTab(tab)}
        completedCount={completedLessons.length}
        totalLessons={LESSONS.length}
        bookPagesDoneCount={totalBookDone}
        bookPagesTotalCount={179}
      />

      <div className="flex-1">
        {activeTab === 'home' && (
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {/* Unified Header: 25-Range Page Switcher + Accent Switcher */}
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 xl:flex-row xl:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-700">
                  Học trực quan trọn bộ sách · Trang 1 đến Trang 542 (100%) · {totalBookDone}/179 chặng đã nắm
                </p>
                <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {bookRange === 'p1_20'
                    ? 'Nền Tảng Đánh Vần Tiếng Anh (Trang 1 – 20)'
                    : bookRange === 'p21_41'
                    ? 'Đếm Âm Tiết, Trọng Âm & Ghép Dấu Tiếng Việt (Trang 21 – 41)'
                    : bookRange === 'p42_62'
                    ? "IPA, Quy Luật Đặt Dấu ('), Tách Âm (.) & Âm [a] Nhẹ (Trang 42 – 62)"
                    : bookRange === 'p63_83'
                    ? 'Trọn Bộ 5 Nguyên Âm [e, i, o, u, y] Không Nhấn (Trang 63 – 83)'
                    : bookRange === 'p84_104'
                    ? 'Bài 17 & Phần III: 6 Quy Luật Đọc Nguyên Âm [a] /eɪ/ vs /æ/ (Trang 84 – 104)'
                    : bookRange === 'p105_125'
                    ? 'Phần III · Bài 24 – 29: Đuôi [ator, io, ai, ia, er, ange] & Phụ Âm [t, c, g] (Trang 105 – 125)'
                    : bookRange === 'p126_146'
                    ? "Phần III · Bài 30 – 36: [de, ay, en, ate], Trọng Âm (') & (,), [ic] & [al] → /ɔːl/ (Trang 126 – 146)"
                    : bookRange === 'p147_167'
                    ? 'Kết Thúc Phần III ([al, w/wh/qu+a, aw]) & Mở Khóa Phần IV: Nguyên Âm [e] (Trang 147 – 167)'
                    : bookRange === 'p168_188'
                    ? 'Phần IV · Bài 44 – 50: Bộ Tứ [ia, ie, io, iu], [de]+ing, Đuôi [ive] & [ant] (Trang 168 – 188)'
                    : bookRange === 'p189_210'
                    ? "Phần IV · Bài 51 – 57: Trọng Âm Phụ (,), [le, ic, or, al], [ea] (/e/ vs /iː/) & [c, s, ch] (Trang 189 – 210)"
                    : bookRange === 'p211_231'
                    ? 'Mở Khóa Phần V · Bài 58 – 64: Nguyên Âm [i] (/aɪ/ vs /ɪ/), [ia/ie/io], [ty, ic] & Phụ Âm [n] (Trang 211 – 231)'
                    : bookRange === 'p232_252'
                    ? 'Phần V · Bài 65 – 71: [ise/ize, ous], [ign, igh] Câm, Phụ Âm [x] & [i, y]+[br, dr, cr, pr] (Trang 232 – 252)'
                    : bookRange === 'p253_273'
                    ? 'Chốt Phần V ([y, i] → /aɪ/) & Mở Khóa Phần VI: Nguyên Âm [o] · Bài 72 – 78 (Trang 253 – 273)'
                    : bookRange === 'p274_294'
                    ? 'Phần VI · TH Bài 78 & Bài 79 – 85: [oa], [ia, io, iu], Đuôi [or, y, le, ent] & Phụ Âm [c, s, g] (Trang 274 – 294)'
                    : bookRange === 'p295_320'
                    ? 'Chốt Phần VI ([sive, al, ive, ol, ic/my, o→/ʌ/]) & Mở Khóa Phần VII: Nguyên Âm [u] · Bài 85 – 94 (Trang 295 – 320)'
                    : bookRange === 'p321_341'
                    ? 'Phần VII · TH Bài 94 & Bài 95 – 101: [ive, ty, ia, re, et, ute/ule] & Sơ Đồ [g, c, s] (Trang 321 – 341)'
                    : bookRange === 'p342_362'
                    ? 'Chốt Phần VII ([age/gu, ute/ude, io, us, ant, un]) & Mở Khóa Phần VIII: [ar] · Bài 101 – 108 (Trang 342 – 362)'
                    : bookRange === 'p363_383'
                    ? 'Chốt Phần VIII ([ar]: /ɑː/, /eə/, /ɔː/, [re], [air]) & Mở Khóa Phần IX: [er] · Bài 108 – 114 (Trang 363 – 383)'
                    : bookRange === 'p384_410'
                    ? 'Phần IX · TH Bài 114 & Bài 115 – 123: [er] (/ɜː/ · /ɪə/ · /e/), Đuôi [o, ish, age, ative, ent] & Sơ Đồ [x, s] (Trang 384 – 410)'
                    : bookRange === 'p411_431'
                    ? 'Chốt Phần IX ([g, in, di/dis, ear]) & Mở Khóa Phần X: [ir] ([ula, re, en]) · Bài 123 – 129 (Trang 411 – 431)'
                    : bookRange === 'p432_452'
                    ? 'Chốt Phần X ([en, ir, c, ence]) & Mở Khóa Phần XI: [or] ([ant/ance, ia, ous, ate, co, ex]) · Bài 129 – 136 (Trang 432 – 452)'
                    : bookRange === 'p453_473'
                    ? 'Chốt Phần XI ([ex, im, au, ator]) & Mở Khóa Phần XII: [ur] ([le, ula, x]) · Bài 136 – 142 (Trang 453 – 473)'
                    : bookRange === 'p474_494'
                    ? 'Phần XII · Bài 142 – 148: Đuôi [x], [con], [ur/iou], Sơ Đồ [ch · s · n · c Ý] & Đuôi [o, ile, ule] (Trang 474 – 494)'
                    : bookRange === 'p495_520'
                    ? 'Chốt Phần XII ([re]+NA+[ing/er]) & Mở Khóa Phần XIII: Quy Luật Tổng Hợp · Bài 148 – 156 (Trang 495 – 520)'
                    : 'Hoàn Tất Phần XIII & Chốt Trọn Bộ Sách · Bài 156 – 163: [ou], [ist], [th], [ary/ory], [ee], [i+1PA+e] & [be] (Trang 521 – 542)'}
                </h1>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                  {bookRange === 'p1_20'
                    ? 'Trọn vẹn nội dung mở đầu, Bài 1 (Thành phần của từ & bí mật chữ [y]) và Bài 2 (Từ vựng & Phiên âm) với âm thanh chuẩn và bài tập tự chấm ngay.'
                    : bookRange === 'p21_41'
                    ? 'Trọn vẹn Thực hành Bài 2, Bài 3 (Đếm âm tiết), Bài 4–5 (Trọng âm & Âm không nhấn), Bài 6–7 (Thêm Dấu Sắc · Kéo Dài · Dấu Huyền) trực quan từng bước.'
                    : bookRange === 'p42_62'
                    ? 'Trọn vẹn Thực hành Bài 7 (12 từ), Bài 8 (Bảng IPA), Bài 9 (Đặt dấu trọng âm & Nhóm phụ âm), Bài 10 (Tách âm) và Phần II · Bài 11 (Đọc [a] không nhấn).'
                    : bookRange === 'p63_83'
                    ? 'Hoàn thiện trọn vẹn Phần II với Bài 12 ([e]), Bài 13 ([i]), Bài 14 ([o]), Bài 15 ([u]) và Bài 16 ([y]) kèm bài tập tự chấm & bảng tổng hợp 10 giây.'
                    : bookRange === 'p84_104'
                    ? 'Kết thúc Phần II với Bài 17 ([ar, er, ir, or, ur]) và chinh phục 6 cặp từ kinh điển Phần III (Bài 18–23) kèm sơ đồ tư duy 4 nhánh & bảng thực hành phản xạ /eɪ/ vs /æ/.'
                    : bookRange === 'p105_125'
                    ? 'Chinh phục 6 bài then chốt (Bài 24–29) với sơ đồ tương tác 3 phụ âm biến đổi [t] · [c] · [g], trọn bộ bảng từ thực hành Trang 105–125 và bài tự phản xạ /eɪ/ vs /æ/.'
                    : bookRange === 'p126_146'
                    ? "Bứt phá 7 bài nâng cao (Bài 30–36): tiền tố [de/en], đuôi [ay/ate/ic], bí mật Trọng âm chính (') & phụ (,) trong từ dài và quy luật [al] → /ɔːl/ với đầy đủ bài tập tự chấm."
                    : bookRange === 'p147_167'
                    ? 'Hoàn thiện 4 âm của Nguyên âm [a] (Bài 37–39: [al]→/æl/, [w/wh/qu]+a→/ɒ/, [aw]→/ɔː/) và bứt tốc sang Phần IV (Bài 40–43): phản xạ [e] đọc /iː/ vs /e/, hậu tố [ATE] và cụm [cc]→/ks/.'
                    : bookRange === 'p168_188'
                    ? 'Chinh phục trọn vẹn 7 bài cốt lõi Phần IV (Bài 44–50): sơ đồ tương tác [ia, ie, io, iu], luyện trộn [de]+NA+[ing], quy luật đếm 1 PA vs 2 PA cho [ive] & [ant] và 6 cụm [ph, br, cr, dr, gr, tr].'
                    : bookRange === 'p189_210'
                    ? "Bứt phá 7 bài cuối cụm Phần IV (Bài 51–57): trọng âm phụ (,), trọn bộ đuôi [le, ic, or, al], 3 sơ đồ phụ âm [c], [s], [ch] và phân biệt 124 từ [ea] đọc /e/ vs /iː/."
                    : bookRange === 'p211_231'
                    ? 'Khởi động Phần V với 7 bài nền tảng về Nguyên âm [i] (Bài 58–64): phản xạ /aɪ/ vs /ɪ/ (driving/bride vs drinking/bridge), sơ đồ phụ âm [n] (/ŋ/ vs /n/), bộ ba [io, ia, ien], đuôi [ty, ic] & 279 từ thực hành.'
                    : bookRange === 'p232_252'
                    ? 'Bứt tốc trọn vẹn 7 bài kế tiếp Phần V (Bài 65–71): đuôi [ise/ize, ous], trọng âm phụ (,), bộ đôi âm câm [ign, igh], sơ đồ 3 cách đọc phụ âm [x] và quy luật [i, y]+[br, dr, cr, pr] → /aɪ/ (271 từ thực hành).'
                    : bookRange === 'p253_273'
                    ? 'Hoàn tất trọn vẹn Phần V (Bài 72–73: đuôi [fy], [i, y]+NA & [i, y]+1 PA+NA → /aɪ/) và mở khóa Phần VI (Bài 74–78: phản xạ [o] /əʊ/ vs /ɒ/, đuôi [ing, ate, a], cụm [oa], sơ đồ [t] & [c] với 286 từ thực hành).'
                    : bookRange === 'p274_294'
                    ? 'Bứt tốc Phần VI qua 8 chặng trực quan (TH Bài 78 & Bài 79–85): 40 từ [oa], bộ tứ [ia/io/iu] (/əʊ/ vs /ɒ/), bộ 3 đuôi đếm phụ âm [or, le, ent], từ 3 âm tiết đuôi [y], sơ đồ [c, s, g] & 4 ngoại lệ [-ponent] (272 từ).'
                    : bookRange === 'p295_320'
                    ? 'Hoàn tất Phần VI (TH Bài 85 & Bài 86–91: [sive, al, ive], [ol/old/olt/olk]→/əʊ/, [ic/my], 68 từ [o]→/ʌ/) và mở khóa Phần VII: Nguyên âm [u] (Bài 92–94: /juː/ · /uː/ · /ʌ/, tiền tố [a], [cc] & hậu tố [ate] với 367 từ).'
                    : bookRange === 'p321_341'
                    ? 'Chinh phục trọn vẹn 8 chặng Phần VII (TH Bài 94 & Bài 95–101): hậu tố [ate, ive, ty, ia, et], tiền tố [re], từ dài trọng âm phụ (,), 3 sơ đồ phụ âm [g · c · s], đặc biệt [u]+1 PA+[e] & 12 ngoại lệ (270 từ).'
                    : bookRange === 'p342_362'
                    ? 'Hoàn tất trọn vẹn Phần VII (TH Bài 101 & Bài 102–107: [age/gu], [ute/ude], [io], [us] & sơ đồ [n], [ant], tiền tố [un] ngang vs huyền) và mở khóa Phần VIII: Nguyên âm + [R] (Bài 108: parking – paring – packing với 320 từ).'
                    : bookRange === 'p363_383'
                    ? 'Hoàn tất trọn vẹn Phần VIII (Bài 108–113: đối chiếu rr vs r, [ar] → /ɑː/ · /eə/ · /ɔː/, sơ đồ phụ âm [t], tiền tố [re], [air] & [ar]+ia/io) và mở khóa Phần IX: Nguyên âm [er] (Bài 114: 3 cách đọc [er] & 6 cặp Danh/Động từ [con] với 290+ từ).'
                    : bookRange === 'p384_410'
                    ? 'Chinh phục trọn vẹn 10 chặng Phần IX (TH Bài 114 & Bài 115–123): bộ lọc [e] vs [er] (/ɜː/ · /ɪə/ · /iː/ · /e/), sơ đồ [x] & [s], đuôi [o, ish, age, ative, ent], bẫy [rr] kép (detergent vs deterrent), 12 ngoại lệ & 314 từ thực hành.'
                    : bookRange === 'p411_431'
                    ? 'Hoàn tất Phần IX (Bài 123–126: sơ đồ [g], tiền tố [in], [di/dis], cụm [ear] /ɜː/ · /ɪə/ · /eə/) và mở khóa Phần X: Nguyên âm [ir] (Bài 127–129: dấu hiệu [ula], [ir] → /ɜː/ vs /aɪə/, [qu] & tiền tố [re, en] với 271 từ).'
                    : bookRange === 'p432_452'
                    ? 'Hoàn tất Phần X (TH Bài 129 & Bài 130–131: [en], [ir]→/ɜː/, sơ đồ [c], [ent/ence] & bẫy [rr]) và mở khóa Phần XI: Nguyên âm [or] (Bài 132–136: [w]+[or]→/ɜː/ vs /ɔː/, so sánh memorial vs testimonial, [ous], [t], [ate], tiền tố [co, ex] với 245 từ).'
                    : bookRange === 'p453_473'
                    ? 'Hoàn tất Phần XI (Bài 136–139: sơ đồ phụ âm [x], 4 cặp Danh/Động từ [im], cụm [au] → /ɔː/, hậu tố [ator] & 12 phụ âm không đổi) và mở khóa Phần XII: Nguyên âm [ur] (Bài 140–142: [ur] /ɜː/ vs /jʊə/, đuôi [le, ula, x] & sơ đồ [n] với 269 từ).'
                    : bookRange === 'p474_494'
                    ? 'Chinh phục trọn vẹn 7 chặng Phần XII (Bài 142 tiếp – Bài 148): quy luật 1 PA vs 2 PA đuôi [x], tiền tố [con] & 4 cặp Danh/Động từ, [ur]/jʊə/ & mẹo "Sài Gòn City" [iou], 4 mẫu [ch]→/k/, sơ đồ [s · n · c gốc Ý], đuôi [o] & bẫy [ile] vs [ule] (278 từ thực hành).'
                    : bookRange === 'p495_520'
                    ? 'Hoàn tất Phần XII (TH Bài 148 [ile/ule] & Bài 149 [re]+NA+[ing/er]) và mở khóa Phần XIII: Quy Luật Tổng Hợp (Bài 150–156: [val, sal], [al] & sơ đồ [x], [o]+1 PA+[e], 2 âm tiết [al, il], [on, om], [ite, yte], tiền tố [su] & 3 nhánh [ou] với 355 từ thực hành).'
                    : 'Chinh phục 8 chặng cuối cùng khép lại 100% cuốn sách 542 trang (Bài 156 tiếp – Bài 163): 12 từ [ou]→/ʌ/, [su/pro/e]+ing, đuôi [ist] & sơ đồ [th] (/ð/ vs /θ/), [ary, ory], [ee/eer], 2 & ≥ 3 âm tiết [i+1PA+e], tiền tố [be] với 419 từ thực hành & Quiz tổng kết.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 self-start xl:self-end">
                {/* 7-Range Switcher */}
                <div
                  role="tablist"
                  aria-label="Chọn cụm trang sách"
                  className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p1_20'}
                    onClick={() => handleSelectBookRange('p1_20')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors ${
                      bookRange === 'p1_20'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 1–20
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p1_20' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP1To20.length}/5
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p21_41'}
                    onClick={() => handleSelectBookRange('p21_41')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors ${
                      bookRange === 'p21_41'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 21–41
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p21_41' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP21To41.length}/6
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p42_62'}
                    onClick={() => handleSelectBookRange('p42_62')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors ${
                      bookRange === 'p42_62'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 42–62
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p42_62' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP42To62.length}/5
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p63_83'}
                    onClick={() => handleSelectBookRange('p63_83')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors ${
                      bookRange === 'p63_83'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 63–83
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p63_83' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP63To83.length}/5
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p84_104'}
                    onClick={() => handleSelectBookRange('p84_104')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p84_104'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 84–104
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p84_104' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP84To104.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p105_125'}
                    onClick={() => handleSelectBookRange('p105_125')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p105_125'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 105–125
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p105_125' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP105To125.length}/6
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p126_146'}
                    onClick={() => handleSelectBookRange('p126_146')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p126_146'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 126–146
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p126_146' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP126To146.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p147_167'}
                    onClick={() => handleSelectBookRange('p147_167')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p147_167'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 147–167
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p147_167' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP147To167.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p168_188'}
                    onClick={() => handleSelectBookRange('p168_188')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p168_188'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 168–188
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p168_188' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP168To188.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p189_210'}
                    onClick={() => handleSelectBookRange('p189_210')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p189_210'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 189–210
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p189_210' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP189To210.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p211_231'}
                    onClick={() => handleSelectBookRange('p211_231')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p211_231'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 211–231
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p211_231' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP211To231.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p232_252'}
                    onClick={() => handleSelectBookRange('p232_252')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p232_252'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 232–252
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p232_252' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP232To252.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p253_273'}
                    onClick={() => handleSelectBookRange('p253_273')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p253_273'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 253–273
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p253_273' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP253To273.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p274_294'}
                    onClick={() => handleSelectBookRange('p274_294')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p274_294'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 274–294
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p274_294' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP274To294.length}/8
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p295_320'}
                    onClick={() => handleSelectBookRange('p295_320')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p295_320'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 295–320
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p295_320' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP295To320.length}/10
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p321_341'}
                    onClick={() => handleSelectBookRange('p321_341')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p321_341'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 321–341
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p321_341' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP321To341.length}/8
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p342_362'}
                    onClick={() => handleSelectBookRange('p342_362')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p342_362'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 342–362
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p342_362' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP342To362.length}/8
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p363_383'}
                    onClick={() => handleSelectBookRange('p363_383')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p363_383'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 363–383
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p363_383' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP363To383.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p384_410'}
                    onClick={() => handleSelectBookRange('p384_410')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p384_410'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 384–410
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p384_410' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP384To410.length}/10
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p411_431'}
                    onClick={() => handleSelectBookRange('p411_431')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p411_431'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 411–431
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p411_431' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP411To431.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p432_452'}
                    onClick={() => handleSelectBookRange('p432_452')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p432_452'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 432–452
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p432_452' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP432To452.length}/8
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p453_473'}
                    onClick={() => handleSelectBookRange('p453_473')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p453_473'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 453–473
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p453_473' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP453To473.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p474_494'}
                    onClick={() => handleSelectBookRange('p474_494')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p474_494'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 474–494
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p474_494' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP474To494.length}/7
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p495_520'}
                    onClick={() => handleSelectBookRange('p495_520')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p495_520'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 495–520
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p495_520' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP495To520.length}/8
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={bookRange === 'p521_542'}
                    onClick={() => handleSelectBookRange('p521_542')}
                    className={`rounded-lg px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      bookRange === 'p521_542'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    Tr. 521–542
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        bookRange === 'p521_542' ? 'text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {completedP521To542.length}/8
                    </span>
                  </button>
                </div>

                {/* Accent Switcher */}
                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setAccent('en-GB')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      accent === 'en-GB'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    UK
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccent('en-US')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      accent === 'en-US'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    US
                  </button>
                </div>
              </div>
            </div>

            {bookRange === 'p1_20' && (
              <Pages1To20View
                accent={accent}
                completedChapters={completedP1To20}
                onToggleChapter={handleToggleP1To20}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages21To41={() => handleSelectBookRange('p21_41')}
              />
            )}
            {bookRange === 'p21_41' && (
              <Pages21To41View
                accent={accent}
                completedChapters={completedP21To41}
                onToggleChapter={handleToggleP21To41}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages42To62={() => handleSelectBookRange('p42_62')}
              />
            )}
            {bookRange === 'p42_62' && (
              <Pages42To62View
                accent={accent}
                completedChapters={completedP42To62}
                onToggleChapter={handleToggleP42To62}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages63To83={() => handleSelectBookRange('p63_83')}
              />
            )}
            {bookRange === 'p63_83' && (
              <Pages63To83View
                accent={accent}
                completedChapters={completedP63To83}
                onToggleChapter={handleToggleP63To83}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages84To104={() => handleSelectBookRange('p84_104')}
              />
            )}
            {bookRange === 'p84_104' && (
              <Pages84To104View
                accent={accent}
                completedChapters={completedP84To104}
                onToggleChapter={handleToggleP84To104}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages105To125={() => handleSelectBookRange('p105_125')}
              />
            )}
            {bookRange === 'p105_125' && (
              <Pages105To125View
                accent={accent}
                completedChapters={completedP105To125}
                onToggleChapter={handleToggleP105To125}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages126To146={() => handleSelectBookRange('p126_146')}
              />
            )}
            {bookRange === 'p126_146' && (
              <Pages126To146View
                accent={accent}
                completedChapters={completedP126To146}
                onToggleChapter={handleToggleP126To146}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages147To167={() => handleSelectBookRange('p147_167')}
              />
            )}
            {bookRange === 'p147_167' && (
              <Pages147To167View
                accent={accent}
                completedChapters={completedP147To167}
                onToggleChapter={handleToggleP147To167}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages168To188={() => handleSelectBookRange('p168_188')}
              />
            )}
            {bookRange === 'p168_188' && (
              <Pages168To188View
                accent={accent}
                completedChapters={completedP168To188}
                onToggleChapter={handleToggleP168To188}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages189To210={() => handleSelectBookRange('p189_210')}
              />
            )}
            {bookRange === 'p189_210' && (
              <Pages189To210View
                accent={accent}
                completedChapters={completedP189To210}
                onToggleChapter={handleToggleP189To210}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages211To231={() => handleSelectBookRange('p211_231')}
              />
            )}
            {bookRange === 'p211_231' && (
              <Pages211To231View
                accent={accent}
                completedChapters={completedP211To231}
                onToggleChapter={handleToggleP211To231}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages232To252={() => handleSelectBookRange('p232_252')}
              />
            )}
            {bookRange === 'p232_252' && (
              <Pages232To252View
                accent={accent}
                completedChapters={completedP232To252}
                onToggleChapter={handleToggleP232To252}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages253To273={() => handleSelectBookRange('p253_273')}
              />
            )}
            {bookRange === 'p253_273' && (
              <Pages253To273View
                accent={accent}
                completedChapters={completedP253To273}
                onToggleChapter={handleToggleP253To273}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages274To294={() => handleSelectBookRange('p274_294')}
              />
            )}
            {bookRange === 'p274_294' && (
              <Pages274To294View
                accent={accent}
                completedChapters={completedP274To294}
                onToggleChapter={handleToggleP274To294}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages295To320={() => handleSelectBookRange('p295_320')}
              />
            )}
            {bookRange === 'p295_320' && (
              <Pages295To320View
                accent={accent}
                completedChapters={completedP295To320}
                onToggleChapter={handleToggleP295To320}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages321To341={() => handleSelectBookRange('p321_341')}
              />
            )}
            {bookRange === 'p321_341' && (
              <Pages321To341View
                accent={accent}
                completedChapters={completedP321To341}
                onToggleChapter={handleToggleP321To341}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages342To362={() => handleSelectBookRange('p342_362')}
              />
            )}
            {bookRange === 'p342_362' && (
              <Pages342To362View
                accent={accent}
                completedChapters={completedP342To362}
                onToggleChapter={handleToggleP342To362}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages363To383={() => handleSelectBookRange('p363_383')}
              />
            )}
            {bookRange === 'p363_383' && (
              <Pages363To383View
                accent={accent}
                completedChapters={completedP363To383}
                onToggleChapter={handleToggleP363To383}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages384To410={() => handleSelectBookRange('p384_410')}
              />
            )}
            {bookRange === 'p384_410' && (
              <Pages384To410View
                accent={accent}
                completedChapters={completedP384To410}
                onToggleChapter={handleToggleP384To410}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages411To431={() => handleSelectBookRange('p411_431')}
              />
            )}
            {bookRange === 'p411_431' && (
              <Pages411To431View
                accent={accent}
                completedChapters={completedP411To431}
                onToggleChapter={handleToggleP411To431}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages432To452={() => handleSelectBookRange('p432_452')}
              />
            )}
            {bookRange === 'p432_452' && (
              <Pages432To452View
                accent={accent}
                completedChapters={completedP432To452}
                onToggleChapter={handleToggleP432To452}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages453To473={() => handleSelectBookRange('p453_473')}
              />
            )}
            {bookRange === 'p453_473' && (
              <Pages453To473View
                accent={accent}
                completedChapters={completedP453To473}
                onToggleChapter={handleToggleP453To473}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages474To494={() => handleSelectBookRange('p474_494')}
              />
            )}
            {bookRange === 'p474_494' && (
              <Pages474To494View
                accent={accent}
                completedChapters={completedP474To494}
                onToggleChapter={handleToggleP474To494}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages495To520={() => handleSelectBookRange('p495_520')}
              />
            )}
            {bookRange === 'p495_520' && (
              <Pages495To520View
                accent={accent}
                completedChapters={completedP495To520}
                onToggleChapter={handleToggleP495To520}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
                onOpenPages521To542={() => handleSelectBookRange('p521_542')}
              />
            )}
            {bookRange === 'p521_542' && (
              <Pages521To542View
                accent={accent}
                completedChapters={completedP521To542}
                onToggleChapter={handleToggleP521To542}
                onNavigate={handleSelectTab}
                onDecodeWord={handleDecodeWord}
              />
            )}
          </div>
        )}

        {activeTab === 'curriculum' && (
          <CurriculumView
            selectedLessonId={selectedLessonId}
            onSelectLesson={setSelectedLessonId}
            completedLessons={completedLessons}
            onToggleComplete={handleToggleComplete}
            accent={accent}
            onDecodeWord={handleDecodeWord}
          />
        )}

        {activeTab === 'mindmaps' && (
          <MindmapHub accent={accent} onDecodeWord={handleDecodeWord} />
        )}

        {activeTab === 'decoder' && (
          <WordDecoderLab
            initialWord={decoderWord}
            accent={accent}
            onChangeAccent={setAccent}
          />
        )}

        {activeTab === 'ipa' && (
          <IpaChartView accent={accent} onDecodeWord={handleDecodeWord} />
        )}

        {activeTab === 'quiz' && (
          <PracticeQuizView
            accent={accent}
            bestScore={bestQuizScore}
            onUpdateBestScore={setBestQuizScore}
            onDecodeWord={handleDecodeWord}
          />
        )}
      </div>

      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div>
            Nội dung xây dựng theo sách{' '}
            <strong className="font-semibold text-slate-700">
              Quy luật Đánh vần Tiếng Anh
            </strong>{' '}
            (Nguyễn Ngọc Nam · 13 Phần · 163 Bài).
          </div>
          <div>Mẹo: Nhấn nút loa trên mỗi từ để nghe phát âm giọng Anh–Anh / Anh–Mỹ.</div>
        </div>
      </footer>
    </div>
  );
}
