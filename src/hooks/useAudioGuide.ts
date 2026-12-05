import { useCallback, useEffect, useState } from 'react';
import type { Language } from '../i18n/types';

/**
 * Provides simple browser speech-synthesis audio guidance for users with
 * limited literacy or visual fatigue, with honest fallback if unavailable.
 */
export function useAudioGuide(language: Language) {
  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [isSupported]);

  const speak = useCallback(
    (text: string, unsupportedNote: string) => {
      if (!isSupported) {
        setStatusMessage(unsupportedNote);
        return;
      }

      if (isSpeaking) {
        stop();
        return;
      }

      setStatusMessage(null);
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const targetPrefix = language === 'kn' ? 'kn' : 'en-IN';
      const fallbackPrefix = language === 'kn' ? 'kn' : 'en';

      const matchedVoice =
        voices.find((voice) => voice.lang.toLowerCase().startsWith(targetPrefix.toLowerCase())) ||
        voices.find((voice) => voice.lang.toLowerCase().startsWith(fallbackPrefix));

      if (language === 'kn' && !matchedVoice && voices.length > 0) {
        // Inform Kannada users honestly if the device lacks a Kannada TTS voice.
        setStatusMessage(unsupportedNote);
      }

      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.lang = language === 'kn' ? 'kn-IN' : 'en-IN';
      utterance.rate = 0.92;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => {
        setIsSpeaking(false);
        setStatusMessage(unsupportedNote);
      };

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [isSpeaking, isSupported, language, stop]
  );

  // Stop active playback cleanly if the user switches language or unmounts.
  useEffect(() => {
    stop();
    setStatusMessage(null);
  }, [language, stop]);

  useEffect(() => stop, [stop]);

  return { isSpeaking, isSupported, statusMessage, speak, stop };
}
