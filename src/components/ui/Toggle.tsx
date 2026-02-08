'use client';

import { cn } from '@/lib/utils';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  size?: 'sm' | 'md';
}

export default function Toggle({ checked, onChange, label, size = 'md' }: ToggleProps) {
  const trackSize = size === 'sm' ? 'w-8 h-[18px]' : 'w-10 h-[22px]';
  const thumbSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const thumbTranslate = size === 'sm' ? 'translate-x-[14px]' : 'translate-x-[18px]';

  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative rounded-full transition-colors duration-200 focus-ring cursor-pointer',
          trackSize,
          checked ? 'bg-near-black' : 'bg-light-gray/60'
        )}
      >
        <span
          className={cn(
            'absolute top-1/2 left-[2px] -translate-y-1/2 rounded-full transition-transform duration-200',
            thumbSize,
            checked ? 'bg-accent' : 'bg-white',
            checked ? thumbTranslate : 'translate-x-0'
          )}
        />
      </button>
      {label && (
        <span className={cn('font-medium text-near-black/80', size === 'sm' ? 'text-xs' : 'text-sm')}>
          {label}
        </span>
      )}
    </label>
  );
}
