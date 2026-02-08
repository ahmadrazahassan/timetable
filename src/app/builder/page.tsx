'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function BuilderRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="w-5 h-5 border-2 border-g-900 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
