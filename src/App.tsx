/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Snowfall } from './components/Snowfall';
import { AutoMusicPlayer } from './components/AutoMusicPlayer';
import { EnvelopeSection } from './components/EnvelopeSection';
import { LetterSection } from './components/LetterSection';
import { MemoriesSection } from './components/MemoriesSection';
import { TimelineSection } from './components/TimelineSection';
import { ChristmasSection } from './components/ChristmasSection';
import { GiftBoxSection } from './components/GiftBoxSection';
import { Footer } from './components/Footer';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState<boolean>(false);

  // Lock scrolling when letter has not been opened yet
  useEffect(() => {
    if (!isEnvelopeOpen) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isEnvelopeOpen]);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
  };

  return (
    <div
      className={`min-h-screen bg-[#12352C] text-[#F5F0E5] flex flex-col relative selection:bg-[#C9AE78]/30 selection:text-[#F5F0E5] ${
        !isEnvelopeOpen ? 'h-screen overflow-hidden' : ''
      }`}
    >
      {/* Background Winter Atmosphere with Soft Golden Motes */}
      <Snowfall count={34} enableGoldenDust={true} />

      {/* Automatic Background Christmas Music Player (Zero buttons, automated playback) */}
      <AutoMusicPlayer shouldPlay={isEnvelopeOpen} />

      {/* SECTION 1: THE ENVELOPE (Hero gatekeeper with glowing border & float animation) */}
      <EnvelopeSection
        isOpen={isEnvelopeOpen}
        onOpen={handleOpenEnvelope}
      />

      {/* The remaining sections are revealed and unlocked once the letter is opened */}
      <main
        className={`flex-1 w-full transition-opacity duration-1000 ${
          isEnvelopeOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none hidden'
        }`}
      >
        {/* SECTION 2: THE HANDWRITTEN LETTER (Torn deckled edges, aged yellowed parchment, glowing border) */}
        <LetterSection />

        {/* SECTION 3: OUR LITTLE MEMORIES (Polaroids with glowing frames & lightbox) */}
        <MemoriesSection />

        {/* SECTION 4: 100 DAYS OF US (Timeline with glowing gold lines & nodes) */}
        <TimelineSection />

        {/* SECTION 5: MERRY CHRISTMAS, FISCH (Aged festive card with torn edges & glowing aura) */}
        <ChristmasSection />

        {/* SECTION 6: THE LITTLE SECRET GIFT (Glowing 3D gift box with secret note) */}
        <GiftBoxSection />

        {/* Romantic Curatorial Footer */}
        <Footer />
      </main>
    </div>
  );
}
