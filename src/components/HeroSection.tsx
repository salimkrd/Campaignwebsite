import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, CalendarDays, MapPin, Sparkles } from 'lucide-react';
import type { CampaignSettings, LanguageCode } from '../types/campaign';
import { getCountdownParts } from '../utils/calendarUtils';

interface HeroSectionProps {
  settings: CampaignSettings;
  language: LanguageCode;
  onExploreCampaign: () => void;
  onRegisterNow: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  settings,
  language,
  onExploreCampaign,
  onRegisterNow,
}) => {
  const [countdown, setCountdown] = useState(() => getCountdownParts(settings.conferenceDateISO));
  const [activePin, setActivePin] = useState<'academic' | 'courtyard' | 'mosque' | null>('mosque');

  const campusPins = [
    {
      id: 'academic' as const,
      x: '24%',
      y: '62%',
      title: 'Academic Complex',
      detail: 'Ilm Commons & Research Symposia',
    },
    {
      id: 'courtyard' as const,
      x: '47%',
      y: '68%',
      title: 'Central Quadrangle',
      detail: 'Flag Hoisting & Service Pavilions',
    },
    {
      id: 'mosque' as const,
      x: '73%',
      y: '77%',
      title: "Ma'din Grand Mosque",
      detail: 'Spiritual Retreats & Dawn Reflections',
    },
  ];

  useEffect(() => {
    setCountdown(getCountdownParts(settings.conferenceDateISO));
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(settings.conferenceDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [settings.conferenceDateISO]);

  return (
    <section
      id="home"
      className="relative min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#0E115E]"
    >
      {/* Full-Bleed Panoramic Ma'din Academy Campus Aerial Photograph */}
      <img
        src="./assets/campus-aerial.webp"
        alt="Aerial panorama of Ma'din Academy Campus showing the academic buildings, central courtyard, Grand Mosque, and lush surrounding hills"
        className="hero-panorama absolute inset-0 w-full h-full object-cover object-[center_58%]"
      />

      {/* Luminous Top Sky + Subtle Feathered Mid-Hillside Scrim for White Editorial Type + Bottom Footer Scrim */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[28%]"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.0) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-[26%] h-[34%]"
        style={{
          background:
            'radial-gradient(ellipse 65% 85% at 50% 50%, rgba(11,13,76,0.52) 0%, rgba(11,13,76,0.22) 55%, rgba(11,13,76,0.0) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
        style={{
          background:
            'linear-gradient(0deg, rgba(11,13,76,0.90) 0%, rgba(11,13,76,0.52) 52%, rgba(11,13,76,0.0) 100%)',
        }}
      />

      {/* Interactive Architectural Landmark Discovery Pins on the Campus Landscape */}
      <div className="hidden md:block">
        {campusPins.map((pin) => {
          const isSelected = activePin === pin.id;
          return (
            <div
              key={pin.id}
              style={{ left: pin.x, top: pin.y }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <button
                type="button"
                onClick={() => setActivePin(isSelected ? null : pin.id)}
                className={`group relative w-7 h-7 rounded-full border-2 border-white shadow-xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FFBC00] scale-115'
                    : 'bg-[#171064]/85 hover:bg-[#009DE0] hover:scale-110'
                }`}
                aria-label={`Inspect ${pin.title}`}
              >
                <span
                  className={`pointer-events-none absolute inset-0 rounded-full hero-pin-pulse ${
                    isSelected ? 'bg-[#FFBC00]/70' : 'bg-[#009DE0]/60'
                  }`}
                />
                <span
                  className={`relative z-10 w-2 h-2 rounded-full ${
                    isSelected ? 'bg-[#171064]' : 'bg-[#FFBC00]'
                  }`}
                />
              </button>

              {isSelected && (
                <div className="hero-pin-card mt-2.5 -translate-x-1/2 left-1/2 relative w-56 bg-white/95 backdrop-blur-md text-[#171064] rounded-xl px-3.5 py-2.5 shadow-2xl border border-[#171064]/15">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono-code uppercase tracking-wider text-[#009DE0] font-semibold">
                    <MapPin className="w-3 h-3" />
                    <span>Campus Zone</span>
                  </div>
                  <p className="text-xs font-bold leading-tight mt-0.5">{pin.title}</p>
                  <p className="text-[11px] text-[#475069] mt-0.5 leading-snug">{pin.detail}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Top Sky Editorial Composition: Crest + Monumental Title + Exact Tagline */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-7 sm:pt-10">
        {/* Top Metadata Hairline */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#171064]/15">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono-code uppercase tracking-[0.26em] font-bold text-[#171064]">
              {settings.parentBrand}
            </span>
            <span className="text-[#171064]/30">|</span>
            <span className="text-[11px] font-mono-code uppercase tracking-[0.18em] text-[#007D9E] font-semibold">
              {settings.anniversaryLabel} · {settings.anniversaryYears}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 text-[11px] font-mono-code text-[#171064]/80 font-semibold">
            <CalendarDays className="w-3.5 h-3.5 text-[#009DE0]" />
            <span>
              {settings.campaignStartDate} — {settings.campaignEndDate} (PROPOSED)
            </span>
          </div>
        </div>

        {/* Centered Luxury Editorial Lockup */}
        <div className="hero-intro text-center max-w-4xl mx-auto pt-2 sm:pt-3 space-y-3">
          {/* Official Crest Alone — No White Pill, No Extra Text */}
          <div className="flex justify-center">
            <img
              src="./assets/madin-tricennium-logo.png"
              alt="Ma'din Tricennium Official 30th Anniversary Logo"
              className="hero-crest-float h-20 sm:h-24 w-auto object-contain drop-shadow-[0_2px_10px_rgba(255,255,255,0.65)]"
            />
          </div>

          <p className="text-[11px] sm:text-xs font-mono-code uppercase tracking-[0.34em] text-[#FFBC00] font-bold pt-2 [text-shadow:0_2px_10px_rgba(11,13,76,0.95)]">
            {language === 'en'
              ? '30-Day Mega Anniversary Campaign'
              : 'മുപ്പതു ദിന വാർഷിക മെഗാ കാമ്പെയ്ൻ'}
          </p>

          {/* Monumental Campaign Display Title */}
          <h1 className="font-editorial font-bold text-6xl sm:text-7xl lg:text-[6.2rem] leading-[0.88] tracking-tight text-white [text-shadow:0_4px_24px_rgba(11,13,76,0.85)]">
            {settings.campaignName}
          </h1>

          {/* Exact Required Tagline in Italic Editorial Serif */}
          <p className="font-editorial italic font-semibold text-2xl sm:text-3xl lg:text-[2.15rem] text-[#FAF9F5] leading-snug [text-shadow:0_2px_16px_rgba(11,13,76,0.95)]">
            &ldquo;{settings.tagline}&rdquo;
          </p>

          {/* Editorial CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onExploreCampaign}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#171064] hover:bg-[#0e0a45] text-white text-xs sm:text-sm font-bold tracking-[0.12em] uppercase shadow-lg transition-all cursor-pointer"
            >
              <span>{language === 'en' ? 'Explore Campaign' : 'കാമ്പെയ്ൻ കാണുക'}</span>
              <ArrowRight className="w-4 h-4 text-[#FFBC00]" />
            </button>

            <button
              type="button"
              onClick={onRegisterNow}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFBC00] hover:bg-[#eab000] text-[#171064] text-xs sm:text-sm font-extrabold tracking-[0.12em] uppercase shadow-lg transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{language === 'en' ? 'Register Now' : 'രജിസ്റ്റർ ചെയ്യുക'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Perimeter Bar over Lush Foreground (Countdown + Campus Caption + Scroll Trigger) */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-6 sm:pb-8 pt-28 sm:pt-36">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-t border-white/20 pt-5">
          {/* Left: Location & Scroll Cue */}
          <div className="space-y-2 text-white">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#FFBC00]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Ma&apos;din Academy Campus · Swalath Nagar, Malappuram</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreCampaign();
                }}
                className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.22em] text-white/90 hover:text-[#FFBC00] transition-colors"
              >
                <span>Scroll to 30-Day Story</span>
                <ArrowDown className="w-3.5 h-3.5 motion-safe:animate-bounce text-[#FFBC00]" />
              </a>
            </div>
          </div>

          {/* Right: Sleek Translucent Countdown Strip */}
          <div className="bg-[#0B0D4C]/75 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 text-white self-start lg:self-end">
            <div className="flex items-center justify-between gap-6 mb-1.5">
              <span className="text-[10px] font-mono-code uppercase tracking-[0.2em] text-sky-200">
                30th Anniversary Conference Countdown
              </span>
              <span className="text-[10px] font-mono-code text-[#FFBC00] font-semibold">08 FEB 2027</span>
            </div>
            <div className="grid grid-cols-4 gap-3 sm:gap-5 text-center">
              {[
                { label: 'Days', val: countdown.days },
                { label: 'Hrs', val: countdown.hours },
                { label: 'Min', val: countdown.minutes },
                { label: 'Sec', val: countdown.seconds },
              ].map((unit) => (
                <div key={unit.label}>
                  <div className="font-editorial text-2xl sm:text-3xl font-bold leading-none text-white">
                    {String(unit.val).padStart(2, '0')}
                  </div>
                  <div className="text-[9px] font-mono-code uppercase tracking-widest text-sky-200 mt-1">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
