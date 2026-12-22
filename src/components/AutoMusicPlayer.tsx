import React, { useEffect, useRef, useCallback, useMemo, useState } from 'react';
import { STORY_CONFIG } from '../config/story';

interface AutoMusicPlayerProps {
  shouldPlay: boolean;
}

const BASE_URL = import.meta.env.BASE_URL || './';

/**
 * Tạo danh sách URL ứng viên cho tệp nhạc để hoạt động ổn định cả khi chạy local
 * lẫn khi build/deploy lên GitHub Pages (kể cả subpath /<repo>/).
 */
const buildAudioCandidates = (rawSrc: string): string[] => {
  const trimmed = rawSrc.trim();
  if (!trimmed) return [];

  if (/^(https?:\/\/|data:|blob:)/i.test(trimmed)) {
    return [trimmed];
  }

  const normalized = trimmed.replace(/^(\.\/|\/)+/, '');
  const cleanBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;

  const rawCandidates = [
    `./${normalized}`,
    `${cleanBase}${normalized}`,
  ];

  const seenResolved = new Set<string>();
  const uniqueCandidates: string[] = [];

  for (const candidate of rawCandidates) {
    let resolvedKey = candidate;
    if (typeof window !== 'undefined') {
      try {
        resolvedKey = new URL(candidate, window.location.href).href;
      } catch {
        resolvedKey = candidate;
      }
    }
    if (!seenResolved.has(resolvedKey)) {
      seenResolved.add(resolvedKey);
      uniqueCandidates.push(candidate);
    }
  }

  return uniqueCandidates;
};

export const AutoMusicPlayer: React.FC<AutoMusicPlayerProps> = ({ shouldPlay }) => {
  const candidates = useMemo(() => buildAudioCandidates(STORY_CONFIG.audio.src), []);
  const [candidateIndex, setCandidateIndex] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const isSynthRunningRef = useRef<boolean>(false);

  const allCandidatesFailed = candidateIndex >= candidates.length;
  const activeSrc = allCandidatesFailed ? undefined : candidates[candidateIndex];

  const stopChimeMelody = useCallback(() => {
    isSynthRunningRef.current = false;
    if (synthTimerRef.current) {
      clearTimeout(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  }, []);

  // Gentle music-box fallback for "Silent Night" (chỉ dùng khi tất cả đường dẫn nhạc thật đều lỗi)
  const startChimeMelody = useCallback(() => {
    if (isSynthRunningRef.current) return;
    isSynthRunningRef.current = true;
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
        ctx.resume().catch(() => {});
      }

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
        if (!isSynthRunningRef.current || !audioCtxRef.current || audioCtxRef.current.state === 'closed') {
          return;
        }
        const currentContext = audioCtxRef.current;
        const osc = currentContext.createOscillator();
        const gain = currentContext.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[noteIndex % notes.length], currentContext.currentTime);

        const currentVol = 0.08;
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
      isSynthRunningRef.current = false;
    }
  }, []);

  const attemptPlay = useCallback(() => {
    if (!shouldPlay) return;

    if (allCandidatesFailed) {
      startChimeMelody();
      return;
    }

    const audioEl = audioRef.current;
    if (!audioEl || !activeSrc) return;

    stopChimeMelody();
    audioEl.volume = 0.35;

    const playPromise = audioEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          isPlayingRef.current = true;
        })
        .catch((err: unknown) => {
          const errorName = err instanceof DOMException ? err.name : '';
          // Không chuyển sang nhạc mặc định nếu trình duyệt chỉ tạm chặn autoplay hoặc đang nạp lại file
          if (errorName === 'NotAllowedError' || errorName === 'AbortError') {
            isPlayingRef.current = false;
            return;
          }
          // Với lỗi nguồn phát thật sự (NotSupportedError...), thử đường dẫn ứng viên tiếp theo
          setCandidateIndex((prev) => (prev < candidates.length ? prev + 1 : prev));
        });
    }
  }, [shouldPlay, allCandidatesFailed, activeSrc, candidates.length, startChimeMelody, stopChimeMelody]);

  const handleAudioError = useCallback(
    (e: React.SyntheticEvent<HTMLAudioElement>) => {
      const failedSrc = e.currentTarget.getAttribute('src');
      if (activeSrc && failedSrc === activeSrc) {
        setCandidateIndex((prev) => (prev < candidates.length ? prev + 1 : prev));
      }
    },
    [activeSrc, candidates.length]
  );

  // Nạp lại nguồn khi đổi sang ứng viên kế tiếp và phát khi được kích hoạt
  useEffect(() => {
    if (!allCandidatesFailed && audioRef.current && candidateIndex > 0) {
      audioRef.current.load();
    }
    if (shouldPlay) {
      attemptPlay();
    }
  }, [candidateIndex, allCandidatesFailed, shouldPlay, attemptPlay]);

  // Nếu trình duyệt tạm chặn phát tự động, thử phát lại ở tương tác kế tiếp của người dùng
  useEffect(() => {
    if (!shouldPlay) return;

    const handleInteractionRetry = () => {
      if (!isPlayingRef.current || (audioRef.current && audioRef.current.paused && !allCandidatesFailed)) {
        attemptPlay();
      }
    };

    window.addEventListener('click', handleInteractionRetry);
    window.addEventListener('touchstart', handleInteractionRetry);
    window.addEventListener('keydown', handleInteractionRetry);

    return () => {
      window.removeEventListener('click', handleInteractionRetry);
      window.removeEventListener('touchstart', handleInteractionRetry);
      window.removeEventListener('keydown', handleInteractionRetry);
    };
  }, [shouldPlay, allCandidatesFailed, attemptPlay]);

  useEffect(() => {
    return () => {
      stopChimeMelody();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopChimeMelody]);

  if (!activeSrc) {
    return null;
  }

  return (
    <audio
      ref={audioRef}
      src={activeSrc}
      loop
      preload="auto"
      onPlaying={() => {
        isPlayingRef.current = true;
      }}
      onPause={() => {
        isPlayingRef.current = false;
      }}
      onError={handleAudioError}
    />
  );
};
