import React from 'react';
import { Heart, Sparkles, Feather } from 'lucide-react';
import { STORY_CONFIG } from '../config/story';
import { FishAndCatEmblem } from './FishAndCatEmblem';

export const LetterSection: React.FC = () => {
  return (
    <section
      id="letter-section"
      className="relative min-h-screen w-full py-20 sm:py-28 px-3 sm:px-6 bg-[#12352C] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background ambient warm candlelight aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-25 flex justify-center items-center"
      >
        <div className="w-[700px] h-[800px] rounded-full bg-[#C9AE78]/20 blur-3xl animate-pulse-glow" />
      </div>

      {/* Main Handwritten Letter Paper with Torn Deckled Edges & Aged Yellowed Patina */}
      <article className="relative z-20 w-full max-w-3xl torn-paper-edge aged-paper-texture glow-card p-8 sm:p-14 md:p-18 text-[#173F35] transition-all duration-500 my-4">
        {/* Subtle glowing golden inner margin lines simulating vintage writing paper */}
        <div className="absolute inset-6 sm:inset-8 border border-[#C9AE78]/50 rounded pointer-events-none shadow-[inset_0_0_12px_rgba(201,174,120,0.2)]" />
        <div className="absolute inset-7 sm:inset-9 border border-[#C9AE78]/25 rounded pointer-events-none" />

        {/* Top Header & Header Emblem */}
        <header className="relative flex flex-col items-center text-center pb-8 border-b border-[#C9AE78]/40 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-14 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9AE78] to-transparent" />
            <FishAndCatEmblem size="sm" variant="forest" />
            <span className="w-14 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9AE78] to-transparent" />
          </div>

          <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#806B54] font-medium drop-shadow-xs">
            {STORY_CONFIG.letter.heading}
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-serif-title font-semibold tracking-normal text-[#173F35] drop-shadow-xs">
            100 Ngày & Một Bức Thư Giáng Sinh
          </h2>
          <div className="mt-2 flex items-center gap-3 text-xs font-serif-body italic text-[#806B54]">
            <span>{STORY_CONFIG.letter.dateLabel}</span>
            <span>·</span>
            <span>Nắn nót từng dòng từ Minou</span>
          </div>
        </header>

        {/* Letter Greeting (Handwritten / Calligraphy Style) */}
        <div className="font-handwriting text-2xl sm:text-3xl text-[#173F35] mb-6 font-semibold tracking-wide">
          {STORY_CONFIG.letter.openingGreeting}
        </div>

        {/* Letter Body Paragraphs in Warm Handwritten / Serif Cadence */}
        <div className="space-y-6 font-serif-body text-[16.5px] sm:text-[18px] leading-[1.9] text-[#173F35]/95 text-justify">
          {/* Paragraph 1 with Drop Cap */}
          <p className="first-letter:text-5xl first-letter:font-serif-title first-letter:font-semibold first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:text-[#173F35] first-letter:leading-none">
            {STORY_CONFIG.letter.paragraphs[0]}
          </p>

          {/* Paragraph 2 */}
          <p>{STORY_CONFIG.letter.paragraphs[1]}</p>

          {/* Paragraph 3 */}
          <p>{STORY_CONFIG.letter.paragraphs[2]}</p>

          {/* Paragraph 4 */}
          <p>{STORY_CONFIG.letter.paragraphs[3]}</p>

          {/* Paragraph 5 */}
          <p>{STORY_CONFIG.letter.paragraphs[4]}</p>
        </div>

        {/* Vintage Divider with Glowing Line */}
        <div className="my-10 flex items-center justify-center gap-3">
          <span className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9AE78] to-transparent glow-line" />
          <Heart className="w-4 h-4 text-[#813F42] fill-[#813F42]/60 filter drop-shadow-[0_0_6px_rgba(129,63,66,0.5)]" />
          <span className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9AE78] to-transparent glow-line" />
        </div>

        {/* Handwritten Closing & Signature */}
        <footer className="mt-8 flex flex-col items-end text-right">
          <p className="font-serif-title italic text-base sm:text-lg text-[#806B54]">
            {STORY_CONFIG.letter.closingGreeting}
          </p>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-handwriting text-3xl sm:text-4xl text-[#173F35] font-semibold tracking-wider">
              {STORY_CONFIG.letter.signature}
            </span>
            <Feather className="w-4 h-4 text-[#C9AE78]" />
          </div>
          <span className="text-xs font-handwriting text-[#806B54] mt-1 italic">
            Mèo con gửi chú cá nhỏ của mình
          </span>
        </footer>
      </article>
    </section>
  );
};
