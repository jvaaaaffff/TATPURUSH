import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from 'lucide-react';

interface CircularChevronProps {
  direction?: 'down' | 'left' | 'right' | 'up';
  size?: 'sm' | 'md';
  className?: string;
}

export function CircularChevron({
  direction = 'right',
  size = 'md',
  className = '',
}: CircularChevronProps) {
  const Icon =
    direction === 'left'
      ? ChevronLeft
      : direction === 'up'
        ? ChevronUp
        : direction === 'down'
          ? ChevronDown
          : ChevronRight;
  const circleSize = size === 'sm' ? 'h-5 w-5' : 'h-7 w-7';
  const iconSize = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-current ${circleSize} ${className}`}
    >
      <Icon className={iconSize} />
    </span>
  );
}
