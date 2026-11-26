import { AgendaItem } from '../types';

/**
 * Generates an iCalendar (.ics) string for export to Google Calendar, Apple Calendar, Outlook
 */
export function generateICal(items: AgendaItem[]): string {
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  const formatICSDate = (dateStr: string, timeStr?: string): string => {
    // dateStr format: YYYY-MM-DD
    const [year, month, day] = dateStr.split('-').map(Number);
    if (!timeStr || !timeStr.includes(':')) {
      // All-day event
      return `VALUE=DATE:${year}${pad(month)}${pad(day)}`;
    }
    const [hour, min] = timeStr.split(':').map(Number);
    return `${year}${pad(month)}${pad(day)}T${pad(hour || 9)}${pad(min || 0)}00`;
  };

  const escapeICS = (str?: string) => {
    if (!str) return '';
    return str
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  };

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Academische Jaaragenda//NL',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Academische Planning 2026-2027',
    'X-WR-TIMEZONE:Europe/Brussels'
  ];

  for (const item of items) {
    const isAllDay = !item.time || !item.time.includes(':');
    const startStr = formatICSDate(item.date, item.time);
    const endStr = item.endDate
      ? formatICSDate(item.endDate, item.time)
      : formatICSDate(item.date, item.time ? '23:59' : undefined);

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${item.id}@jaaragenda.ucll.be`);
    lines.push(`DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`);
    if (isAllDay) {
      lines.push(`DTSTART;${startStr}`);
      lines.push(`DTEND;${endStr}`);
    } else {
      lines.push(`DTSTART:${startStr}`);
      lines.push(`DTEND:${endStr}`);
    }
    lines.push(`SUMMARY:[${item.courseName}] ${escapeICS(item.title)}`);
    lines.push(
      `DESCRIPTION:${escapeICS(
        `${item.description || ''}${item.weight ? `\\nGewicht: ${item.weight}` : ''}${item.weekNumber ? `\\nLesweek: ${item.weekNumber}` : ''}`
      )}`
    );
    if (item.location) {
      lines.push(`LOCATION:${escapeICS(item.location)}`);
    }
    lines.push(`CATEGORIES:${escapeICS(item.category.toUpperCase())}`);
    lines.push(`STATUS:${item.completed ? 'COMPLETED' : 'CONFIRMED'}`);
    lines.push('END:VEVENT');
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadFile(filename: string, content: string, contentType: string) {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function getDaysRemaining(targetDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(targetDate);
  target.setHours(0, 0, 0, 0);
  const diffTime = target.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function formatDutchDate(dateStr: string, options: { short?: boolean; includeYear?: boolean } = {}): string {
  try {
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    
    if (options.short) {
      return date.toLocaleDateString('nl-BE', { day: 'numeric', month: 'short' });
    }
    
    return date.toLocaleDateString('nl-BE', {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
      year: options.includeYear ? 'numeric' : undefined
    });
  } catch {
    return dateStr;
  }
}
