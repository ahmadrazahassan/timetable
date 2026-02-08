'use client';

import { cn } from '@/lib/utils';

interface SegmentedControlProps<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
}

export default function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
}: SegmentedControlProps<T>) {
  return (
    <div
      className={cn(
        'inline-flex bg-near-black/5 rounded-[10px] p-0.5',
        size === 'sm' ? 'text-xs' : 'text-sm'
      )}
    >
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            'px-4 py-1.5 font-medium rounded-[8px] transition-all duration-150 cursor-pointer select-none',
            value === option.value
              ? 'bg-near-black text-white shadow-sm'
              : 'text-near-black/60 hover:text-near-black/80',
            size === 'sm' && 'px-3 py-1'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
