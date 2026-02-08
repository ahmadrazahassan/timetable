'use client';

import { useEffect, useRef, useState } from 'react';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (footerRef.current) {
            const rect = footerRef.current.getBoundingClientRect();
            const vh = window.innerHeight;
            const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
            setOffset(progress);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const marqueeX = -(offset * 320);

  return (
    <footer ref={footerRef} className="bg-g-900 rounded-t-[2.5rem] relative overflow-hidden">
      {/* Scroll-driven background text marquee */}
      <div
        className="absolute inset-0 flex items-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="whitespace-nowrap flex-shrink-0 transition-none"
          style={{ transform: `translateX(${marqueeX}px)` }}
        >
          <span
            className="text-[140px] sm:text-[200px] lg:text-[260px] font-extrabold text-white/[0.02] tracking-[-0.06em] leading-none"
            style={{ fontFamily: "var(--font-jakarta-sans)" }}
          >
            SCHEDULE&nbsp;&nbsp;TIMETABLE&nbsp;&nbsp;SCHEDULE&nbsp;&nbsp;TIMETABLE&nbsp;&nbsp;SCHEDULE
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 pt-16 pb-10">
        {/* Top section: big tagline */}
        <div className="mb-14">
          <h2
            className="text-[28px] sm:text-[36px] lg:text-[44px] font-extrabold text-white tracking-[-0.04em] leading-[1.1]"
            style={{ fontFamily: "var(--font-jakarta-sans)" }}
          >
            Your semester,
            <br />
            <span className="text-primary">organized.</span>
          </h2>
          <p className="mt-4 text-[14px] text-g-500 max-w-md leading-relaxed">
            The fastest way to build a university schedule. No sign-up required.
            No data ever leaves your browser.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="/#courses"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-[12px] font-bold rounded-xl hover:bg-primary-hover transition-all cursor-pointer"
            >
              Start Building
              <span>↑</span>
            </a>
            <a
              href="/about"
              className="px-6 py-3 text-[12px] font-semibold text-g-400 border border-g-700 rounded-xl hover:border-g-500 hover:text-white transition-all cursor-pointer"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-g-800 mb-12" />

        {/* Links grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 mb-14">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                <rect x="1" y="1" width="11" height="7" rx="2" fill="white" />
                <rect x="16" y="1" width="11" height="7" rx="2" fill="white" opacity="0.15" />
                <rect x="1" y="11" width="11" height="7" rx="2" fill="white" opacity="0.15" />
                <rect x="16" y="11" width="11" height="7" rx="2" fill="#00b67b" />
                <rect x="1" y="21" width="11" height="7" rx="2" fill="white" opacity="0.15" />
                <rect x="16" y="21" width="11" height="7" rx="2" fill="white" />
              </svg>
              <span
                className="text-[15px] font-extrabold text-white tracking-tight"
                style={{ fontFamily: "var(--font-jakarta-sans)" }}
              >
                timetable<span className="text-g-600">.</span>
              </span>
            </div>
            <p className="text-[12px] text-g-500 leading-relaxed max-w-[200px]">
              Built for UoL students. Local-first. Private by design.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] font-bold text-g-500 uppercase tracking-[0.15em] mb-4">
              Product
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Schedule Builder', href: '/#courses' },
                { label: 'Print Preview', href: '/preview' },
                { label: 'Import / Export', href: '/' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[13px] text-g-400 hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold text-g-500 uppercase tracking-[0.15em] mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About', href: '/about' },
                { label: 'Keyboard Shortcuts', href: '/' },
                { label: 'JSON Format', href: '/' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[13px] text-g-400 hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold text-g-500 uppercase tracking-[0.15em] mb-4">
              University
            </h4>
            <ul className="space-y-2.5">
              {['Semester 6 — Spring 2026', 'Department of CS', 'University of Lahore'].map(
                (l) => (
                  <li key={l}>
                    <span className="text-[13px] text-g-400">{l}</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-g-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-g-600">
            Made with precision for University of Lahore students
          </p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-[10px] text-g-600">
              <span className="w-1 h-1 rounded-full bg-primary" />
              Local-first
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] text-g-600">
              <span className="w-1 h-1 rounded-full bg-g-600" />
              No tracking
            </span>
            <span className="text-[10px] text-g-700">© 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
