import React from 'react';
import { Sparkles, Star, TreePine } from 'lucide-react';
import { STORY_CONFIG } from '../config/story';

export const ChristmasSection: React.FC = () => {
  return (
    <section
      id="christmas-section"
      className="relative w-full py-28 px-4 bg-[#12352C] text-[#F5F0E5] overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Background warm glowing aura like a candlelit window */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#C9AE78]/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow"
      />

      {/* Decorative stars scattered with golden glow */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-50">
        <Star className="absolute top-12 left-10 w-4 h-4 text-[#C9AE78] drop-shadow-[0_0_8px_#C9AE78]" />
        <Star className="absolute top-24 right-16 w-3 h-3 text-[#C9AE78] drop-shadow-[0_0_8px_#C9AE78]" />
        <Star className="absolute bottom-16 left-1/4 w-3.5 h-3.5 text-[#C9AE78] drop-shadow-[0_0_8px_#C9AE78]" />
        <Star className="absolute bottom-28 right-1/4 w-4 h-4 text-[#C9AE78] drop-shadow-[0_0_8px_#C9AE78]" />
      </div>

      <div className="relative z-20 max-w-2xl w-full">
        {/* Christmas Card with Torn Deckled Edges, Aged Parchment & Glowing Border */}
        <div className="relative torn-paper-edge aged-paper-texture text-[#173F35] glow-card p-8 sm:p-14 md:p-16 overflow-hidden">
          {/* Ornate inner glowing border */}
          <div className="absolute inset-5 border border-[#C9AE78]/60 rounded pointer-events-none shadow-[inset_0_0_10px_rgba(201,174,120,0.3)]" />
          <div className="absolute inset-6 border border-[#C9AE78]/30 rounded pointer-events-none" />

          {/* Pinecone & Star Header Motif */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-[#173F35] flex items-center justify-center text-[#C9AE78] border-2 border-[#C9AE78] shadow-[0_0_15px_rgba(201,174,120,0.5)] mb-3">
              <TreePine className="w-7 h-7 text-[#C9AE78]" />
            </div>

            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#806B54] font-medium drop-shadow-xs">
              A Season of Peace and Warmth
            </span>

            <h2 className="mt-2 text-3xl sm:text-4xl font-serif-title font-semibold tracking-wide text-[#173F35] drop-shadow-xs">
              {STORY_CONFIG.christmas.title}
            </h2>

            <div className="mt-3 flex items-center gap-2 text-xs font-serif-body text-[#806B54] italic">
              <span>Đêm đông ấm áp · 25.12.2026</span>
            </div>
          </div>

          {/* Heartfelt holiday message */}
          <div className="space-y-4 font-serif-body text-base sm:text-lg leading-relaxed text-[#173F35]/95 text-center max-w-lg mx-auto">
            {STORY_CONFIG.christmas.cardMessage.map((msg, i) => (
              <p key={i}>{msg}</p>
            ))}
          </div>

          {/* Gentle Christmas blessing badge */}
          <div className="mt-8 pt-6 border-t border-[#C9AE78]/40 text-center">
            <p className="font-serif-title italic text-base sm:text-lg text-[#806B54]">
              "{STORY_CONFIG.christmas.wishes}"
            </p>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-sans text-[#806B54]">
              <Sparkles className="w-3.5 h-3.5 text-[#C9AE78]" />
              <span>Gửi trọn vẹn sự dịu dàng từ Minou</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
