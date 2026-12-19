import React, { useEffect, useRef, useCallback } from 'react';
import { STORY_CONFIG } from '../config/story';

interface AutoMusicPlayerProps {
  shouldPlay: boolean;
}

export const AutoMusicPlayer: React.FC<AutoMusicPlayerProps> = ({ shouldPlay }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const useSynthesizerRef = useRef<boolean>(false);

  // Gentle music-box fallback for "Silent Night"
  const startChimeMelody = useCallback(() => {
    if (isPlayingRef.current) return;
    isPlayingRef.current = true;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Silent Night notes in Hz
      const notes = [
        392.00, 440.00, 392.00, 329.63,
        392.00, 440.00, 392.00, 329.63,
        587.33, 587.33, 493.88,
        523.25, 523.25, 392.00,
        440.00, 440.00, 523.25, 493.88, 440.00,
        392.00, 440.00, 392.00, 329.63,
        440.00, 440.00, 523.25, 493.88, 440.00,
        392.00, 440.00, 392.00, 329.63,
        587.33, 587.33, 698.46, 587.33, 493.88,
        523.25, 659.25, 523.25, 392.00, 329.63,
        392.00, 349.23, 293.66, 261.63
      ];

      let noteIndex = 0;

      const playNextNote = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') return;
        const currentContext = audioCtxRef.current;
        const osc = currentContext.createOscillator();
        const gain = currentContext.createGain();

        // Music box celesta timbre
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[noteIndex % notes.length], currentContext.currentTime);

        const currentVol = 0.08; // Gentle, warm ambient volume
        gain.gain.setValueAtTime(0.001, currentContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(currentVol, currentContext.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, currentContext.currentTime + 1.8);

        osc.connect(gain);
        gain.connect(currentContext.destination);

        osc.start();
        osc.stop(currentContext.currentTime + 1.85);

        noteIndex = (noteIndex + 1) % notes.length;
        synthTimerRef.current = window.setTimeout(playNextNote, 880);
      };

      playNextNote();
    } catch {
      // AudioContext not supported
    }
  }, []);

  const triggerAudioPlay = useCallback(() => {
    if (useSynthesizerRef.current) {
      startChimeMelody();
      return;
    }

    if (audioRef.current) {
      audioRef.current.volume = 0.35;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            isPlayingRef.current = true;
          })
          .catch(() => {
            // If mp3 file is missing or browser blocked, fall back to synthesized chime
            useSynthesizerRef.current = true;
            startChimeMelody();
          });
      }
    } else {
      startChimeMelody();
    }
  }, [startChimeMelody]);

  // Handle audio error (e.g. 404 mp3 file not found)
  const handleAudioError = () => {
    useSynthesizerRef.current = true;
    if (shouldPlay) {
      startChimeMelody();
    }
  };

  useEffect(() => {
    if (shouldPlay) {
      triggerAudioPlay();
    }
  }, [shouldPlay, triggerAudioPlay]);

  // Also catch the first user click anywhere if shouldPlay was activated
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (shouldPlay && !isPlayingRef.current) {
        triggerAudioPlay();
      }
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, [shouldPlay, triggerAudioPlay]);

  useEffect(() => {
    return () => {
      if (synthTimerRef.current) {
        clearTimeout(synthTimerRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src={STORY_CONFIG.audio.src}
      loop
      preload="auto"
      onError={handleAudioError}
    />
  );
};
