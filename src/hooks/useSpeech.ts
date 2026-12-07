import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

const LANG_TO_BCP47: Record<string, string> = {
  en: 'en-US',
  hi: 'hi-IN',
  te: 'te-IN',
  ta: 'ta-IN',
};

export function useSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const { i18n } = useTranslation();

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
    }
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const speak = useCallback(
    (text: string, onEndCallback?: () => void) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }

      // Stop previous utterance
      window.speechSynthesis.cancel();

      const cleanText = text.replace(/<[^>]+>/g, '').trim();
      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      const targetLang = LANG_TO_BCP47[i18n.language] || 'en-US';
      utterance.lang = targetLang;

      // Check if a native voice is available for this language
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice = voices.find(
        (v) => v.lang === targetLang || v.lang.startsWith(i18n.language)
      );
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      // Gentle, calm pacing for senior listeners
      utterance.rate = 0.88;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        if (onEndCallback) onEndCallback();
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [i18n.language]
  );

  const toggle = useCallback(
    (text: string) => {
      if (isSpeaking) {
        stop();
      } else {
        speak(text);
      }
    },
    [isSpeaking, speak, stop]
  );

  return {
    isSpeaking,
    isSupported,
    speak,
    stop,
    toggle,
  };
}
