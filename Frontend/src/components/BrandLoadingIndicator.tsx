import { BrandLogo } from './BrandLogo';

interface BrandLoadingIndicatorProps {
  label: string;
  customLogoUrl?: string | null;
  size?: 'sm' | 'md';
  className?: string;
}

export function BrandLoadingIndicator({
  label,
  customLogoUrl,
  size = 'md',
  className = '',
}: BrandLoadingIndicatorProps) {
  return (
    <div
      role="status"
      aria-label={label}
      aria-live="polite"
      className={`flex flex-col items-center gap-3 ${className}`}
    >
      <span className="anim-logo-pulse">
        <BrandLogo customLogoUrl={customLogoUrl} size={size} />
      </span>
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className="h-1 w-32 overflow-hidden rounded-full bg-light-surface-container-highest"
      >
        <span className="anim-logo-loading-bar block h-full w-1/3 rounded-full bg-[#0095DA]" />
      </span>
    </div>
  );
}
