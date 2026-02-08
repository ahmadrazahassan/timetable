'use client';

import { useTimetableStore } from '@/lib/store';
import {
  getCourse,
  getOfferingsForCourse,
  formatSlotTime,
  formatDayShort,
  STANDARD_TIME_SLOTS,
} from '@/lib/courseData';
import { formatTime } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function SchedulePicker() {
  const { selectedCourseIds, chosenOfferings, chooseOffering, removeOffering, clashes } =
    useTimetableStore();

  const coursesToSchedule = selectedCourseIds.filter(
    (id) => getOfferingsForCourse(id).length > 0,
  );

  const clashOfferingIds = new Set<string>();
  clashes.forEach((c) => {
    clashOfferingIds.add(c.offeringId1);
    clashOfferingIds.add(c.offeringId2);
  });

  if (coursesToSchedule.length === 0) {
    return (
      <div className="text-center py-10 text-[13px] text-g-400">
        Select courses above to see available sections.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {coursesToSchedule.map((courseId) => {
        const course = getCourse(courseId);
        if (!course) return null;
        const offerings = getOfferingsForCourse(courseId);
        const chosenId = chosenOfferings[courseId];
        const hasClash = chosenId ? clashOfferingIds.has(chosenId) : false;

        return (
          <div key={courseId}>
            {/* Course label */}
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className={cn(
                  'w-2.5 h-2.5 rounded-full flex-shrink-0',
                  chosenId
                    ? hasClash
                      ? 'bg-danger'
                      : 'bg-primary'
                    : 'bg-g-300',
                )}
              />
              <span className="text-[14px] font-bold text-g-900">
                {course.shortName}
              </span>
              <span className="text-[12px] text-g-400 font-medium">
                {course.name}
              </span>
              {course.isLab && (
                <span className="text-[9px] font-bold uppercase text-lab-text bg-lab-bg px-2 py-0.5 rounded-md">
                  Lab
                </span>
              )}
              {hasClash && (
                <span className="text-[9px] font-bold uppercase text-danger bg-danger-muted px-2 py-0.5 rounded-md">
                  Clash
                </span>
              )}
              {chosenId && !hasClash && (
                <span className="text-[9px] font-bold uppercase text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                  Selected
                </span>
              )}
            </div>

            {/* Horizontal comparison cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
              {offerings.map((offering) => {
                const isChosen = chosenId === offering.id;
                const isClashing = clashOfferingIds.has(offering.id) && isChosen;

                return (
                  <button
                    key={offering.id}
                    onClick={() =>
                      isChosen
                        ? removeOffering(courseId)
                        : chooseOffering(courseId, offering.id)
                    }
                    className={cn(
                      'text-left p-4 rounded-xl border-[1.5px] transition-all duration-150 cursor-pointer group relative',
                      isChosen
                        ? isClashing
                          ? 'bg-danger/[0.03] border-danger/40 shadow-sm'
                          : 'bg-primary/[0.04] border-primary shadow-sm shadow-primary/10'
                        : 'bg-g-50/50 border-g-200 hover:border-g-400 hover:bg-white',
                    )}
                  >
                    {/* Top: section + radio */}
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={cn(
                          'text-[13px] font-bold tracking-tight',
                          isChosen ? 'text-primary' : 'text-g-900',
                        )}
                      >
                        {offering.section}
                      </span>
                      <span
                        className={cn(
                          'w-[18px] h-[18px] rounded-full border-[1.5px] flex items-center justify-center transition-all flex-shrink-0',
                          isChosen
                            ? isClashing
                              ? 'border-danger bg-danger'
                              : 'border-primary bg-primary'
                            : 'border-g-300 group-hover:border-g-400',
                        )}
                      >
                        {isChosen && (
                          <span className="w-[7px] h-[7px] rounded-full bg-white" />
                        )}
                      </span>
                    </div>

                    {/* Teacher */}
                    <p
                      className={cn(
                        'text-[13px] font-semibold mb-3 leading-tight',
                        isChosen ? 'text-g-900' : 'text-g-700',
                      )}
                    >
                      {offering.teacher}
                    </p>

                    {/* Schedule rows */}
                    <div className="space-y-1.5">
                      {offering.schedule.map((s, idx) => {
                        const slot = STANDARD_TIME_SLOTS[s.slotIndex];
                        const timeLabel = slot
                          ? `${formatTime(slot.start)} – ${formatTime(slot.end)}`
                          : formatSlotTime(s.slotIndex);
                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2"
                          >
                            <span
                              className={cn(
                                'text-[11px] font-medium',
                                isChosen ? 'text-g-600' : 'text-g-500',
                              )}
                            >
                              {formatDayShort(s.day)} · {timeLabel}
                            </span>
                            {s.room && (
                              <span
                                className={cn(
                                  'text-[10px] font-medium px-1.5 py-0.5 rounded-md flex-shrink-0',
                                  isChosen
                                    ? 'bg-primary/10 text-primary/80'
                                    : 'bg-g-100 text-g-400',
                                )}
                              >
                                {s.room}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
