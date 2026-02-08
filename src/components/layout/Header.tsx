'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

function LogoMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="1" y="1" width="11" height="7" rx="2" fill="#1a1a1a" />
      <rect x="16" y="1" width="11" height="7" rx="2" fill="#1a1a1a" opacity="0.12" />
      <rect x="1" y="11" width="11" height="7" rx="2" fill="#1a1a1a" opacity="0.12" />
      <rect x="16" y="11" width="11" height="7" rx="2" fill="#00b67b" />
      <rect x="1" y="21" width="11" height="7" rx="2" fill="#1a1a1a" opacity="0.12" />
      <rect x="16" y="21" width="11" height="7" rx="2" fill="#1a1a1a" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Builder' },
    { href: '/preview', label: 'Preview' },
    { href: '/about', label: 'About' },
  ];

  return (
    <div className="sticky top-0 z-50 px-4 pt-3 pb-0 no-print">
      <header className="mx-auto max-w-6xl bg-white/85 backdrop-blur-2xl rounded-2xl border border-g-200/60 shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between px-5 h-[52px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <LogoMark />
            <span
              className="text-[15px] font-extrabold text-g-900 tracking-tight"
              style={{
                fontFamily: "var(--font-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
              }}
            >
              timetable
              <span className="text-g-300">.</span>
            </span>
          </Link>

          {/* Nav pills */}
          <nav className="flex items-center bg-g-100 rounded-xl p-1 gap-0.5">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-4 py-[6px] text-[12px] font-semibold rounded-lg transition-all duration-150',
                    isActive
                      ? 'bg-white text-g-900 shadow-sm'
                      : 'text-g-500 hover:text-g-800',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
    </div>
  );
}
