import React, { useMemo } from 'react';

interface SnowflakeProps {
  count?: number;
  enableGoldenDust?: boolean;
}

export const Snowfall: React.FC<SnowflakeProps> = ({ count = 28, enableGoldenDust = true }) => {
  // Precompute random flake parameters for stable rendering
  const snowflakes = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${(i * 100) / count + (Math.sin(i * 13) * 3)}%`,
      size: `${2 + (i % 4) * 1.5}px`,
      duration: `${9 + (i % 7) * 2.5}s`,
      delay: `${-(i % 9) * 1.2}s`,
      opacity: 0.25 + ((i % 5) * 0.12),
    }));
  }, [count]);

  const goldenDust = useMemo(() => {
    if (!enableGoldenDust) return [];
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      left: `${5 + (i * 92) / 14}%`,
      top: `${10 + ((i * 37) % 80)}%`,
      size: `${1.5 + (i % 3)}px`,
      duration: `${3 + (i % 4)}s`,
      delay: `${-(i % 5)}s`,
    }));
  }, [enableGoldenDust]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      {/* Soft snowflakes */}
      {snowflakes.map((flake) => (
        <span
          key={`flake-${flake.id}`}
          className="animate-snow absolute rounded-full bg-white/70 shadow-[0_0_6px_rgba(255,255,255,0.7)]"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
          }}
        />
      ))}

      {/* Warm champagne / gold dust motes */}
      {goldenDust.map((dust) => (
        <span
          key={`dust-${dust.id}`}
          className="animate-sparkle absolute rounded-full bg-[#C9AE78]"
          style={{
            left: dust.left,
            top: dust.top,
            width: dust.size,
            height: dust.size,
            boxShadow: '0 0 8px #C9AE78',
            animationDuration: dust.duration,
            animationDelay: dust.delay,
          }}
        />
      ))}
    </div>
  );
};
