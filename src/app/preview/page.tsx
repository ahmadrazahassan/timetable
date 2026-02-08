'use client';

import { useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import PrintLayoutWrapper from '@/components/print/PrintLayoutWrapper';
import { useTimetableStore } from '@/lib/store';
import { exportToJson, downloadFile } from '@/lib/utils';

export default function PreviewPage() {
  const router = useRouter();
  const { currentTimetable, _hasHydrated } = useTimetableStore();
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useCallback(() => window.print(), []);

  const handleExport = useCallback(() => {
    if (!currentTimetable) return;
    downloadFile(
      exportToJson(currentTimetable),
      `timetable-${currentTimetable.sectionName
        .replace(/\s+/g, '-')
        .toLowerCase()}.json`,
    );
  }, [currentTimetable]);

  const handleDownloadPNG = useCallback(async () => {
    if (!printRef.current || !currentTimetable) return;
    const html2canvas = (await import('html2canvas-pro')).default;
    const canvas = await html2canvas(printRef.current, {
      scale: 3,
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false,
    });
    const link = document.createElement('a');
    link.download = `timetable-${currentTimetable.sectionName
      .replace(/\s+/g, '-')
      .toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, [currentTimetable]);

  if (!_hasHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="w-5 h-5 border-2 border-g-900 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!currentTimetable) {
    return (
      <div className="min-h-screen bg-bg">
        <Header />
        <div className="flex flex-col items-center justify-center py-32">
          <p className="text-g-400 text-sm mb-4">No timetable to preview.</p>
          <button
            onClick={() => router.push('/')}
            className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-hover transition cursor-pointer"
          >
            ← Go to Builder
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="no-print">
        <Header />
      </div>

      {/* Toolbar */}
      <div className="no-print sticky top-16 z-40 bg-bg/80 backdrop-blur-xl border-b border-g-200/50">
        <div className="max-w-[1100px] mx-auto px-5 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/')}
              className="text-[13px] text-g-400 hover:text-g-900 transition cursor-pointer"
            >
              ← Builder
            </button>
            <div className="w-px h-4 bg-g-200" />
            <span
              className="text-[13px] font-bold text-g-900"
              style={{ fontFamily: "var(--font-jakarta-sans)" }}
            >
              Print Preview
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="px-4 py-2 text-[11px] font-semibold text-g-600 bg-white border border-g-200 rounded-xl hover:border-g-300 transition cursor-pointer"
            >
              Export JSON
            </button>
            <button
              onClick={handleDownloadPNG}
              className="px-4 py-2 text-[11px] font-semibold text-g-600 bg-white border border-g-200 rounded-xl hover:border-g-300 transition cursor-pointer"
            >
              Download PNG
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 text-[11px] font-bold bg-primary text-white rounded-xl hover:bg-primary-hover transition cursor-pointer"
            >
              Print / Save PDF
            </button>
          </div>
        </div>
      </div>

      {/* On-screen preview */}
      <div className="no-print max-w-[1100px] mx-auto px-5 py-8">
        <div
          ref={printRef}
          className="bg-white rounded-2xl shadow-xl shadow-g-900/[0.04] border border-g-200 p-8"
          style={{ maxWidth: '297mm' }}
        >
          <PrintLayoutWrapper timetable={currentTimetable} />
        </div>
        <p className="mt-6 text-center text-[11px] text-g-400">
          Use &quot;Print / Save PDF&quot; for PDF. Uncheck &quot;Headers and
          footers&quot; in the print dialog for a clean output.
        </p>
      </div>

      {/* Print-only: ONLY the timetable, nothing else */}
      <div className="print-only" style={{ display: 'none' }}>
        <PrintLayoutWrapper timetable={currentTimetable} />
      </div>
    </div>
  );
}
