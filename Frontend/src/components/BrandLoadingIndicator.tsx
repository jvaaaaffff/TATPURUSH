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
      className={`flex items-center justify-center ${className}`}
    >
      <span className="anim-logo-pulse">
        <BrandLogo customLogoUrl={customLogoUrl} size={size} />
      </span>
      <span className="sr-only">{label}</span>
    </div>
  );
}
