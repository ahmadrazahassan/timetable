import type { Metadata } from 'next';
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: '--font-jakarta-sans',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'timetable.',
  description:
    'Build your perfect Semester 6 timetable. Select courses, pick teachers and times, resolve clashes, and export a clean schedule.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${dmSans.variable} ${jakartaSans.variable} antialiased`}
        style={{
          fontFamily: `var(--font-dm-sans), 'DM Sans', system-ui, sans-serif`,
        }}
      >
        {children}
      </body>
    </html>
  );
}
