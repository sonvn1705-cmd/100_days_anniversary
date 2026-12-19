import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { MailOpen, Feather, Sparkles } from 'lucide-react';
import { STORY_CONFIG } from '../config/story';
import { FishAndCatEmblem } from './FishAndCatEmblem';

interface EnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const EnvelopeSection: React.FC<EnvelopeProps> = ({ isOpen, onOpen }) => {
  const [isOpening, setIsOpening] = useState<boolean>(false);

  const handleOpen = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);

    // Warm golden confetti sparkle
    try {
      confetti({
        particleCount: 48,
        spread: 68,
        origin: { y: 0.62 },
        colors: ['#C9AE78', '#F5F0E5', '#8A9B83', '#EFE8D8', '#FAF7F0'],
        disableForReducedMotion: true,
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsOpening(false);
      onOpen();

      // Smooth scroll into the handwritten letter
      setTimeout(() => {
        const letterElement = document.getElementById('letter-section');
        if (letterElement) {
          letterElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }, 1100);
  };

  return (
    <section
      id="envelope-section"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 overflow-hidden bg-gradient-to-b from-[#12352C] via-[#173F35] to-[#12352C]"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-between"
      >
        <div className="w-96 h-96 -ml-28 rounded-full bg-[#8A9B83]/25 blur-3xl" />
        <div className="w-[500px] h-[500px] -mr-32 rounded-full bg-[#C9AE78]/20 blur-3xl" />
      </div>

      {/* Header kicker */}
      <div className="text-center z-20 mb-6 sm:mb-8 max-w-xl transition-all duration-700">
        <span className="text-xs uppercase tracking-[0.35em] font-sans text-[#C9AE78] font-medium drop-shadow-[0_0_8px_rgba(201,174,120,0.5)]">
          A Little Christmas Letter · 2026
        </span>
        <h1 className="mt-3 text-3xl sm:text-5xl md:text-6xl font-serif-title font-medium tracking-wide text-[#F5F0E5] text-balance drop-shadow-md">
          {STORY_CONFIG.envelope.salutation}
        </h1>
        <p className="mt-2 text-sm sm:text-base font-serif-body text-[#8A9B83] italic max-w-md mx-auto">
          {STORY_CONFIG.envelope.subtitle}
        </p>
      </div>

      {/* The Tactile Envelope with Glowing Golden Borders & Gentle Float */}
      <div
        className={`relative z-20 w-full max-w-md sm:max-w-lg aspect-[1.45/1] perspective-[1200px] transition-transform duration-700 ${
          !isOpen && !isOpening ? 'animate-float' : ''
        }`}
      >
        {/* Soft shadow underneath */}
        <div className="absolute -bottom-6 inset-x-8 h-12 bg-black/50 blur-xl rounded-full" />

        {/* Envelope Body with Glowing Border */}
        <div
          className={`relative w-full h-full rounded-2xl bg-[#EFE8D8] border-2 glow-gold-border paper-shadow overflow-hidden transition-all duration-700 ${
            isOpen ? 'scale-98 opacity-95' : 'hover:scale-[1.02]'
          }`}
          style={{
            backgroundImage: `
              radial-gradient(#806b54 0.6px, transparent 0.6px),
              radial-gradient(#c9ae78 0.4px, #EFE8D8 0.4px)
            `,
            backgroundSize: '24px 24px',
            backgroundPosition: '0 0, 12px 12px',
          }}
        >
          {/* Subtle inner glowing gold outline */}
          <div className="absolute inset-3 border border-[#C9AE78]/60 rounded-xl pointer-events-none shadow-[inset_0_0_8px_rgba(201,174,120,0.25)]" />
          <div className="absolute inset-4 border border-[#C9AE78]/30 rounded-lg pointer-events-none" />

          {/* Letter Peek Sliding Out Animation */}
          <div
            className={`absolute inset-x-8 bottom-4 h-3/4 aged-paper-texture rounded-t-xl border border-[#C9AE78]/60 shadow-md p-6 flex flex-col justify-between transition-transform duration-1000 ease-out z-10 ${
              isOpen || isOpening ? '-translate-y-24 shadow-2xl' : 'translate-y-4'
            }`}
          >
            <div className="flex items-center justify-between border-b border-[#C9AE78]/40 pb-2">
              <span className="font-handwriting text-base text-[#173F35]">
                From Minou to Fisch
              </span>
              <span className="text-[11px] font-sans text-[#806B54]">14.09 · 22.12</span>
            </div>
            <div className="space-y-2 my-auto opacity-75">
              <p className="font-handwriting text-xs sm:text-sm text-[#173F35]/70 line-clamp-3 italic">
                "Hôm nay là ngày thứ một trăm chúng mình cùng nhau bước qua chặng đường này..."
              </p>
            </div>
            <div className="text-right">
              <span className="font-handwriting text-lg text-[#173F35]">Minou</span>
            </div>
          </div>

          {/* Envelope Flap Triangles (Visual folds) */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {/* Left side triangle fold */}
            <div
              className="absolute left-0 inset-y-0 w-1/2 bg-[#E9E1D0]/75 border-r border-[#C9AE78]/30"
              style={{ clipPath: 'polygon(0 0, 0 100%, 100% 50%)' }}
            />
            {/* Right side triangle fold */}
            <div
              className="absolute right-0 inset-y-0 w-1/2 bg-[#E6DEC8]/70 border-l border-[#C9AE78]/30"
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 50%)' }}
            />
            {/* Bottom triangle fold */}
            <div
              className="absolute inset-x-0 bottom-0 h-1/2 bg-[#E2D9C2]/90 border-t border-[#C9AE78]/30"
              style={{ clipPath: 'polygon(0 100%, 100% 100%, 50% 0)' }}
            />
          </div>

          {/* Top Flap (Animated opening fold) */}
          <div
            className={`absolute inset-x-0 top-0 h-1/2 origin-top transition-transform duration-800 ease-in-out z-25 ${
              isOpen || isOpening
                ? 'rotate-x-180 bg-[#D8CEB4] pointer-events-none'
                : 'rotate-x-0 bg-[#ECE4D2]'
            }`}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              transformStyle: 'preserve-3d',
            }}
          />

          {/* Central Wax Seal Stamp with Radiant Candlelight Aura */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 transition-transform duration-500">
            <button
              type="button"
              onClick={handleOpen}
              disabled={isOpening || isOpen}
              aria-label="Nhấn để mở bức thư và phát nhạc tự động"
              className={`group relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full transition-all duration-500 cursor-pointer focus:outline-none ${
                isOpen
                  ? 'scale-75 opacity-0 pointer-events-none'
                  : 'hover:scale-108 active:scale-95'
              }`}
            >
              {/* Outer Golden Glow Aura */}
              <div className="absolute -inset-2 rounded-full bg-[#C9AE78]/30 blur-md group-hover:bg-[#C9AE78]/50 animate-pulse transition-all" />

              {/* Deep green wax circle with tactile edge and glowing rim */}
              <div className="absolute inset-0 rounded-full bg-[#173F35] wax-seal-shadow border-2 border-[#C9AE78]" />

              {/* Decorative wax drip irregularity */}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#173F35] wax-seal-shadow opacity-85" />
              <div className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-[#173F35] wax-seal-shadow opacity-75" />

              {/* Wax Seal Inner Crest: Fish & Cat */}
              <div className="relative z-10 flex flex-col items-center justify-center p-2 text-[#C9AE78] group-hover:text-[#F5F0E5] transition-colors">
                <FishAndCatEmblem size="sm" variant="gold" />
                <span className="text-[9px] uppercase tracking-wider font-sans font-semibold mt-0.5 text-[#C9AE78]">
                  Minou · Fisch
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Button & Author Subtitle */}
      <div className="mt-8 text-center z-20 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={handleOpen}
          disabled={isOpening || isOpen}
          className={`group inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer shadow-lg active:scale-98 focus:outline-none ${
            isOpen
              ? 'bg-[#173F35]/80 text-[#C9AE78] border border-[#C9AE78]/50 shadow-[0_0_15px_rgba(201,174,120,0.3)]'
              : 'bg-[#C9AE78] text-[#12352C] hover:bg-[#D5BE8D] shadow-[0_0_20px_rgba(201,174,120,0.45)] hover:shadow-[0_0_30px_rgba(201,174,120,0.65)]'
          }`}
        >
          {isOpen ? (
            <>
              <MailOpen className="w-4 h-4 text-[#C9AE78]" />
              <span>Lá thư đã mở — Cuộn để đọc</span>
            </>
          ) : (
            <>
              <Feather className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              <span className="font-serif-title text-base sm:text-lg font-semibold tracking-normal">
                {STORY_CONFIG.envelope.buttonText}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#12352C]/70 group-hover:rotate-12 transition-transform" />
            </>
          )}
        </button>

        <p className="text-xs font-serif-body text-[#8A9B83]/90 italic">
          {STORY_CONFIG.envelope.authorNote}
        </p>
      </div>

      {/* Smooth scroll indicator when opened */}
      {isOpen && (
        <div className="mt-8 z-20 animate-bounce text-xs font-sans text-[#C9AE78] flex flex-col items-center gap-1 drop-shadow-[0_0_8px_rgba(201,174,120,0.6)]">
          <span>Khám phá lá thư bên dưới</span>
          <span className="text-base">↓</span>
        </div>
      )}
    </section>
  );
};
