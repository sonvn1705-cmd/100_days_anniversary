import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Camera, Calendar } from 'lucide-react';
import { STORY_CONFIG, PhotoItem } from '../config/story';

export const MemoriesSection: React.FC = () => {
  const [photos] = useState<PhotoItem[]>(STORY_CONFIG.photos);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  const nextPhoto = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) => ((prev! + 1) % photos.length));
  }, [selectedPhotoIndex, photos.length]);

  const prevPhoto = useCallback(() => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) => ((prev! - 1 + photos.length) % photos.length));
  }, [selectedPhotoIndex, photos.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex, nextPhoto, prevPhoto]);

  return (
    <section
      id="memories-section"
      className="relative w-full py-24 px-4 bg-[#173F35] text-[#F5F0E5] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9AE78]/10 rounded-full blur-3xl pointer-events-none"
      />

      {/* Section Header */}
      <div className="max-w-3xl mx-auto text-center mb-14">
        <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#C9AE78] font-medium drop-shadow-[0_0_8px_rgba(201,174,120,0.5)]">
          Our Little Memories
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-serif-title font-semibold tracking-wide text-[#F5F0E5]">
          Những Khoảnh Khắc Nhỏ Bên Nhau
        </h2>
        <p className="mt-2 text-sm sm:text-base font-serif-body text-[#8A9B83] italic max-w-lg mx-auto">
          "Không cần những điều lớn lao, chỉ cần từng khoảnh khắc bình dị đều có cậu ở bên."
        </p>
      </div>

      {/* Polaroid Grid with Glowing Borders */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-center justify-center px-2">
        {photos.map((item, index) => {
          const isFailed = failedImages[item.id];
          const displaySrc = isFailed
            ? item.fallbackIllustration || '/src/assets/images/botanical_pine_engraving_1794060894027.jpg'
            : item.imageSrc;

          return (
            <div
              key={item.id}
              className="flex justify-center transition-transform duration-500 hover:z-20"
              style={{
                transform: `rotate(${item.rotationDeg || 0}deg)`,
              }}
            >
              <div
                onClick={() => openLightbox(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(index);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Xem ảnh: ${item.title}`}
                className="group relative w-full max-w-[310px] aged-paper-texture p-4 pb-6 rounded-lg border-2 border-[#C9AE78]/70 shadow-[0_0_15px_rgba(201,174,120,0.25)] hover:shadow-[0_0_30px_rgba(201,174,120,0.55)] hover:-translate-y-2.5 hover:rotate-0 transition-all duration-300 cursor-pointer focus:outline-none"
              >
                {/* Vintage Tape with Glowing Accent */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#C9AE78]/40 rounded-sm backdrop-blur-xs border-t border-b border-[#C9AE78]/60 shadow-[0_0_8px_rgba(201,174,120,0.4)] z-10"
                />

                {/* Photo Frame Container */}
                <div className="relative aspect-[4/3.8] w-full bg-[#EFE8D8] rounded-sm overflow-hidden border border-[#806B54]/30 shadow-inner">
                  <img
                    src={displaySrc}
                    alt={item.title}
                    onError={() => handleImageError(item.id)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Fallback Notice Overlay if file hasn't been uploaded yet */}
                  {isFailed && (
                    <div className="absolute inset-x-2 bottom-2 bg-[#173F35]/90 backdrop-blur-xs px-2.5 py-1.5 rounded text-[11px] font-sans text-[#F5F0E5] flex items-center justify-between border border-[#C9AE78]/50 shadow-md">
                      <span className="flex items-center gap-1.5 text-[#C9AE78]">
                        <Camera className="w-3 h-3" />
                        {item.placeholderKey}
                      </span>
                      <span className="text-[10px] text-[#F5F0E5]/80">Tranh minh họa</span>
                    </div>
                  )}
                </div>

                {/* Polaroid Caption Area */}
                <div className="mt-4 px-1 text-center">
                  <h3 className="font-serif-title font-semibold text-lg text-[#173F35]">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-serif-body italic text-sm text-[#806B54]">
                    "{item.caption}"
                  </p>
                  {item.date && (
                    <div className="mt-2 text-[11px] font-sans text-[#8A9B83] flex items-center justify-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{item.date}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal with Glowing Border */}
      {selectedPhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh chi tiết"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 z-60 p-2.5 rounded-full bg-[#173F35]/90 border border-[#C9AE78] text-[#C9AE78] hover:text-white hover:bg-[#173F35] shadow-[0_0_15px_rgba(201,174,120,0.4)] transition-all cursor-pointer"
            aria-label="Đóng cửa sổ xem ảnh"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Prev */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-60 p-3 rounded-full bg-[#173F35]/90 border border-[#C9AE78] text-[#C9AE78] hover:text-white shadow-[0_0_15px_rgba(201,174,120,0.4)] transition-all cursor-pointer"
            aria-label="Ảnh trước"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Navigation Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-60 p-3 rounded-full bg-[#173F35]/90 border border-[#C9AE78] text-[#C9AE78] hover:text-white shadow-[0_0_15px_rgba(201,174,120,0.4)] transition-all cursor-pointer"
            aria-label="Ảnh tiếp theo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Content Box with Aged Texture & Glowing Rim */}
          <div
            className="relative max-w-2xl w-full aged-paper-texture p-5 sm:p-7 rounded-2xl glow-card border-2 border-[#C9AE78] text-[#173F35] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full bg-[#EFE8D8] rounded-lg overflow-hidden border border-[#806B54]/30 shadow-inner">
              <img
                src={
                  failedImages[photos[selectedPhotoIndex].id]
                    ? photos[selectedPhotoIndex].fallbackIllustration ||
                      '/src/assets/images/botanical_pine_engraving_1794060894027.jpg'
                    : photos[selectedPhotoIndex].imageSrc
                }
                alt={photos[selectedPhotoIndex].title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Lightbox Caption */}
            <div className="mt-5 text-center">
              <div className="flex items-center justify-center gap-2 text-xs font-sans text-[#8A9B83] mb-1">
                <span>{photos[selectedPhotoIndex].placeholderKey}</span>
                <span>·</span>
                <span>{photos[selectedPhotoIndex].date}</span>
              </div>
              <h3 className="font-serif-title font-semibold text-2xl text-[#173F35]">
                {photos[selectedPhotoIndex].title}
              </h3>
              <p className="mt-1 font-serif-body italic text-base text-[#806B54]">
                "{photos[selectedPhotoIndex].caption}"
              </p>
              <p className="text-[11px] font-sans text-[#8A9B83] mt-3">
                Ảnh {selectedPhotoIndex + 1} trên {photos.length} · Dùng phím mũi tên hoặc Esc
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
