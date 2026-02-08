'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

/* ── Animation helpers ── */
const ease = [0.25, 0.1, 0.25, 1] as const;

function FadeIn({
  children,
  delay = 0,
  y = 24,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.6, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Tab data ── */
const tabs = [
  {
    id: 'mission',
    label: 'Our Mission',
    heading: 'Make scheduling feel like it never existed as a problem.',
    body: 'We set out to build the fastest, cleanest timetable builder for University of Lahore students. No accounts. No servers. No tracking. Just open your browser and build your perfect semester in minutes — not hours.',
    stats: [
      { number: '100%', label: 'Client-side' },
      { number: '0', label: 'Data collected' },
      { number: '<2min', label: 'Avg build time' },
    ],
  },
  {
    id: 'problem',
    label: 'The Problem',
    heading: 'Students waste hours building timetables by hand.',
    body: 'Cross-referencing spreadsheets, manually checking for time clashes, starting over when a single section changes. The old way is slow, error-prone, and frustrating. We watched students spend entire evenings on what should take minutes.',
    stats: [
      { number: '3+', label: 'Hours wasted' },
      { number: '6', label: 'Spreadsheets open' },
      { number: '∞', label: 'Frustration' },
    ],
  },
  {
    id: 'solution',
    label: 'The Solution',
    heading: 'One tool. Pick courses, resolve clashes, export clean.',
    body: 'Select your subjects, compare every section side-by-side, auto-detect conflicts in real time, and export a professional print-ready PDF. Everything runs in your browser — fast, private, and always available offline.',
    stats: [
      { number: '1', label: 'Tool needed' },
      { number: 'Auto', label: 'Clash detection' },
      { number: 'PDF', label: 'Export ready' },
    ],
  },
];

/* ── Values data ── */
const values = [
  {
    number: '01',
    title: 'Privacy First',
    description:
      'Zero data leaves your browser. No analytics, no cookies, no sign-ups. Your schedule stays yours.',
  },
  {
    number: '02',
    title: 'Speed Obsessed',
    description:
      'Every interaction is instant. No loading spinners, no server round-trips. Pure client-side performance.',
  },
  {
    number: '03',
    title: 'Designed with Intent',
    description:
      'Every pixel serves a purpose. Clean typography, clear hierarchy, and thoughtful spacing throughout.',
  },
  {
    number: '04',
    title: 'Built to Last',
    description:
      'TypeScript, Next.js, Zustand. A modern stack that is maintainable, extensible, and reliable.',
  },
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('mission');
  const currentTab = tabs.find((t) => t.id === activeTab)!;

  return (
    <div className="min-h-screen bg-bg">
      <Header />

      {/* ═══════════════════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 pt-12 sm:pt-20 pb-16 sm:pb-24">
        {/* Breadcrumb pill */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease }}
          className="mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-g-100 rounded-full text-[11px] text-g-400 font-medium">
            About <span className="text-g-300">/</span>
            <span className="text-g-500">Our Story</span>
          </span>
        </motion.div>

        {/* Badge pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/[0.06] rounded-full mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-[10px] font-bold text-primary uppercase tracking-[0.18em]">
            Built for UoL Students
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="text-[32px] sm:text-[42px] md:text-[52px] lg:text-[62px] font-extrabold text-g-900 tracking-[-0.04em] leading-[1.08] max-w-4xl"
          style={{ fontFamily: 'var(--font-jakarta-sans)' }}
        >
          We build tools that make{' '}
          <span className="text-g-400">scheduling</span> feel{' '}
          <span className="text-primary">invisible.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease }}
          className="mt-8 text-[15px] sm:text-[16px] text-g-500 leading-[1.8] max-w-xl"
        >
          It started with a simple frustration — building a semester timetable
          shouldn&apos;t take hours of cross-referencing spreadsheets. So we
          built something better. Something that just works.
        </motion.p>

        {/* Horizontal rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="mt-12 sm:mt-16 h-px bg-g-200 origin-left"
        />
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TABBED CONTENT — Modern pill tabs
      ═══════════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 pb-16 sm:pb-24">
        <FadeIn className="flex justify-center">
          {/* Pill tab bar */}
          <div className="inline-flex items-center gap-1 p-1 bg-g-100 rounded-full mb-10 sm:mb-14">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative px-6 sm:px-8 py-2.5 text-[12px] sm:text-[13px] font-semibold rounded-full
                  transition-all duration-200 cursor-pointer whitespace-nowrap
                  ${
                    activeTab === tab.id
                      ? 'text-g-900'
                      : 'text-g-400 hover:text-g-700'
                  }
                `}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                    transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Tab content */}
        <div className="bg-white rounded-3xl border border-g-200 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
              className="p-8 sm:p-12 lg:p-16"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-20">
                {/* Left — Text */}
                <div>
                  <h2
                    className="text-[24px] sm:text-[30px] lg:text-[36px] font-extrabold text-g-900 tracking-[-0.03em] leading-[1.15] max-w-lg"
                    style={{ fontFamily: 'var(--font-jakarta-sans)' }}
                  >
                    {currentTab.heading}
                  </h2>
                  <p className="mt-6 text-[14px] sm:text-[15px] text-g-500 leading-[1.8] max-w-md">
                    {currentTab.body}
                  </p>
                </div>

                {/* Right — Stats */}
                <div className="flex lg:flex-col gap-3 lg:gap-3">
                  {currentTab.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-g-50 rounded-2xl px-6 py-5 text-center lg:text-left"
                    >
                      <p
                        className="text-[24px] sm:text-[28px] font-extrabold text-g-900 leading-none tracking-tight"
                        style={{ fontFamily: 'var(--font-jakarta-sans)' }}
                      >
                        {stat.number}
                      </p>
                      <p className="text-[10px] font-bold text-g-400 uppercase tracking-[0.15em] mt-1.5">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          VALUES — Numbered grid
      ═══════════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 pb-16 sm:pb-24">
        <FadeIn className="mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/[0.06] rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.18em]">
              What We Believe
            </span>
          </div>
          <h2
            className="text-[24px] sm:text-[32px] lg:text-[40px] font-extrabold text-g-900 tracking-[-0.035em] leading-[1.1] max-w-xl"
            style={{ fontFamily: 'var(--font-jakarta-sans)' }}
          >
            Principles that shape{' '}
            <span className="text-g-400">every decision.</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {values.map((v, i) => (
            <FadeIn key={v.number} delay={i * 0.1}>
              <div className="group bg-white rounded-3xl border border-g-200 p-8 sm:p-10 hover:border-g-300 transition-colors duration-300">
                <span
                  className="text-[48px] sm:text-[56px] font-extrabold text-g-100 leading-none block mb-5 tracking-tight"
                  style={{ fontFamily: 'var(--font-jakarta-sans)' }}
                >
                  {v.number}
                </span>
                <h3
                  className="text-[17px] sm:text-[19px] font-bold text-g-900 tracking-tight mb-3"
                  style={{ fontFamily: 'var(--font-jakarta-sans)' }}
                >
                  {v.title}
                </h3>
                <p className="text-[13px] sm:text-[14px] text-g-500 leading-[1.7]">
                  {v.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          DEVELOPER SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 pb-16 sm:pb-24">
        <FadeIn>
          <div className="bg-white rounded-3xl border border-g-200 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr]">
              {/* Left — Text */}
              <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/[0.06] rounded-full w-fit mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-[10px] font-bold text-primary uppercase tracking-[0.18em]">
                    The Developer
                  </span>
                </div>
                <h2
                  className="text-[24px] sm:text-[30px] lg:text-[36px] font-extrabold text-g-900 tracking-[-0.03em] leading-[1.15]"
                  style={{ fontFamily: 'var(--font-jakarta-sans)' }}
                >
                  Built by Ahmad,
                  <br />
                  <span className="text-g-400">for students like you.</span>
                </h2>
                <p className="text-[14px] sm:text-[15px] text-g-500 leading-[1.8] mt-6 max-w-md">
                  A Computer Science student at the University of Lahore who
                  believes the best tools are the ones that feel invisible. No
                  sign-ups, no servers, no tracking — just open and build.
                </p>

                {/* Tech pills */}
                <div className="flex items-center gap-2 mt-8 flex-wrap">
                  {['Next.js', 'TypeScript', 'Tailwind', 'Zustand'].map(
                    (t, i) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.4 + i * 0.07, ease }}
                        className="px-5 py-2 bg-g-50 text-g-600 text-[11px] font-bold rounded-full border border-g-200"
                      >
                        {t}
                      </motion.span>
                    ),
                  )}
                </div>
              </div>

              {/* Right — Code block */}
              <div className="bg-g-900 min-h-[300px] relative overflow-hidden flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2, ease }}
                  className="w-[80%] max-w-[280px]"
                >
                  {/* Window dots */}
                  <div className="flex items-center gap-1.5 mb-5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
                    <span className="text-[9px] text-white/10 ml-2 font-mono">
                      ahmad.ts
                    </span>
                  </div>

                  {/* Code lines */}
                  <div className="space-y-2">
                    <p className="text-[13px] font-mono text-white/15">
                      <span className="text-primary/50">const</span>{' '}
                      <span className="text-white/30">dev</span>{' '}
                      <span className="text-white/10">=</span>{' '}
                      <span className="text-white/10">{'{'}</span>
                    </p>
                    {[
                      { key: 'name', val: "'Ahmad'" },
                      { key: 'role', val: "'Full Stack'" },
                      { key: 'uni', val: "'UoL'" },
                      { key: 'goal', val: "'Impact 1M lives'" },
                    ].map((line) => (
                      <p
                        key={line.key}
                        className="text-[13px] font-mono text-white/15 pl-5"
                      >
                        <span className="text-white/25">{line.key}</span>
                        <span className="text-white/8">:</span>{' '}
                        <span className="text-primary/40">{line.val}</span>
                      </p>
                    ))}
                    <p className="text-[13px] font-mono text-white/10">
                      {'}'}<span className="text-white/6">;</span>
                    </p>
                  </div>
                </motion.div>

                {/* Ghost monogram */}
                <span
                  className="absolute -right-8 -bottom-10 text-[200px] font-extrabold text-white/[0.02] leading-none tracking-[-0.06em] select-none pointer-events-none"
                  style={{
                    fontFamily: "'Georgia', 'Times New Roman', serif",
                  }}
                >
                  A
                </span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          QUOTE / CTA
      ═══════════════════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 pb-16 sm:pb-24">
        <FadeIn>
          <div className="bg-g-900 rounded-3xl p-10 sm:p-14 lg:p-20 relative overflow-hidden">
            {/* Ghost text */}
            <span
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] sm:text-[180px] lg:text-[240px] font-extrabold text-white/[0.02] leading-none tracking-[-0.06em] select-none pointer-events-none whitespace-nowrap"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              timetable.
            </span>

            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
                  Ready to start?
                </span>
              </span>
              <h2
                className="text-[24px] sm:text-[32px] lg:text-[40px] font-extrabold text-white tracking-[-0.035em] leading-[1.12]"
                style={{ fontFamily: 'var(--font-jakarta-sans)' }}
              >
                Your perfect semester is{' '}
                <span className="text-primary">one click away.</span>
              </h2>
              <p className="mt-5 text-[14px] text-g-500 leading-relaxed">
                No sign-up. No downloads. Just open and build.
              </p>
              <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
                <a
                  href="/#courses"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-primary text-white text-[13px] font-bold rounded-full hover:bg-primary-hover transition-all cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                  Start Building
                </a>
                <a
                  href="/"
                  className="px-7 py-3.5 text-[13px] font-semibold text-g-400 border border-g-700 rounded-full hover:border-g-500 hover:text-white transition-all cursor-pointer"
                >
                  Back to Home
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <Footer />
    </div>
  );
}
