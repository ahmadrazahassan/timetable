'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CourseSelector from '@/components/builder/CourseSelector';
import SchedulePicker from '@/components/builder/SchedulePicker';
import ClashResolver from '@/components/builder/ClashResolver';
import LiveTimetablePreview from '@/components/builder/LiveTimetablePreview';
import { useTimetableStore } from '@/lib/store';
import { importFromJson, exportToJson, downloadFile, dayAbbrev } from '@/lib/utils';
import { TimetableData } from '@/lib/types';
import { COURSES, OFFERINGS } from '@/lib/courseData';

/* ── Animated counter ── */
function AnimatedNumber({ value, duration = 1200 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);

  return <span ref={ref}>{display}</span>;
}

export default function HomePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    currentTimetable,
    selectedCourseIds,
    chosenOfferings,
    clashes,
    savedTimetables,
    deleteSavedTimetable,
    loadTimetable,
    importTimetable,
    saveTimetable,
    updateSectionName,
    undo,
    redo,
    canUndo,
    canRedo,
    _hasHydrated,
  } = useTimetableStore();

  useEffect(() => {
    const i = setInterval(() => {
      if (currentTimetable) saveTimetable();
    }, 8000);
    return () => clearInterval(i);
  }, [currentTimetable, saveTimetable]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') return;
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.shiftKey ? redo() : undo();
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [undo, redo]);

  const handleImport = useCallback(() => fileInputRef.current?.click(), []);
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const data = importFromJson(ev.target?.result as string);
        if (data) importTimetable(data);
        else alert('Invalid JSON file.');
      };
      reader.readAsText(file);
      e.target.value = '';
    },
    [importTimetable],
  );
  const handleExport = useCallback(() => {
    if (!currentTimetable) return;
    downloadFile(exportToJson(currentTimetable), `schedule-${Date.now()}.json`);
  }, [currentTimetable]);
  const handlePreview = useCallback(() => {
    saveTimetable();
    router.push('/preview');
  }, [saveTimetable, router]);
  const handleLoad = useCallback(
    (tt: TimetableData) => loadTimetable(tt),
    [loadTimetable],
  );

  const lectureCourses = COURSES.filter((c) => !c.isLab);
  const sectionCount = new Set(OFFERINGS.map((o) => o.section)).size;
  const teacherCount = new Set(OFFERINGS.map((o) => o.teacher)).size;
  const selectedLectures = selectedCourseIds.filter((id) => !id.includes('-lab'));
  const scheduled = Object.keys(chosenOfferings).length;
  const hasEntries = currentTimetable && Object.keys(currentTimetable.entries).length > 0;
  const allScheduled = selectedCourseIds.length > 0 && scheduled >= selectedCourseIds.length;
  const step = selectedCourseIds.length === 0 ? 1 : !allScheduled ? 2 : 3;

  if (!_hasHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="w-5 h-5 border-2 border-g-900 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />

      {/* ════════════════════════════════════════════════════════════════
          HERO — Editorial split layout
      ════════════════════════════════════════════════════════════════ */}
      <section className="pt-20 sm:pt-28 pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-5">
          {/* Top line */}
          <div className="flex items-center gap-3 mb-14">
            <span className="w-2 h-2 rounded-full bg-primary anim-pulse-dot flex-shrink-0" />
            <span className="text-[11px] font-bold text-g-400 tracking-[0.15em] uppercase whitespace-nowrap">
              Semester 6 — Spring 2026
            </span>
            <div className="flex-1 h-px bg-g-200" />
            <span className="text-[11px] font-medium text-g-400 whitespace-nowrap hidden sm:block">
              University of Lahore
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_180px] gap-10 lg:gap-20 items-start">
            {/* Left — Headline */}
            <div>
              <div className="w-14 h-1 bg-primary rounded-full mb-8" />
              <h1
                className="text-[44px] sm:text-[60px] lg:text-[78px] font-extrabold text-g-900 tracking-[-0.04em] leading-[1.02]"
                style={{ fontFamily: "var(--font-jakarta-sans)" }}
              >
                Schedule
                <br />
                your perfect
                <br />
                <span className="text-primary">semester.</span>
              </h1>

              <p className="mt-8 text-[16px] sm:text-[18px] text-g-500 max-w-md leading-relaxed">
                Pick courses, compare every section side-by-side,
                resolve clashes in one click, and export a
                clean print-ready PDF.
              </p>

              <div className="mt-10 flex items-center gap-3 flex-wrap">
                <a
                  href="#courses"
                  className="group inline-flex items-center gap-2.5 px-8 py-4 bg-g-900 text-white text-[13px] font-bold rounded-full hover:bg-g-800 transition-all cursor-pointer shadow-xl shadow-g-900/20"
                >
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Start Building
                  <span className="inline-block group-hover:translate-y-0.5 transition-transform text-white/40">↓</span>
                </a>
                <button
                  onClick={handleImport}
                  className="inline-flex items-center gap-2 px-7 py-4 text-[13px] font-semibold text-g-600 bg-white border border-g-200 rounded-full hover:border-g-400 transition cursor-pointer"
                >
                  Import JSON
                </button>
              </div>

              {/* Mobile stats */}
              <div className="flex items-center gap-10 mt-12 lg:hidden">
                {[
                  { value: lectureCourses.length, label: 'Courses' },
                  { value: sectionCount, label: 'Sections' },
                  { value: teacherCount, label: 'Teachers' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-[28px] font-extrabold text-g-900 leading-none" style={{ fontFamily: "var(--font-jakarta-sans)" }}>
                      <AnimatedNumber value={s.value} />
                    </p>
                    <p className="text-[10px] font-semibold text-g-400 uppercase tracking-wider mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Vertical stats (desktop) */}
            <div className="hidden lg:flex flex-col gap-0 border-l border-g-200 pl-10">
              {[
                { value: lectureCourses.length, label: 'Courses' },
                { value: sectionCount, label: 'Sections' },
                { value: teacherCount, label: 'Teachers' },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className={`py-6 ${i > 0 ? 'border-t border-g-100' : ''}`}
                >
                  <p
                    className="text-[40px] font-extrabold text-g-900 leading-none"
                    style={{ fontFamily: "var(--font-jakarta-sans)" }}
                  >
                    <AnimatedNumber value={s.value} />
                  </p>
                  <p className="text-[10px] font-bold text-g-400 uppercase tracking-[0.15em] mt-2">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Course strip */}
          <div className="mt-14 pt-8 border-t border-g-200">
            <p className="text-[10px] font-bold text-g-400 uppercase tracking-[0.15em] mb-3">
              Available courses
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              {lectureCourses.map((c) => (
                <span
                  key={c.id}
                  className="group inline-flex items-center gap-2 px-4 py-2 bg-white border border-g-200 rounded-full text-[11px] font-semibold text-g-600 hover:border-primary/30 hover:text-primary transition-all duration-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-g-300 group-hover:bg-primary transition-colors" />
                  {c.shortName}
                  <span className="text-[9px] text-g-400 font-medium group-hover:text-primary/60 transition-colors">{c.code}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          STEP PROGRESS — Centered
      ════════════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 pb-6">
        <div className="flex items-center justify-center">
          {[
            {
              n: 1,
              label: 'Select Courses',
              info: selectedLectures.length > 0 ? `${selectedLectures.length} selected` : 'Choose subjects',
            },
            {
              n: 2,
              label: 'Pick Sections',
              info: scheduled > 0 ? `${scheduled} of ${selectedCourseIds.length} done` : 'Compare options',
            },
            {
              n: 3,
              label: 'Your Schedule',
              info:
                hasEntries && clashes.length === 0
                  ? 'Ready to export'
                  : clashes.length > 0
                  ? `${clashes.length} clash${clashes.length > 1 ? 'es' : ''}`
                  : 'Preview & print',
            },
          ].map((s, i) => (
            <div key={s.n} className="flex items-center">
              {i > 0 && (
                <div
                  className={`w-10 sm:w-20 h-[2px] mx-2 sm:mx-4 rounded-full transition-colors ${
                    step > i ? 'bg-primary' : 'bg-g-200'
                  }`}
                />
              )}
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-8 h-8 rounded-full text-[12px] font-bold flex items-center justify-center transition-all flex-shrink-0 ${
                    step > s.n
                      ? 'bg-primary text-white'
                      : step === s.n
                      ? 'bg-g-900 text-white'
                      : 'bg-g-200 text-g-500'
                  }`}
                >
                  {step > s.n ? '✓' : s.n}
                </div>
                <div className="hidden sm:block">
                  <p className={`text-[13px] font-semibold leading-tight ${step >= s.n ? 'text-g-900' : 'text-g-400'}`}>
                    {s.label}
                  </p>
                  <p
                    className={`text-[10px] leading-tight mt-0.5 ${
                      s.n === 3 && clashes.length > 0 ? 'text-danger font-bold' : 'text-g-400'
                    }`}
                  >
                    {s.info}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          STEP 1 — SELECT COURSES
      ════════════════════════════════════════════════════════════════ */}
      <section id="courses" className="max-w-6xl mx-auto px-5 pb-5 scroll-mt-20">
        <div className="bg-white rounded-2xl border border-g-200 shadow-sm shadow-g-900/[0.02] overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-g-100">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-g-900 text-white flex items-center justify-center text-[10px] font-bold">1</div>
              <div>
                <h2 className="text-[15px] font-bold text-g-900" style={{ fontFamily: "var(--font-jakarta-sans)" }}>
                  Select Your Courses
                </h2>
                <p className="text-[11px] text-g-400 mt-0.5">Toggle courses on/off. Labs auto-included.</p>
              </div>
            </div>
            {selectedLectures.length > 0 && (
              <span className="px-3 py-1 bg-primary/10 text-primary text-[11px] font-bold rounded-lg">
                {selectedLectures.length} / {lectureCourses.length}
              </span>
            )}
          </div>
          <div className="p-5">
            <CourseSelector />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          STEP 2 — PICK SECTIONS
      ════════════════════════════════════════════════════════════════ */}
      {selectedCourseIds.length > 0 && (
        <section id="sections" className="max-w-6xl mx-auto px-5 pb-5 anim-fade-up">
          <div className="bg-white rounded-2xl border border-g-200 shadow-sm shadow-g-900/[0.02] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-g-100">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-lg bg-g-900 text-white flex items-center justify-center text-[10px] font-bold">2</div>
                <div>
                  <h2 className="text-[15px] font-bold text-g-900" style={{ fontFamily: "var(--font-jakarta-sans)" }}>
                    Pick Your Sections
                  </h2>
                  <p className="text-[11px] text-g-400 mt-0.5">Compare teachers, rooms, and times side-by-side.</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {scheduled > 0 && (
                  <span className="px-3 py-1 bg-g-100 text-g-600 text-[11px] font-bold rounded-lg">
                    {scheduled} / {selectedCourseIds.length}
                  </span>
                )}
                {clashes.length > 0 && (
                  <span className="px-3 py-1 bg-danger/10 text-danger text-[11px] font-bold rounded-lg">
                    {clashes.length} clash{clashes.length > 1 ? 'es' : ''}
                  </span>
                )}
              </div>
            </div>
            <div className="p-5">
              <SchedulePicker />
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════
          STEP 3 — YOUR TIMETABLE
      ════════════════════════════════════════════════════════════════ */}
      <section id="timetable" className="max-w-6xl mx-auto px-5 pb-8">
        <div className="bg-white rounded-2xl border border-g-200 shadow-sm shadow-g-900/[0.02] overflow-hidden">
          <div className="flex items-center justify-between px-6 py-3 border-b border-g-100">
            <div className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                  hasEntries && clashes.length === 0 ? 'bg-primary text-white' : 'bg-g-900 text-white'
                }`}
              >
                3
              </div>
              <h2 className="text-[15px] font-bold text-g-900" style={{ fontFamily: "var(--font-jakarta-sans)" }}>
                Your Timetable
              </h2>
              {currentTimetable && (
                <div className="flex items-center gap-1.5 ml-1">
                  <span className="text-g-300 text-[13px]">/</span>
                  <input
                    type="text"
                    value={currentTimetable.sectionName}
                    onChange={(e) => updateSectionName(e.target.value)}
                    placeholder="Name your schedule"
                    className="text-[13px] font-medium text-g-600 bg-transparent border-none outline-none placeholder:text-g-300 w-[180px] focus:text-g-900 transition-colors"
                    spellCheck={false}
                  />
                </div>
              )}
              <div className="flex items-center gap-1.5">
                {hasEntries && clashes.length === 0 && (
                  <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-md">No clashes</span>
                )}
                {clashes.length > 0 && (
                  <span className="px-2 py-0.5 bg-danger/10 text-danger text-[10px] font-bold rounded-md">
                    {clashes.length} clash{clashes.length > 1 ? 'es' : ''}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button onClick={undo} disabled={!canUndo()} className="w-7 h-7 flex items-center justify-center rounded-lg text-g-400 hover:bg-g-100 hover:text-g-900 transition disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer text-[12px]" title="Undo">↩</button>
              <button onClick={redo} disabled={!canRedo()} className="w-7 h-7 flex items-center justify-center rounded-lg text-g-400 hover:bg-g-100 hover:text-g-900 transition disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer text-[12px]" title="Redo">↪</button>
            </div>
          </div>
          <div className="p-4">
            <LiveTimetablePreview />
          </div>
          {hasEntries && (
            <div className="px-6 py-4 border-t border-g-100 flex items-center justify-between bg-g-50/50">
              <p className="text-[12px] text-g-500">
                {Object.keys(currentTimetable!.entries).length} entries · {selectedLectures.length} courses
              </p>
              <div className="flex items-center gap-2">
                <button onClick={handleExport} className="px-4 py-2 text-[11px] font-semibold text-g-600 bg-white border border-g-200 rounded-xl hover:border-g-300 transition cursor-pointer">Export JSON</button>
                <button onClick={() => saveTimetable()} className="px-4 py-2 text-[11px] font-semibold text-g-600 bg-white border border-g-200 rounded-xl hover:border-g-300 transition cursor-pointer">Save</button>
                <button onClick={handlePreview} className="px-5 py-2 text-[11px] font-bold text-white bg-primary rounded-xl hover:bg-primary-hover transition cursor-pointer shadow-sm shadow-primary/15">Preview / Print →</button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SAVED TIMETABLES
      ════════════════════════════════════════════════════════════════ */}
      {savedTimetables.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 pb-12">
          <h3 className="text-[11px] font-bold text-g-400 uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-jakarta-sans)" }}>
            Saved Timetables
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {savedTimetables.map((tt) => (
              <div key={tt.id} className="bg-white border border-g-200 rounded-2xl p-4 hover:border-g-300 transition-colors">
                <div className="rounded-lg bg-g-50 p-2 mb-3">
                  <div className="flex gap-px">
                    {(tt.days || []).slice(0, 5).map((day) => (
                      <div key={day} className="flex-1 space-y-px">
                        <div className="bg-g-900 text-white text-[5px] text-center py-px rounded-sm">{dayAbbrev(day)}</div>
                        {(tt.timeSlots || []).slice(0, 5).map((_, si) => (
                          <div key={si} className={`h-1.5 rounded-sm ${tt.entries[`${day}-${si}`] ? 'bg-primary' : 'bg-g-200'}`} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-g-900">{tt.sectionName}</p>
                    <p className="text-[10px] text-g-400">{Object.keys(tt.entries).length} entries</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => handleLoad(tt)} className="px-3 py-1.5 text-[11px] font-semibold bg-g-900 text-white rounded-lg hover:bg-g-800 transition cursor-pointer">Open</button>
                    <button onClick={() => deleteSavedTimetable(tt.id)} className="px-2 py-1.5 text-[11px] text-g-400 hover:text-danger hover:bg-danger/5 rounded-lg transition cursor-pointer">×</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════
          FOOTER — Rounded top + scroll marquee background
      ════════════════════════════════════════════════════════════════ */}
      <Footer />

      <input ref={fileInputRef} type="file" accept=".json" onChange={handleFileChange} className="hidden" />
      <ClashResolver />
    </div>
  );
}
