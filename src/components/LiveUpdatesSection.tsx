import React from 'react';
import { Bell, CalendarClock, MapPin, Radio } from 'lucide-react';
import type { LanguageCode, LiveAnnouncement } from '../types/campaign';

interface LiveUpdatesSectionProps {
  announcements: LiveAnnouncement[];
  language: LanguageCode;
  onOpenAdmin: () => void;
}

export const LiveUpdatesSection: React.FC<LiveUpdatesSectionProps> = ({
  announcements,
  language,
  onOpenAdmin,
}) => {
  const featured = announcements.find((a) => a.featured) || announcements[0];
  const rest = announcements.filter((a) => a.id !== featured?.id);

  const badgeStyles = (cat: LiveAnnouncement['category']) => {
    switch (cat) {
      case 'Notice':
        return 'bg-[#171064] text-white';
      case 'Programme Update':
        return 'bg-[#00ADA9]/15 text-[#007B78] border border-[#00ADA9]/35';
      case 'Reminder':
        return 'bg-[#FFBC00]/25 text-[#7A5400] border border-[#FFBC00]/50';
      default:
        return 'bg-[#009DE0]/15 text-[#0074A8] border border-[#009DE0]/35';
    }
  };

  return (
    <section id="updates" className="py-16 sm:py-24 bg-white border-b border-[#171064]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div data-reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] font-mono-code uppercase tracking-[0.22em] text-[#009DE0] font-semibold">
              {language === 'en' ? '05 / Campaign Dispatch' : '05 / ലൈവ് അപ്ഡേറ്റുകൾ'}
            </span>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#171064] mt-2">
              Campaign Updates &amp; Official Notices
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FAF9F5] border border-[#171064]/12 text-xs text-[#475069] font-medium">
              <Radio className="w-3.5 h-3.5 text-[#00ADA9]" />
              <span>Simulated Demo Feed · Editable in Admin</span>
            </span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="px-3.5 py-2 rounded-lg border border-[#171064]/18 text-xs font-bold text-[#171064] hover:bg-[#FAF9F5] cursor-pointer"
            >
              Publish Update (Admin)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Featured Dispatch */}
          {featured && (
            <article data-reveal className="lg:col-span-6 bg-[#FAF9F5] border border-[#171064]/14 rounded-2xl overflow-hidden shadow-xs">
              {featured.hasPhoto && featured.photoSrc && (
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={featured.photoSrc}
                    alt={featured.photoCaption || featured.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0D4C]/85 to-transparent p-4">
                    <p className="text-xs text-white/90">{featured.photoCaption}</p>
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#FFBC00] text-[#171064] text-[10px] font-mono-code font-bold uppercase">
                    Featured Update · Demo
                  </span>
                </div>
              )}

              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`px-2.5 py-1 rounded text-[11px] font-bold ${badgeStyles(featured.category)}`}>
                    {featured.category}
                  </span>
                  <span className="text-xs font-mono-code text-[#475069] flex items-center gap-1.5">
                    <CalendarClock className="w-3.5 h-3.5 text-[#009DE0]" />
                    {featured.timestamp}
                  </span>
                </div>

                <h3 className="font-editorial font-bold text-3xl text-[#171064] leading-snug">
                  {featured.title}
                </h3>

                <p className="text-sm sm:text-base text-[#475069] leading-relaxed">{featured.summary}</p>

                <div className="pt-3 border-t border-[#171064]/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                  {featured.venue && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#171064]">
                      <MapPin className="w-3.5 h-3.5 text-[#00ADA9]" />
                      {featured.venue}
                    </span>
                  )}
                  <span className="font-mono-code text-[#007B78] font-bold">
                    Status: {featured.programmeStatus}
                  </span>
                </div>
              </div>
            </article>
          )}

          {/* Chronological Timeline Stream */}
          <div className="lg:col-span-6 relative pl-6 border-l-2 border-[#171064]/12 space-y-6">
            {rest.map((item) => (
              <article
                key={item.id}
                data-reveal="card"
                className="relative bg-white border border-[#171064]/12 rounded-xl p-5 hover:border-[#009DE0] transition-colors shadow-2xs"
              >
                <span className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-white border-2 border-[#009DE0]" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${badgeStyles(item.category)}`}>
                      {item.category}
                    </span>
                    <span className="text-[11px] font-mono-code text-[#00ADA9] font-semibold">
                      {item.programmeStatus}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono-code text-[#475069]">{item.timestamp}</span>
                </div>

                <h4 className="font-editorial font-bold text-xl text-[#171064] leading-snug">{item.title}</h4>
                <p className="mt-1.5 text-sm text-[#475069] leading-relaxed">{item.summary}</p>

                {item.venue && (
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-[#475069]">
                    <Bell className="w-3.5 h-3.5 text-[#FFBC00]" />
                    <span>{item.venue}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
