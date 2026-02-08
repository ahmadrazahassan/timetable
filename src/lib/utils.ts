import { Day, TimeSlot, TimetableData, TimetableEntry } from './types';

let counter = 0;

export function generateId(): string {
  counter++;
  return `${Date.now()}-${counter}-${Math.random().toString(36).slice(2, 8)}`;
}

export function cellKey(day: Day | string, slotIndex: number): string {
  return `${day}-${slotIndex}`;
}

export function parseCellKey(key: string): { day: string; slotIndex: number } {
  const lastDash = key.lastIndexOf('-');
  return {
    day: key.slice(0, lastDash),
    slotIndex: parseInt(key.slice(lastDash + 1), 10),
  };
}

export function formatTime(time: string): string {
  const [h, m] = time.split(':');
  const hour = parseInt(h, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${m} ${ampm}`;
}

export function formatSlotRange(slot: TimeSlot): string {
  return `${formatTime(slot.start)} - ${formatTime(slot.end)}`;
}

export function createEmptyEntry(): Omit<TimetableEntry, 'id'> {
  return {
    courseTitle: '',
    shortName: '',
    teacher: '',
    room: '',
    type: 'lecture',
    notes: '',
    slotSpan: 1,
  };
}

export function exportToJson(timetable: TimetableData): string {
  return JSON.stringify(timetable, null, 2);
}

export function importFromJson(json: string): TimetableData | null {
  try {
    const data = JSON.parse(json) as TimetableData;
    if (!data.id || !data.sectionName || !data.days || !data.timeSlots || !data.entries) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

export function downloadFile(content: string, filename: string, mimeType: string = 'application/json') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function getSpannedCells(
  entries: Record<string, TimetableEntry>,
  days: (Day | string)[],
  totalSlots: number
): Set<string> {
  const spanned = new Set<string>();
  for (const [key, entry] of Object.entries(entries)) {
    if (entry.slotSpan > 1) {
      const { day, slotIndex } = parseCellKey(key);
      for (let i = 1; i < entry.slotSpan; i++) {
        if (slotIndex + i < totalSlots) {
          spanned.add(cellKey(day, slotIndex + i));
        }
      }
    }
  }
  return spanned;
}

export function dayAbbrev(day: string): string {
  const map: Record<string, string> = {
    Monday: 'Mon',
    Tuesday: 'Tue',
    Wednesday: 'Wed',
    Thursday: 'Thu',
    Friday: 'Fri',
    Saturday: 'Sat',
  };
  return map[day] || day.slice(0, 3);
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
