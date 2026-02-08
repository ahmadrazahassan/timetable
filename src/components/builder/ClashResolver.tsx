'use client';

import { useEffect, useState } from 'react';
import { useTimetableStore } from '@/lib/store';
import {
  getCourse,
  getOffering,
  getOfferingsForCourse,
  formatDayShort,
  formatSlotTime,
  STANDARD_TIME_SLOTS,
} from '@/lib/courseData';
import { formatTime } from '@/lib/utils';
import Modal from '@/components/ui/Modal';

export default function ClashResolver() {
  const { clashes, removeOffering, chooseOffering } = useTimetableStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (clashes.length > 0) setOpen(true);
  }, [clashes.length]);

  if (clashes.length === 0) return null;

  const clash = clashes[0];
  const c1 = getCourse(clash.courseId1);
  const c2 = getCourse(clash.courseId2);
  const o1 = getOffering(clash.offeringId1);
  const o2 = getOffering(clash.offeringId2);
  const slot = STANDARD_TIME_SLOTS[clash.slotIndex];
  const timeStr = slot
    ? `${formatTime(slot.start)} – ${formatTime(slot.end)}`
    : formatSlotTime(clash.slotIndex);
  const alts1 = getOfferingsForCourse(clash.courseId1).filter((o) => o.id !== clash.offeringId1);
  const alts2 = getOfferingsForCourse(clash.courseId2).filter((o) => o.id !== clash.offeringId2);

  return (
    <Modal open={open} onClose={() => setOpen(false)} maxWidth="max-w-sm">
      <div className="-mt-1">
        {/* Compact clash badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-danger" />
          <span className="text-[10px] font-bold text-danger uppercase tracking-[0.12em]">
            Clash detected
          </span>
          {clashes.length > 1 && (
            <span className="text-[10px] font-bold text-g-400 ml-auto">
              1 of {clashes.length}
            </span>
          )}
        </div>

        {/* Courses vs line */}
        <p
          className="text-[18px] font-extrabold text-g-900 tracking-tight leading-tight"
          style={{ fontFamily: "var(--font-jakarta-sans)" }}
        >
          {c1?.shortName}
          <span className="text-g-300 mx-1.5 text-[14px] font-normal">vs</span>
          {c2?.shortName}
        </p>
        <p className="text-[11px] text-g-500 mt-1">
          {formatDayShort(clash.day)} · {timeStr}
        </p>

        {/* Teachers row */}
        <div className="flex items-center gap-2 mt-4 text-[11px]">
          <span className="px-2.5 py-1 bg-g-50 rounded-lg text-g-600 font-medium truncate">
            {o1?.teacher} · {o1?.section}
          </span>
          <span className="text-g-300">vs</span>
          <span className="px-2.5 py-1 bg-g-50 rounded-lg text-g-600 font-medium truncate">
            {o2?.teacher} · {o2?.section}
          </span>
        </div>

        {/* Divider */}
        <div className="h-px bg-g-100 my-4" />

        {/* Actions — compact */}
        <div className="space-y-2">
          {/* Drop buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { removeOffering(clash.courseId1); setOpen(false); }}
              className="py-2 text-[11px] font-bold rounded-xl border border-g-200 text-g-600 hover:border-danger hover:text-danger transition cursor-pointer"
            >
              Drop {c1?.shortName}
            </button>
            <button
              onClick={() => { removeOffering(clash.courseId2); setOpen(false); }}
              className="py-2 text-[11px] font-bold rounded-xl border border-g-200 text-g-600 hover:border-danger hover:text-danger transition cursor-pointer"
            >
              Drop {c2?.shortName}
            </button>
          </div>

          {/* Switch alternatives */}
          {(alts1.length > 0 || alts2.length > 0) && (
            <div className="flex flex-wrap gap-1.5">
              {alts1.map((alt) => (
                <button
                  key={alt.id}
                  onClick={() => { chooseOffering(clash.courseId1, alt.id); setOpen(false); }}
                  className="px-3 py-1.5 text-[10px] font-bold rounded-lg bg-primary/[0.06] text-primary hover:bg-primary/10 transition cursor-pointer"
                >
                  {c1?.shortName} → {alt.section}
                </button>
              ))}
              {alts2.map((alt) => (
                <button
                  key={alt.id}
                  onClick={() => { chooseOffering(clash.courseId2, alt.id); setOpen(false); }}
                  className="px-3 py-1.5 text-[10px] font-bold rounded-lg bg-primary/[0.06] text-primary hover:bg-primary/10 transition cursor-pointer"
                >
                  {c2?.shortName} → {alt.section}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dismiss */}
        <button
          onClick={() => setOpen(false)}
          className="w-full mt-3 py-2 text-[11px] font-semibold text-g-400 hover:text-g-600 transition cursor-pointer"
        >
          Dismiss
        </button>
      </div>
    </Modal>
  );
}
