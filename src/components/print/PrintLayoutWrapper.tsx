'use client';

import { useMemo } from 'react';
import { TimetableData, WEEKDAYS } from '@/lib/types';
import { cellKey, formatTime, getSpannedCells } from '@/lib/utils';

interface Props {
  timetable: TimetableData;
}

export default function PrintLayoutWrapper({ timetable }: Props) {
  const { days, timeSlots, entries, sectionName } = timetable;
  const spannedCells = getSpannedCells(entries, days, timeSlots.length);

  const activeDays = useMemo(() => {
    const set = new Set<string>();
    for (const key of Object.keys(entries))
      set.add(key.substring(0, key.lastIndexOf('-')));
    return days.filter((d) => WEEKDAYS.includes(d) || set.has(d));
  }, [entries, days]);

  return (
    <div className="print-full-width" id="print-timetable">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h1
            className="text-2xl font-extrabold text-g-900 tracking-tight"
            style={{ fontFamily: "var(--font-jakarta-sans)" }}
          >
            {sectionName}
          </h1>
          <p className="text-xs text-g-500 mt-0.5">Semester 6 — Spring 2026</p>
        </div>
        <p className="text-[10px] text-g-400">
          {new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      <table className="tt-grid" style={{ tableLayout: 'fixed', width: '100%' }}>
        <colgroup>
          <col style={{ width: '80px' }} />
          {activeDays.map((d) => (
            <col key={d} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th>Time</th>
            {activeDays.map((d) => (
              <th key={d}>{d}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timeSlots.map((slot, si) => (
            <tr key={slot.id}>
              <td className="time-cell !bg-g-900 !border-g-700">
                <div className="flex flex-col items-center leading-none">
                  <span className="text-[10px] font-semibold text-white/90">
                    {formatTime(slot.start)}
                  </span>
                  <span className="text-[8px] text-white/40 my-px">–</span>
                  <span className="text-[10px] font-semibold text-white/90">
                    {formatTime(slot.end)}
                  </span>
                </div>
              </td>
              {activeDays.map((day) => {
                const key = cellKey(day, si);
                if (spannedCells.has(key)) return null;
                const entry = entries[key];
                return (
                  <td
                    key={key}
                    rowSpan={entry?.slotSpan || 1}
                    className={`px-3 py-3 text-center align-middle ${
                      entry?.type === 'lab'
                        ? 'bg-[#f0e6ff]'
                        : entry?.courseTitle
                        ? 'bg-[#e8f4f8]'
                        : ''
                    }`}
                  >
                    {entry && (
                      <div className="flex flex-col items-center gap-0.5">
                        <span className="text-[12px] font-bold text-g-900 leading-tight">
                          {entry.shortName || entry.courseTitle}
                        </span>
                        {entry.teacher && (
                          <span className="text-[10px] text-g-600 leading-tight">
                            {entry.teacher}
                          </span>
                        )}
                        {entry.room && (
                          <span className="text-[9px] text-g-400 font-medium leading-tight">
                            {entry.room}
                          </span>
                        )}
                        {entry.notes && (
                          <span className="text-[9px] text-g-400 leading-tight">
                            {entry.notes}
                          </span>
                        )}
                        {entry.type === 'lab' && (
                          <span className="text-[8px] font-bold text-purple-600 uppercase mt-0.5">
                            Lab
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

      <div className="mt-3 pt-2 border-t border-g-200 flex items-center justify-between">
        <p className="text-[9px] text-g-400">
          University of Lahore — Department of Computer Science
        </p>
        <p className="text-[9px] text-g-400">{sectionName}</p>
      </div>
    </div>
  );
}
