import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CalendarPlus,
  Check,
  Clock,
  MapPin,
  Search,
  Share2,
  Sparkles,
} from 'lucide-react';
import type {
  CampaignSettings,
  LanguageCode,
  ProgrammeStatus,
  ProjectCategory,
  ScheduleProgramme,
} from '../types/campaign';
import { PROJECT_CATEGORIES } from '../config/campaignConfig';
import {
  downloadProgrammeICS,
  formatReadableDate,
  formatShortDayMonth,
  getProgrammeStatus,
} from '../utils/calendarUtils';

interface ScheduleSectionProps {
  settings: CampaignSettings;
  schedule: ScheduleProgramme[];
  language: LanguageCode;
  onRegisterProgramme: (projectId: string, programmeTitle: string) => void;
}

const WEEKS = [
  { id: 0, label: 'All 30 Days' },
  { id: 1, label: 'Week 1 · Days 1–7' },
  { id: 2, label: 'Week 2 · Days 8–14' },
  { id: 3, label: 'Week 3 · Days 15–21' },
  { id: 4, label: 'Week 4 · Days 22–28' },
  { id: 5, label: 'Finale · Days 29–30' },
];

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({
  settings,
  schedule,
  language,
  onRegisterProgramme,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWeek, setSelectedWeek] = useState<number>(0);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | ProgrammeStatus>('All');
  const [clockMode, setClockMode] = useState<'day12-preview' | 'live'>('day12-preview');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const referenceDateISO = useMemo(() => {
    if (clockMode === 'day12-preview') return '2027-01-21';
    return new Date().toISOString().slice(0, 10);
  }, [clockMode]);

  const enrichedSchedule = useMemo(() => {
    return [...schedule]
      .sort((a, b) => a.dayNumber - b.dayNumber || a.startTime.localeCompare(b.startTime))
      .map((item) => ({
        ...item,
        status: getProgrammeStatus(item.date, referenceDateISO),
      }));
  }, [schedule, referenceDateISO]);

  // Build 30-day campaign calendar cells
  const calendarDays = useMemo(() => {
    const [y, m, d] = settings.campaignStartDate.split('-').map(Number);
    const startUtc = Date.UTC(y || 2027, (m || 1) - 1, d || 10);
    return Array.from({ length: 30 }, (_, idx) => {
      const dayNumber = idx + 1;
      const cellDate = new Date(startUtc + idx * 86400000);
      const iso = cellDate.toISOString().slice(0, 10);
      const items = enrichedSchedule.filter((s) => s.dayNumber === dayNumber);
      const status = getProgrammeStatus(iso, referenceDateISO);
      return {
        dayNumber,
        iso,
        dateNum: cellDate.getUTCDate(),
        monthShort: cellDate.toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' }),
        count: items.length,
        status,
      };
    });
  }, [settings.campaignStartDate, enrichedSchedule, referenceDateISO]);

  const filteredSchedule = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedSchedule.filter((item) => {
      if (selectedWeek !== 0 && item.weekNumber !== selectedWeek) return false;
      if (selectedDay !== null && item.dayNumber !== selectedDay) return false;
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (selectedStatus !== 'All' && item.status !== selectedStatus) return false;
      if (q) {
        const hay = `${item.title} ${item.venue} ${item.category} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [enrichedSchedule, selectedWeek, selectedDay, selectedCategory, selectedStatus, searchQuery]);

  const statusCounts = useMemo(() => {
    return {
      Completed: enrichedSchedule.filter((s) => s.status === 'Completed').length,
      Ongoing: enrichedSchedule.filter((s) => s.status === 'Ongoing').length,
      Upcoming: enrichedSchedule.filter((s) => s.status === 'Upcoming').length,
    };
  }, [enrichedSchedule]);

  const handleShare = async (item: ScheduleProgramme) => {
    const shareText = `${settings.campaignName} (Day ${item.dayNumber}, ${formatReadableDate(item.date)}): ${item.title} at ${item.venue}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${settings.campaignName} — ${item.title}`,
          text: shareText,
          url: window.location.href.split('#')[0] + '#schedule',
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setCopiedId(item.id);
        setTimeout(() => setCopiedId(null), 2200);
      }
    } catch {
      // ignore user cancel
    }
  };

  const statusBadgeClass = (status: ProgrammeStatus) => {
    if (status === 'Ongoing') {
      return 'bg-[#00ADA9]/15 text-[#007B78] border-[#00ADA9]/40';
    }
    if (status === 'Completed') {
      return 'bg-slate-100 text-slate-600 border-slate-300/70';
    }
    return 'bg-[#009DE0]/12 text-[#0074A8] border-[#009DE0]/35';
  };

  return (
    <section id="schedule" className="py-16 sm:py-24 bg-white border-b border-[#171064]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Automatic Status Clock Switcher */}
        <div data-reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] font-mono-code uppercase tracking-[0.22em] text-[#00ADA9] font-semibold">
              {language === 'en' ? '03 / 30-Day Programme Schedule' : '03 / 30-ദിന പ്രോഗ്രാം ഷെഡ്യൂൾ'}
            </span>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#171064] mt-2">
              Proposed Campaign Calendar &amp; Timeline
            </h2>
            <p className="mt-2 text-sm text-[#475069] max-w-2xl">
              Explore all 30 days of proposed events. Status badges calculate automatically from the selected
              reference date.
            </p>
          </div>

          <div className="bg-[#FAF9F5] border border-[#171064]/12 rounded-xl p-3 flex flex-wrap items-center gap-3 self-start lg:self-end">
            <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#475069] font-semibold">
              Status Clock:
            </span>
            <button
              type="button"
              onClick={() => setClockMode('day12-preview')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                clockMode === 'day12-preview'
                  ? 'bg-[#171064] text-white'
                  : 'bg-white text-[#475069] border border-[#171064]/12'
              }`}
            >
              Day 12 Preview (21 Jan 2027)
            </button>
            <button
              type="button"
              onClick={() => setClockMode('live')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                clockMode === 'live'
                  ? 'bg-[#009DE0] text-white'
                  : 'bg-white text-[#475069] border border-[#171064]/12'
              }`}
            >
              Live System Date ({new Date().toISOString().slice(0, 10)})
            </button>
          </div>
        </div>

        {/* Interactive 30-Day Campaign Calendar Strip */}
        <div data-reveal className="bg-[#FAF9F5] border border-[#171064]/12 rounded-2xl p-4 sm:p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FFBC00]" />
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#171064]">
                30-Day Interactive Campaign Calendar (Proposed)
              </h3>
            </div>
            {selectedDay !== null && (
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="text-xs font-bold text-[#009DE0] hover:underline cursor-pointer"
              >
                Clear Day {selectedDay} Filter
              </button>
            )}
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-15 gap-2">
            {calendarDays.map((cell) => {
              const isSelected = selectedDay === cell.dayNumber;
              const isOngoing = cell.status === 'Ongoing';
              return (
                <button
                  key={cell.dayNumber}
                  type="button"
                  onClick={() => {
                    setSelectedWeek(0);
                    setSelectedDay(isSelected ? null : cell.dayNumber);
                  }}
                  className={`relative p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#171064] text-white border-[#171064] shadow-sm'
                      : isOngoing
                      ? 'bg-[#00ADA9]/12 border-[#00ADA9] text-[#171064]'
                      : cell.count > 0
                      ? 'bg-white border-[#171064]/15 hover:border-[#009DE0] text-[#171064]'
                      : 'bg-white/50 border-[#171064]/8 text-[#475069]/75 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono-code">
                    <span>D{String(cell.dayNumber).padStart(2, '0')}</span>
                    {cell.count > 0 && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? 'bg-[#FFBC00]' : 'bg-[#009DE0]'
                        }`}
                      />
                    )}
                  </div>
                  <div className="text-sm font-bold mt-0.5 leading-none">{cell.dateNum}</div>
                  <div className="text-[9px] uppercase tracking-wider opacity-75 mt-0.5">{cell.monthShort}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filters Row: Weekly Navigation, Search, Category, Status */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {WEEKS.map((wk) => (
              <button
                key={wk.id}
                type="button"
                onClick={() => {
                  setSelectedDay(null);
                  setSelectedWeek(wk.id);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedWeek === wk.id && selectedDay === null
                    ? 'bg-[#171064] text-white'
                    : 'bg-[#FAF9F5] text-[#475069] border border-[#171064]/12 hover:border-[#009DE0]'
                }`}
              >
                {wk.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-[#475069] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programme, venue, or topic..."
                aria-label="Search programmes"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#171064]/15 bg-[#FAF9F5] text-sm text-[#15182B] focus:outline-none focus:border-[#009DE0] focus:bg-white"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as 'All' | ProjectCategory)}
                aria-label="Filter by category"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/15 bg-[#FAF9F5] text-sm text-[#15182B] focus:outline-none focus:border-[#009DE0]"
              >
                <option value="All">All Categories</option>
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-1.5 bg-[#FAF9F5] p-1 rounded-lg border border-[#171064]/12">
              {(['All', 'Upcoming', 'Ongoing', 'Completed'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedStatus(st)}
                  className={`flex-1 py-1.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    selectedStatus === st
                      ? 'bg-[#171064] text-white'
                      : 'text-[#475069] hover:text-[#171064]'
                  }`}
                >
                  {st}
                  {st !== 'All' && (
                    <span className="ml-1 opacity-75">({statusCounts[st]})</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Editorial Timeline Listing */}
        {filteredSchedule.length === 0 ? (
          <div className="bg-[#FAF9F5] border border-dashed border-[#171064]/20 rounded-2xl p-10 text-center">
            <p className="font-editorial text-2xl font-bold text-[#171064]">
              No sessions match the selected filters.
            </p>
            <p className="text-sm text-[#475069] mt-1">
              Note that some days in the 30-day calendar are community outreach days without a single plenary session.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedWeek(0);
                setSelectedDay(null);
                setSelectedCategory('All');
                setSelectedStatus('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#171064] text-white text-xs font-bold cursor-pointer"
            >
              Reset Schedule Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#171064]/12 border-t border-b border-[#171064]/15 bg-white">
            {filteredSchedule.map((item) => {
              const dateParts = formatShortDayMonth(item.date);
              return (
                <article
                  key={item.id}
                  data-reveal="card"
                  className={`py-6 px-3 sm:px-5 transition-colors grid grid-cols-1 lg:grid-cols-12 gap-5 items-center ${
                    item.featured
                      ? 'bg-[#FAF9F5]/85 hover:bg-[#FAF9F5]'
                      : 'hover:bg-[#FAF9F5]/60'
                  }`}
                >
                  {/* Date & Day Column */}
                  <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-4 lg:gap-1 border-b lg:border-b-0 lg:border-r border-[#171064]/10 pb-3 lg:pb-0 lg:pr-4">
                    <span className="px-2 py-0.5 rounded bg-[#171064] text-[#FFBC00] font-mono-code text-[11px] font-bold">
                      DAY {String(item.dayNumber).padStart(2, '0')}
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-editorial font-bold text-3xl text-[#171064] leading-none">
                        {dateParts.day}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#475069]">
                        {dateParts.month} · {dateParts.weekday}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono-code text-[#009DE0] font-semibold inline-flex items-center gap-1 ml-auto lg:ml-0">
                      <Clock className="w-3 h-3" />
                      {item.startTime}–{item.endTime}
                    </span>
                  </div>

                  {/* Programme Content */}
                  <div className="lg:col-span-6 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${statusBadgeClass(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                      <span className="text-xs font-semibold text-[#009DE0]">{item.category}</span>
                      <span className="text-[10px] font-mono-code text-[#475069]/80 uppercase">
                        · Proposed Demo
                      </span>
                    </div>

                    <h3 className="font-editorial font-bold text-2xl text-[#171064] leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#475069] leading-relaxed">{item.description}</p>

                    <div className="pt-1 flex items-center gap-1.5 text-xs text-[#15182B] font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#00ADA9] shrink-0" />
                      <span>{item.venue}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-2">
                    <button
                      type="button"
                      onClick={() => downloadProgrammeICS(item, settings.campaignName)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#171064]/15 bg-white hover:bg-[#FAF9F5] text-xs font-semibold text-[#171064] transition-colors cursor-pointer"
                      title="Download .ics Calendar File"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 text-[#009DE0]" />
                      <span>Add to Calendar</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#171064]/15 bg-white hover:bg-[#FAF9F5] text-xs font-semibold text-[#171064] transition-colors cursor-pointer"
                      title="Share Programme"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5 text-[#00ADA9]" />
                          <span>Share</span>
                        </>
                      )}
                    </button>

                    {item.registrationOpen && (
                      <button
                        type="button"
                        onClick={() => onRegisterProgramme(item.projectId, item.title)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171064] hover:bg-[#009DE0] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>Register</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
