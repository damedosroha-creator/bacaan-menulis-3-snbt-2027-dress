import { useCallback, useEffect, useRef, useState } from 'react';
import { detectSpeechLanguage, sanitizeForSpeech } from '../utils/irt';

export type NarratorStatus = 'idle' | 'playing' | 'paused';

export interface SpeechNarratorState {
  supported: boolean;
  status: NarratorStatus;
  activeId: string | null;
  activeLang: 'id-ID' | 'en-US' | null;
  play: (text: string, id: string, langOverride?: 'id-ID' | 'en-US') => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

function pickBestVoice(voices: SpeechSynthesisVoice[], lang: 'id-ID' | 'en-US'): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefix = lang === 'id-ID' ? 'id' : 'en';
  const exact = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  if (exact.length > 0) {
    // Prefer natural/neural/Google voices if available
    const natural = exact.find((v) => /natural|neural|google|damayanti|samantha|aria|jenny/i.test(v.name));
    return natural ?? exact[0];
  }
  return null;
}

export function useSpeechNarrator(): SpeechNarratorState {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState<NarratorStatus>('idle');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState<'id-ID' | 'en-US' | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setStatus('idle');
    setActiveId(null);
    setActiveLang(null);
  }, [supported]);

  const play = useCallback(
    (rawText: string, id: string, langOverride?: 'id-ID' | 'en-US') => {
      if (!supported) return;
      const cleaned = sanitizeForSpeech(rawText);
      if (!cleaned) return;

      window.speechSynthesis.cancel();

      const lang = langOverride ?? detectSpeechLanguage(cleaned);
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = lang;
      utterance.rate = lang === 'id-ID' ? 0.96 : 0.94;
      utterance.pitch = 1.0;

      const availableVoices = voicesRef.current.length
        ? voicesRef.current
        : window.speechSynthesis.getVoices();
      const matchedVoice = pickBestVoice(availableVoices, lang);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onend = () => {
        setStatus('idle');
        setActiveId(null);
        setActiveLang(null);
      };
      utterance.onerror = () => {
        setStatus('idle');
        setActiveId(null);
        setActiveLang(null);
      };

      utteranceRef.current = utterance;
      setActiveId(id);
      setActiveLang(lang);
      setStatus('playing');
      window.speechSynthesis.speak(utterance);
    },
    [supported]
  );

  const pause = useCallback(() => {
    if (!supported || status !== 'playing') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  }, [supported, status]);

  const resume = useCallback(() => {
    if (!supported || status !== 'paused') return;
    window.speechSynthesis.resume();
    setStatus('playing');
  }, [supported, status]);

  return {
    supported,
    status,
    activeId,
    activeLang,
    play,
    pause,
    resume,
    stop,
  };
}
