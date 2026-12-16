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
      x: '27%',
      y: '58%',
      title: 'Academic Complex',
      detail: 'Ilm Commons & Research Symposia',
    },
    {
      id: 'courtyard' as const,
      x: '49%',
      y: '66%',
      title: 'Central Quadrangle',
      detail: 'Flag Hoisting & Service Pavilions',
    },
    {
      id: 'mosque' as const,
      x: '73%',
      y: '75%',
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
      className="relative overflow-hidden bg-[#FAF9F5] bg-editorial-grid border-b border-[#171064]/10"
    >
      {/* Subtle architectural curved motif echoing the Tricennium ribbon */}
      <svg
        viewBox="0 0 1440 260"
        className="pointer-events-none absolute top-0 left-0 w-full h-40 opacity-20"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 95 C380 185 780 -25 1440 120"
          fill="none"
          stroke="#009DE0"
          strokeWidth="2.5"
        />
        <path
          d="M0 135 C420 220 840 20 1440 160"
          fill="none"
          stroke="#FFBC00"
          strokeWidth="2"
        />
      </svg>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 lg:pt-10 lg:pb-16">
        {/* Top Editorial Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#171064]/12">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171064] text-white text-[11px] font-mono-code tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FFBC00]" />
              {settings.parentBrand}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[#171064] tracking-wide">
              {settings.anniversaryLabel} — {settings.anniversaryYears}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#475069] font-medium">
            <CalendarDays className="w-3.5 h-3.5 text-[#009DE0]" />
            <span>
              Proposed 30-Day Window: <strong className="text-[#171064]">{settings.campaignStartDate}</strong> to{' '}
              <strong className="text-[#171064]">{settings.campaignEndDate}</strong>
            </span>
          </div>
        </div>

        {/* Asymmetric Editorial Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-8 lg:pt-10">
          {/* Left Column: Layered Institutional Typography & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              {/* Official Logo Frame */}
              <div className="inline-flex items-center gap-4 bg-white px-4 py-3 rounded-xl border border-[#171064]/12 shadow-xs">
                <img
                  src="./assets/madin-tricennium-logo.png"
                  alt="Ma'din Tricennium Official 30th Anniversary Logo"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
                <div className="h-10 w-px bg-[#171064]/12" />
                <div>
                  <p className="text-[11px] font-mono-code uppercase tracking-widest text-[#00ADA9] font-semibold">
                    {settings.anniversaryYears}
                  </p>
                  <p className="text-xs font-bold text-[#171064]">30th Anniversary</p>
                  <p className="text-[11px] text-[#475069]">{settings.organizationName}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-mono-code uppercase tracking-[0.22em] text-[#009DE0] font-semibold mb-2">
                  {language === 'en'
                    ? 'Month-Long Mega Campaign'
                    : 'മുപ്പതു ദിന മെഗാ കാമ്പെയ്ൻ'}
                </p>

                <h1 className="font-editorial font-bold text-5xl sm:text-6xl xl:text-[4.6rem] leading-[0.94] tracking-tight text-[#171064]">
                  {settings.campaignName}
                </h1>

                <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#00ADA9] tracking-wide">
                  {settings.campaignSubtitle}
                </p>
              </div>

              {/* Exact Required Tagline */}
              <blockquote className="border-l-4 border-[#FFBC00] pl-4 py-1">
                <p className="font-editorial italic text-2xl sm:text-3xl text-[#15182B] leading-snug">
                  &ldquo;{settings.tagline}&rdquo;
                </p>
              </blockquote>

              <p className="text-sm sm:text-base text-[#475069] leading-relaxed max-w-xl">
                {language === 'en'
                  ? 'Thirty transformative days of scholarship, community wellness, humanitarian service, youth innovation, and spiritual dialogue leading to the 30th Anniversary Conference.'
                  : 'വൈജ്ഞാനിക, മാനുഷിക, സാംസ്കാരിക, ആത്മീയ സംരംഭങ്ങളുടെ മുപ്പത് ദിനങ്ങൾ 30-ാം വാർഷിക സമ്മേളനത്തിലേക്ക് നയിക്കുന്നു.'}
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={onExploreCampaign}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#171064] hover:bg-[#0e0a45] text-white text-sm font-bold tracking-wide shadow-md transition-all cursor-pointer"
                >
                  <span>{language === 'en' ? 'Explore Campaign' : 'കാമ്പെയ്ൻ കാണുക'}</span>
                  <ArrowRight className="w-4 h-4 text-[#FFBC00]" />
                </button>

                <button
                  type="button"
                  onClick={onRegisterNow}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FFBC00] hover:bg-[#eab000] text-[#171064] text-sm font-extrabold tracking-wide shadow-sm transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{language === 'en' ? 'Register Now' : 'ഇപ്പോൾ രജിസ്റ്റർ ചെയ്യുക'}</span>
                </button>
              </div>
            </div>

            {/* Live Anniversary Conference Countdown */}
            <div className="bg-white border border-[#171064]/12 rounded-xl p-4 shadow-xs">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-mono-code uppercase tracking-wider font-semibold text-[#171064]">
                  Anniversary Conference Countdown
                </span>
                <span className="text-[11px] text-[#009DE0] font-semibold">Target: 08 Feb 2027</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { label: 'Days', val: countdown.days },
                  { label: 'Hours', val: countdown.hours },
                  { label: 'Mins', val: countdown.minutes },
                  { label: 'Secs', val: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="bg-[#FAF9F5] border border-[#171064]/8 rounded-lg py-2 px-1"
                  >
                    <div className="font-mono-code text-xl sm:text-2xl font-bold text-[#171064] leading-none">
                      {String(unit.val).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-[#475069] mt-1 font-semibold">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Cinematic Aerial Campus Photograph Showcase */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[460px] lg:min-h-[560px] rounded-2xl overflow-hidden border border-[#171064]/15 shadow-xl group bg-[#0E115E]">
              {/* Unobstructed High-Resolution Campus Aerial Photo */}
              <img
                src="./assets/campus-aerial.webp"
                alt="Aerial view of Ma'din Academy Campus showing the academic buildings, central courtyard, Grand Mosque, and lush surrounding hills"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />

              {/* Subtle Bottom-Only Gradient for Caption Legibility (preserves sky, hills & buildings) */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B0D4C]/85 via-[#0B0D4C]/35 to-transparent" />

              {/* Interactive Campus Discovery Pins (inspired by editorial map hotspots) */}
              <div className="hidden sm:block">
                {campusPins.map((pin) => {
                  const isSelected = activePin === pin.id;
                  return (
                    <div
                      key={pin.id}
                      style={{ left: pin.x, top: pin.y }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                    >
                      <button
                        type="button"
                        onClick={() => setActivePin(isSelected ? null : pin.id)}
                        className={`w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-transform cursor-pointer ${
                          isSelected
                            ? 'bg-[#FFBC00] scale-115'
                            : 'bg-[#171064]/85 hover:bg-[#009DE0] hover:scale-110'
                        }`}
                        aria-label={`Inspect ${pin.title}`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isSelected ? 'bg-[#171064]' : 'bg-[#FFBC00]'
                          }`}
                        />
                      </button>

                      {isSelected && (
                        <div className="mt-2 -translate-x-1/2 left-1/2 relative w-52 bg-white/95 backdrop-blur-md text-[#171064] rounded-xl p-2.5 shadow-xl border border-[#171064]/15 pointer-events-auto">
                          <p className="text-[11px] font-bold leading-tight">{pin.title}</p>
                          <p className="text-[10px] text-[#475069] mt-0.5 leading-snug">{pin.detail}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Top-Right Subtle Architectural Coordinate Tag */}
              <div className="absolute top-4 right-4 bg-white/92 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-[#171064]/15 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00ADA9]" />
                <span className="text-[11px] font-mono-code font-semibold text-[#171064]">
                  MA&apos;DIN CAMPUS · AERIAL VISTA
                </span>
              </div>

              {/* Bottom Caption Strip inside Frame */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-widest text-[#FFBC00] mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Swalath Nagar, Malappuram, Kerala</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-white/95 max-w-md">
                    Thirty years of educational architecture, community hospitality, and living campus heritage.
                  </p>
                </div>

                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onExploreCampaign();
                  }}
                  className="inline-flex items-center gap-2 self-start sm:self-end px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-xs font-semibold text-white transition-colors"
                >
                  <span>Scroll to Explore</span>
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </a>
              </div>
            </div>

            {/* Subtle 3-part Colour DNA Bar derived from Official Logo */}
            <div className="mt-3 flex items-center justify-between gap-4 text-[11px] text-[#475069] px-1">
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-full bg-[#171064]" title="Deep Navy" />
                <span className="inline-block w-3 h-3 rounded-full bg-[#009DE0]" title="Azure Blue" />
                <span className="inline-block w-3 h-3 rounded-full bg-[#00ADA9]" title="Teal" />
                <span className="inline-block w-3 h-3 rounded-full bg-[#FFBC00]" title="Golden Amber" />
                <span className="font-mono-code uppercase tracking-wider">Tricennium Palette</span>
              </div>
              <span className="font-mono-code hidden sm:inline">9 Projects · 30 Days · 1 Conference</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
