'use client';

import { useMemo } from 'react';
import { useTimetableStore } from '@/lib/store';
import { STANDARD_TIME_SLOTS, formatDayShort } from '@/lib/courseData';
import { cellKey, cn, parseCellKey, formatTime } from '@/lib/utils';
import { ALL_DAYS, WEEKDAYS } from '@/lib/types';

interface Props {
  compact?: boolean;
}

export default function LiveTimetablePreview({ compact = false }: Props) {
  const { currentTimetable, clashes } = useTimetableStore();

  const entries = currentTimetable?.entries || {};
  const days = currentTimetable?.days || ALL_DAYS;
  const slots = currentTimetable?.timeSlots || STANDARD_TIME_SLOTS;

  const activeDays = useMemo(() => {
    const daysWithEntries = new Set<string>();
    for (const key of Object.keys(entries)) {
      const day = key.substring(0, key.lastIndexOf('-'));
      daysWithEntries.add(day);
    }
    return days.filter((d) => WEEKDAYS.includes(d) || daysWithEntries.has(d));
  }, [entries, days]);

  const clashCells = useMemo(() => {
    const set = new Set<string>();
    clashes.forEach((c) => set.add(cellKey(c.day, c.slotIndex)));
    return set;
  }, [clashes]);

  // Build set of spanned cells (covered by multi-slot entries above)
  const spannedCells = useMemo(() => {
    const set = new Set<string>();
    for (const [key, entry] of Object.entries(entries)) {
      if (entry.slotSpan > 1) {
        const { day, slotIndex } = parseCellKey(key);
        for (let i = 1; i < entry.slotSpan; i++) {
          set.add(cellKey(day, slotIndex + i));
        }
      }
    }
    return set;
  }, [entries]);

  const hasAny = Object.keys(entries).length > 0;

  if (!hasAny) {
    return (
      <div className="rounded-xl border border-dashed border-g-200 bg-g-50/30">
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-g-100 flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <rect x="1" y="1" width="11" height="7" rx="2" fill="#ccc" />
              <rect x="16" y="1" width="11" height="7" rx="2" fill="#ddd" />
              <rect x="1" y="11" width="11" height="7" rx="2" fill="#ddd" />
              <rect x="16" y="11" width="11" height="7" rx="2" fill="#ccc" />
              <rect x="1" y="21" width="11" height="7" rx="2" fill="#ccc" />
              <rect x="16" y="21" width="11" height="7" rx="2" fill="#ddd" />
            </svg>
          </div>
          <p className="text-[14px] font-semibold text-g-500">
            Your timetable will appear here
          </p>
          <p className="text-[12px] text-g-400 mt-1 max-w-xs">
            Select courses and pick sections above to build your schedule
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-auto rounded-2xl border border-g-200 bg-white">
      <table
        className="tt-grid"
        style={{ minWidth: `${activeDays.length * 95 + 80}px` }}
      >
        <thead>
          <tr>
            <th className="sticky left-0 z-10 !bg-g-900 min-w-[80px]">Time</th>
            {activeDays.map((day) => (
              <th key={day} className="min-w-[95px]">
                {compact ? day.slice(0, 3) : formatDayShort(day)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {slots.map((slot, si) => (
            <tr key={slot.id}>
              <td className="time-cell sticky left-0 z-10 !bg-g-900 !border-g-700">
                <div className="flex flex-col items-center leading-none">
                  <span className="text-[9px] text-white/90 font-medium">
                    {formatTime(slot.start)}
                  </span>
                  <span className="text-[7px] text-white/30 my-px">–</span>
                  <span className="text-[9px] text-white/90 font-medium">
                    {formatTime(slot.end)}
                  </span>
                </div>
              </td>
              {activeDays.map((day) => {
                const key = cellKey(day, si);

                // Skip cells that are covered by a multi-slot entry above
                if (spannedCells.has(key)) return null;

                const entry = entries[key];
                const isClash = clashCells.has(key);

                return (
                  <td
                    key={key}
                    rowSpan={entry?.slotSpan || 1}
                    className={cn(
                      'tt-cell',
                      entry?.type === 'lab' && 'is-lab',
                      entry?.type === 'lecture' && entry.courseTitle && 'is-lec',
                      isClash && 'is-clash',
                    )}
                  >
                    {entry && (
                      <div className="flex flex-col items-center text-center">
                        <span className="text-[11px] font-bold text-g-900 leading-tight">
                          {entry.shortName || entry.courseTitle}
                        </span>
                        <span className="text-[9px] text-g-500 leading-tight mt-0.5">
                          {entry.teacher}
                        </span>
                        {entry.room && (
                          <span className="text-[8px] text-g-400 leading-tight mt-0.5">
                            {entry.room}
                          </span>
                        )}
                        {entry.slotSpan > 1 && (
                          <span className="text-[7px] font-bold text-lab-text uppercase mt-1">
                            {entry.type === 'lab' ? 'Lab' : `${entry.slotSpan} slots`}
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
