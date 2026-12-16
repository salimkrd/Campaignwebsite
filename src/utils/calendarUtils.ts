import type { ProgrammeStatus, ScheduleProgramme } from '../types/campaign';

/**
 * Computes programme status dynamically against a reference date (YYYY-MM-DD).
 */
export function getProgrammeStatus(programmeDate: string, referenceDateISO: string): ProgrammeStatus {
  const refDay = referenceDateISO.slice(0, 10);
  if (programmeDate < refDay) return 'Completed';
  if (programmeDate === refDay) return 'Ongoing';
  return 'Upcoming';
}

export function formatReadableDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatShortDayMonth(dateStr: string): { day: string; month: string; weekday: string } {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return {
    day: String(d).padStart(2, '0'),
    month: date.toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' }).toUpperCase(),
    weekday: date.toLocaleDateString('en-IN', { weekday: 'short', timeZone: 'UTC' }),
  };
}

/**
 * Generates and downloads a standard .ics calendar file for a schedule item.
 */
export function downloadProgrammeICS(programme: ScheduleProgramme, campaignName: string): void {
  const cleanDate = programme.date.replace(/-/g, '');
  const startClock = programme.startTime.replace(':', '') + '00';
  const endClock = programme.endTime.replace(':', '') + '00';

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Madin Tricennium//MANAR 30 Campaign//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${programme.id}@madintricennium.demo`,
    `DTSTAMP:${cleanDate}T000000Z`,
    `DTSTART;TZID=Asia/Kolkata:${cleanDate}T${startClock}`,
    `DTEND;TZID=Asia/Kolkata:${cleanDate}T${endClock}`,
    `SUMMARY:${campaignName} — ${programme.title}`,
    `DESCRIPTION:${programme.description.replace(/\n/g, ' ')} (Proposed Campaign Schedule)`,
    `LOCATION:${programme.venue}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${campaignName.toLowerCase().replace(/\s+/g, '-')}-day-${programme.dayNumber}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Computes countdown breakdown to target ISO datetime.
 */
export function getCountdownParts(targetISO: string): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
} {
  const targetMs = new Date(targetISO).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}
