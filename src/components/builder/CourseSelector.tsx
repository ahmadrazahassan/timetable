'use client';

import { useTimetableStore } from '@/lib/store';
import { COURSES, getLabForCourse, getOfferingsForCourse } from '@/lib/courseData';
import { cn } from '@/lib/utils';

export default function CourseSelector() {
  const { selectedCourseIds, toggleCourse } = useTimetableStore();
  const lectureCourses = COURSES.filter((c) => !c.isLab);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
      {lectureCourses.map((course) => {
        const isSelected = selectedCourseIds.includes(course.id);
        const lab = getLabForCourse(course.id);
        const count = getOfferingsForCourse(course.id).length;

        return (
          <button
            key={course.id}
            onClick={() => toggleCourse(course.id)}
            className={cn(
              'relative text-left p-3 rounded-xl border-[1.5px] transition-all duration-150 cursor-pointer group',
              isSelected
                ? 'bg-primary text-white border-primary shadow-md shadow-primary/15'
                : 'bg-white border-g-200 text-g-900 hover:border-g-400'
            )}
          >
            {isSelected && (
              <span className="absolute top-2 right-2 w-[18px] h-[18px] rounded-md bg-white/25 flex items-center justify-center text-[9px] font-bold text-white">
                ✓
              </span>
            )}
            <p className="text-[13px] font-bold leading-tight">{course.shortName}</p>
            <p className={cn('text-[10px] mt-0.5 leading-tight truncate', isSelected ? 'text-white/70' : 'text-g-500')}>
              {course.name}
            </p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-md', isSelected ? 'bg-white/15 text-white/80' : 'bg-g-100 text-g-500')}>
                {course.code}
              </span>
              <span className={cn('text-[9px]', isSelected ? 'text-white/60' : 'text-g-400')}>
                {count} sec
              </span>
            </div>
            {lab && (
              <p className={cn('text-[9px] mt-1 font-semibold', isSelected ? 'text-white/60' : 'text-primary/70')}>
                + Lab
              </p>
            )}
          </button>
        );
      })}
    </div>
  );
}
