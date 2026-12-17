import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItem, LanguageCode } from '../types/campaign';
import { EditorialArtPlate } from './CampaignWordmark';

interface GallerySectionProps {
  gallery: GalleryItem[];
  language: LanguageCode;
}

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Campus Architecture',
  'Academic & Knowledge',
  'Community & Service',
];

export const GallerySection: React.FC<GallerySectionProps> = ({ gallery, language }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return gallery;
    return gallery.filter((g) => g.category === selectedCategory);
  }, [gallery, selectedCategory]);

  const activeItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  const goPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const goNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const renderGalleryVisual = (item: GalleryItem) => {
    if (item.imageType === 'photo' && item.src) {
      return (
        <img
          src={item.src}
          alt={item.title}
          style={{ objectPosition: item.objectPosition || 'center center' }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      );
    }
    return <EditorialArtPlate variant={item.plateVariant || 'beacon'} code={item.programmeTag} />;
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FAF9F5] border-b border-[#171064]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div data-reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-[11px] font-mono-code uppercase tracking-[0.22em] text-[#00ADA9] font-semibold">
              {language === 'en' ? '06 / Visual Archive' : '06 / ഫോട്ടോ ഗാലറി'}
            </span>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#171064] mt-2">
              Campus Photography &amp; Campaign Visuals
            </h2>
            <p className="mt-2 text-sm text-[#475069] max-w-2xl">
              Featuring the official Ma&apos;din Academy aerial campus photograph alongside original campaign visual
              concept plates. Concept artwork is clearly labelled and never misrepresented as past event photography.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#171064] text-white'
                    : 'bg-white text-[#475069] border border-[#171064]/12 hover:border-[#009DE0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {filtered.map((item, idx) => {
            const isWide = idx === 0 || idx === 3;
            const spanClass = isWide ? 'lg:col-span-6' : 'lg:col-span-3';
            return (
              <button
                key={item.id}
                data-reveal="card"
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`${spanClass} text-left group relative rounded-2xl overflow-hidden border border-[#171064]/12 bg-white shadow-2xs hover:shadow-lg transition-all cursor-pointer`}
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  {renderGalleryVisual(item)}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D4C]/85 via-[#0B0D4C]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded text-[10px] font-mono-code font-bold uppercase ${
                        item.isRealCampusPhoto
                          ? 'bg-[#FFBC00] text-[#171064]'
                          : 'bg-white/90 text-[#171064]'
                      }`}
                    >
                      {item.isRealCampusPhoto ? 'Campus Photograph' : 'Visual Concept'}
                    </span>
                    <span className="p-1.5 rounded-full bg-white/20 backdrop-blur-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <span className="text-[10px] font-mono-code uppercase tracking-wider text-sky-200 block">
                      {item.programmeTag}
                    </span>
                    <h3 className="font-editorial font-bold text-xl leading-snug mt-0.5">{item.title}</h3>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox with Swipe & Keyboard Navigation */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#080A36]/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (delta > 50) goPrev();
            if (delta < -50) goNext();
            touchStartX.current = null;
          }}
        >
          <div
            className="relative max-w-5xl w-full bg-[#0E115E] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#171064] hover:bg-[#FFBC00] cursor-pointer"
              aria-label="Close gallery lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[55vh] sm:h-[68vh] bg-black/40 flex items-center justify-center">
              {activeItem.imageType === 'photo' && activeItem.src ? (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  style={{ objectPosition: activeItem.objectPosition || 'center center' }}
                  className="w-full h-full object-contain"
                />
              ) : (
                <EditorialArtPlate
                  variant={activeItem.plateVariant || 'beacon'}
                  code={activeItem.programmeTag}
                  className="w-full h-full"
                />
              )}

              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-[#171064] hover:bg-[#FFBC00] shadow-lg cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-[#171064] hover:bg-[#FFBC00] shadow-lg cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 bg-white text-[#15182B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-code text-[#009DE0] font-semibold">
                  <span>{activeItem.category}</span>
                  <span>·</span>
                  <span>{activeItem.isRealCampusPhoto ? 'Official Campus Photo' : 'Campaign Concept Plate'}</span>
                </div>
                <h3 className="font-editorial font-bold text-2xl text-[#171064] mt-0.5">{activeItem.title}</h3>
                <p className="text-sm text-[#475069] mt-1">{activeItem.caption}</p>
              </div>
              <span className="font-mono-code text-xs text-[#475069] shrink-0">
                {(lightboxIndex ?? 0) + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
