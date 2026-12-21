import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { FishAndCatEmblem } from './FishAndCatEmblem';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#0E2821] text-[#8A9B83] py-16 px-4 border-t-2 border-[#C9AE78]/40 shadow-[0_-5px_25px_rgba(0,0,0,0.4)]">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Emblem with Golden Glow */}
        <div className="mb-4 drop-shadow-[0_0_12px_rgba(201,174,120,0.6)]">
          <FishAndCatEmblem size="md" variant="gold" />
        </div>

        <h3 className="font-serif-title text-2xl font-semibold text-[#F5F0E5] tracking-wide">
          Fisch & Minou
        </h3>

        <p className="mt-1 font-serif-body italic text-sm text-[#C9AE78]">
          "100 days, a thousand little feelings, and one Christmas letter."
        </p>

        <p className="mt-3 text-xs font-sans text-[#8A9B83] max-w-md leading-relaxed">
          Kỷ niệm 100 ngày yêu nhau (14.09.2026 – 23.12.2026) và Giáng sinh 25.12.2026.
          Món quà số được tạo bằng trọn vẹn sự dịu dàng và yêu thương.
        </p>

        <div className="mt-6 flex items-center justify-center gap-4 text-xs font-sans">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#173F35] border border-[#C9AE78]/50 text-[#C9AE78] hover:text-[#F5F0E5] hover:border-[#C9AE78] shadow-[0_0_10px_rgba(201,174,120,0.3)] transition-all cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Về đầu phong bì</span>
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-[#C9AE78]/20 w-full flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8A9B83]/70 gap-2">
          <span>With all my love, Minou</span>
          <span className="flex items-center gap-1">
            Dành riêng cho Fisch <Heart className="w-3 h-3 text-[#813F42] fill-[#813F42]" />
          </span>
        </div>
      </div>
    </footer>
  );
};
