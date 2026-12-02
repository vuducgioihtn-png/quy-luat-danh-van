export type Accent = 'en-GB' | 'en-US';

let currentUtterance: SpeechSynthesisUtterance | null = null;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  currentUtterance = null;
}

export function speakEnglish(
  text: string,
  options?: {
    accent?: Accent;
    slow?: boolean;
    onStart?: () => void;
    onEnd?: () => void;
  }
): void {
  if (!isSpeechSupported() || !text.trim()) {
    options?.onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const accent = options?.accent ?? 'en-GB';
  utterance.lang = accent;
  utterance.rate = options?.slow ? 0.62 : 0.94;
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    const exactMatch = voices.find(
      (v) => v.lang.toLowerCase() === accent.toLowerCase() && !v.name.toLowerCase().includes('compact')
    );
    const prefixMatch = voices.find((v) =>
      v.lang.toLowerCase().startsWith(accent.slice(0, 5).toLowerCase())
    );
    const anyEnglish = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    const chosen = exactMatch || prefixMatch || anyEnglish;
    if (chosen) {
      utterance.voice = chosen;
    }
  }

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => {
    currentUtterance = null;
    options?.onEnd?.();
  };
  utterance.onerror = () => {
    currentUtterance = null;
    options?.onEnd?.();
  };

  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}
