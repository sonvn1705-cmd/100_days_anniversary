import React from 'react';
import { Star, Sparkles } from 'lucide-react';
import { STORY_CONFIG, calculateDaysTogether } from '../config/story';
import { FishAndCatEmblem } from './FishAndCatEmblem';

export const TimelineSection: React.FC = () => {
  const daysCount = calculateDaysTogether(
    STORY_CONFIG.dates.startDate,
    STORY_CONFIG.dates.countStartDayAsDayOne
  );

  return (
    <section
      id="timeline-section"
      className="relative w-full py-24 px-4 aged-paper-texture text-[#173F35] border-t-2 border-b-2 border-[#C9AE78]/60 shadow-[0_0_25px_rgba(201,174,120,0.2)]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="w-10 h-[1.5px] bg-[#C9AE78] glow-line" />
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#806B54] font-medium drop-shadow-xs">
              100 Days of Us
            </span>
            <span className="w-10 h-[1.5px] bg-[#C9AE78] glow-line" />
          </div>

          <h2 className="mt-2 text-3xl sm:text-4xl font-serif-title font-semibold tracking-wide text-[#173F35]">
            Hành Trình Góp Nhặt Yêu Thương
          </h2>

          {/* Highlight quote */}
          <p className="mt-4 max-w-xl mx-auto font-serif-body text-base sm:text-lg italic text-[#806B54] leading-relaxed">
            "{STORY_CONFIG.timeline.quote}"
          </p>

          {/* Days Counter Badge with Glowing Rim */}
          <div className="mt-6 inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#173F35] text-[#F5F0E5] border-2 border-[#C9AE78] shadow-[0_0_15px_rgba(201,174,120,0.4)] text-xs font-sans">
            <Sparkles className="w-4 h-4 text-[#C9AE78]" />
            <span>
              Tính từ 14.09.2026: <strong className="text-[#C9AE78] font-semibold text-sm">{daysCount} ngày</strong> đồng hành
            </span>
          </div>
        </div>

        {/* Timeline (Horizontal on Desktop md+, Vertical on Mobile) */}
        <div className="relative mt-14 mb-8">
          {/* Glowing Horizontal Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[52px] inset-x-20 h-[2px] bg-gradient-to-r from-[#C9AE78]/30 via-[#C9AE78] to-[#C9AE78]/30 glow-line z-0"
          />

          {/* Glowing Vertical Connecting Line (Mobile) */}
          <div
            aria-hidden="true"
            className="md:hidden absolute left-8 top-8 bottom-8 w-[2px] bg-gradient-to-b from-[#C9AE78]/30 via-[#C9AE78] to-[#C9AE78]/30 glow-line z-0"
          />

          {/* Milestones */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative z-10">
            {STORY_CONFIG.timeline.milestones.map((milestone, index) => {
              return (
                <div
                  key={milestone.label}
                  className="flex flex-row md:flex-col items-start md:items-center gap-6 md:gap-4 group"
                >
                  {/* Milestone Marker Icon Circle with Glowing Border */}
                  <div className="relative flex-shrink-0 w-16 h-16 rounded-full bg-[#FAF7F0] border-2 border-[#C9AE78] shadow-[0_0_15px_rgba(201,174,120,0.45)] flex items-center justify-center text-[#173F35] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(201,174,120,0.7)] transition-all duration-300">
                    {milestone.iconType === 'beginning' && (
                      <div className="flex flex-col items-center">
                        <FishAndCatEmblem size="sm" variant="forest" />
                      </div>
                    )}
                    {milestone.iconType === 'hundred' && (
                      <div className="flex flex-col items-center justify-center">
                        <span className="font-serif-title font-bold text-xl text-[#813F42] drop-shadow-xs">
                          100
                        </span>
                      </div>
                    )}
                    {milestone.iconType === 'christmas' && (
                      <div className="flex flex-col items-center justify-center">
                        <Star className="w-6 h-6 text-[#C9AE78] fill-[#C9AE78]/40" />
                      </div>
                    )}

                    {/* Step index badge with glowing ring */}
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#173F35] text-[#C9AE78] text-[10px] font-sans font-semibold flex items-center justify-center shadow-xs border border-[#C9AE78]/60">
                      {index + 1}
                    </span>
                  </div>

                  {/* Milestone Text Box */}
                  <div className="flex-1 md:text-center pt-1 md:pt-0">
                    <div className="inline-block px-3 py-1 rounded bg-[#EFE8D8] border border-[#C9AE78]/50 text-[11px] font-sans font-medium text-[#806B54] mb-2 shadow-xs">
                      {milestone.date} · {milestone.label}
                    </div>

                    <h3 className="font-serif-title font-semibold text-lg text-[#173F35]">
                      {milestone.title}
                    </h3>

                    <p className="mt-1 font-serif-body text-sm text-[#173F35]/85 leading-relaxed max-w-xs md:mx-auto">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom subtle motto with glowing hairline */}
        <div className="mt-12 text-center pt-8 border-t border-[#C9AE78]/40">
          <p className="text-xs font-sans uppercase tracking-[0.25em] text-[#806B54] drop-shadow-xs">
            Fisch & Minou · Autumn & Winter 2026
          </p>
        </div>
      </div>
    </section>
  );
};
