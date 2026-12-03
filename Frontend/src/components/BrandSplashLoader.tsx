import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface BrandSplashLoaderProps {
  customLogoUrl?: string | null;
  onComplete: () => void;
}

export function BrandSplashLoader({
  customLogoUrl,
  onComplete,
}: BrandSplashLoaderProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Fast, crisp reveal keeps Lighthouse LCP green while preserving the TATPURUSH logo entrance
    const fadeDelay = prefersReducedMotion ? 100 : 320;
    const doneDelay = prefersReducedMotion ? 200 : 540;

    const fadeTimer = window.setTimeout(() => setFading(true), fadeDelay);
    const doneTimer = window.setTimeout(() => onComplete(), doneDelay);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading TATPURUSH"
      className={`fixed inset-0 z-[100] flex items-center justify-center pointer-events-none transition-opacity duration-200 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <BrandLogo
        customLogoUrl={customLogoUrl}
        size="lg"
        className="anim-logo-pulse"
      />
    </div>
  );
}
