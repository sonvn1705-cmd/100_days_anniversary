import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift, Sparkles } from 'lucide-react';
import { STORY_CONFIG } from '../config/story';
import { FishAndCatEmblem } from './FishAndCatEmblem';

export const GiftBoxSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isOpening, setIsOpening] = useState<boolean>(false);

  const handleOpenGift = () => {
    if (isOpening || isOpen) return;
    setIsOpening(true);

    // Golden confetti shimmer
    try {
      confetti({
        particleCount: 50,
        spread: 75,
        origin: { y: 0.72 },
        colors: ['#C9AE78', '#F5F0E5', '#8A9B83', '#EFE8D8', '#FAF7F0'],
        disableForReducedMotion: true,
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);
    }, 900);
  };

  return (
    <section
      id="secret-gift-section"
      className="relative w-full py-28 px-4 bg-gradient-to-b from-[#12352C] via-[#173F35] to-[#0E2821] text-[#F5F0E5] overflow-hidden flex flex-col items-center justify-center border-t-2 border-[#C9AE78]/40 shadow-[inset_0_10px_20px_rgba(0,0,0,0.3)]"
    >
      <div className="max-w-2xl w-full mx-auto text-center">
        {/* Section Header */}
        <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#C9AE78] font-medium drop-shadow-[0_0_8px_rgba(201,174,120,0.5)]">
          The Little Secret Gift
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-serif-title font-semibold tracking-wide text-[#F5F0E5]">
          {STORY_CONFIG.secretGift.teaserTitle}
        </h2>
        <p className="mt-2 text-sm sm:text-base font-serif-body text-[#8A9B83] italic max-w-md mx-auto">
          {STORY_CONFIG.secretGift.teaserPrompt}
        </p>

        {/* 3D Gift Box with Glowing Borders */}
        <div className="relative mt-14 mb-8 flex flex-col items-center justify-center">
          {/* Candlelight aura underneath */}
          <div
            aria-hidden="true"
            className={`w-72 h-24 rounded-full transition-all duration-700 blur-2xl ${
              isOpen ? 'bg-[#C9AE78]/35 scale-125' : 'bg-black/50'
            }`}
          />

          {/* Gift Box Body */}
          <div className="relative w-56 sm:w-64 aspect-square">
            {/* Box Lid (Opens up & tilts with glowing gold border) */}
            <div
              className={`absolute inset-x-0 -top-3 h-14 bg-[#173F35] rounded-t-xl border-2 border-[#C9AE78] shadow-[0_0_20px_rgba(201,174,120,0.5)] z-30 transition-all duration-700 ease-out origin-top ${
                isOpen || isOpening
                  ? '-translate-y-28 rotate-[-14deg] opacity-70'
                  : 'hover:-translate-y-1'
              }`}
            >
              {/* Lid Ribbon Horizontal */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-[#C9AE78] border-l border-r border-[#EFE8D8]/40 shadow-xs" />

              {/* Champagne Bow on Top with Glow */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-center justify-center z-40">
                <div className="relative flex items-center">
                  <div className="w-6 h-6 rounded-full border-2 border-[#C9AE78] bg-[#D5BE8D] -mr-1 rotate-[-25deg] shadow-[0_0_8px_rgba(201,174,120,0.5)]" />
                  <div className="w-4 h-4 rounded-full bg-[#C9AE78] border border-[#EFE8D8] z-10 shadow-xs" />
                  <div className="w-6 h-6 rounded-full border-2 border-[#C9AE78] bg-[#D5BE8D] -ml-1 rotate-[25deg] shadow-[0_0_8px_rgba(201,174,120,0.5)]" />
                </div>
              </div>
            </div>

            {/* Box Bottom Base with Glowing Rim */}
            <div className="absolute inset-x-2 top-8 bottom-0 bg-[#12352C] rounded-b-xl border-2 border-[#C9AE78] shadow-[0_0_25px_rgba(201,174,120,0.4)] overflow-hidden z-20 flex items-center justify-center">
              {/* Vertical Ribbon */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-[#C9AE78] shadow-[0_0_10px_rgba(201,174,120,0.4)]" />
              {/* Horizontal Ribbon */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 bg-[#C9AE78] shadow-[0_0_10px_rgba(201,174,120,0.4)]" />

              {/* Glowing Corner Studs */}
              <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-[#C9AE78] shadow-[0_0_6px_#C9AE78]" />
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#C9AE78] shadow-[0_0_6px_#C9AE78]" />
              <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-[#C9AE78] shadow-[0_0_6px_#C9AE78]" />
              <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-[#C9AE78] shadow-[0_0_6px_#C9AE78]" />
            </div>

            {/* Unveiled Secret Parchment Note with Torn Deckled Edges, Aged Texture & Glowing Border */}
            <div
              className={`absolute inset-x-[-20px] sm:inset-x-[-35px] bottom-4 torn-paper-edge aged-paper-texture text-[#173F35] glow-card p-6 sm:p-7 transition-all duration-1000 ease-out z-35 ${
                isOpen
                  ? 'translate-y-[-24px] opacity-100 scale-100 shadow-[0_0_35px_rgba(201,174,120,0.55)]'
                  : 'translate-y-12 opacity-0 pointer-events-none scale-90'
              }`}
            >
              {/* Inner golden margin */}
              <div className="absolute inset-4 border border-[#C9AE78]/50 rounded pointer-events-none shadow-[inset_0_0_8px_rgba(201,174,120,0.2)]" />

              <div className="text-center pb-3 border-b border-[#C9AE78]/40">
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#806B54]">
                  {STORY_CONFIG.secretGift.secretPlaceholderTag}
                </span>
                <h3 className="font-serif-title font-semibold text-lg sm:text-xl text-[#173F35]">
                  {STORY_CONFIG.secretGift.secretNoteTitle}
                </h3>
              </div>

              {/* Secret Message Body (Clean and direct from story.ts, no edit button) */}
              <div className="my-5 text-center">
                <p className="font-handwriting text-base sm:text-lg leading-relaxed text-[#173F35] italic">
                  "{STORY_CONFIG.secretGift.secretMessage}"
                </p>
              </div>

              {/* Final sign off with Fish & Cat */}
              <div className="pt-3 border-t border-[#C9AE78]/40 flex flex-col items-center justify-center">
                <p className="font-handwriting text-2xl text-[#173F35] font-semibold">
                  {STORY_CONFIG.secretGift.signOff}
                </p>
                <div className="mt-2">
                  <FishAndCatEmblem size="sm" variant="forest" />
                </div>
                <span className="text-[10px] font-sans text-[#806B54] mt-1 italic">
                  Fisch & Minou · Forever
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button with Radiant Golden Glow */}
        {!isOpen && (
          <button
            type="button"
            onClick={handleOpenGift}
            disabled={isOpening}
            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#C9AE78] text-[#12352C] font-serif-title font-semibold text-base sm:text-lg tracking-wide hover:bg-[#D5BE8D] shadow-[0_0_20px_rgba(201,174,120,0.5)] hover:shadow-[0_0_35px_rgba(201,174,120,0.75)] transition-all duration-300 cursor-pointer active:scale-98 focus:outline-none"
          >
            <Gift className="w-5 h-5 text-[#12352C] group-hover:rotate-12 transition-transform" />
            <span>{STORY_CONFIG.secretGift.openButtonText}</span>
            <Sparkles className="w-4 h-4 text-[#12352C]/70" />
          </button>
        )}
      </div>
    </section>
  );
};
