export const OFFICIAL_TATPURUSH_LOGO =
  '/assets/products/TATPURUSH_LOGO_3f453175.webp';

interface BrandLogoProps {
  customLogoUrl?: string | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({
  customLogoUrl,
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const logoSrc = customLogoUrl || OFFICIAL_TATPURUSH_LOGO;
  const logoSrcSet = customLogoUrl
    ? undefined
    : '/assets/products/TATPURUSH_LOGO_3f453175-320.webp 320w, /assets/products/TATPURUSH_LOGO_3f453175.webp 640w';
  const logoSizes =
    size === 'lg' ? '320px' : size === 'sm' ? '77px' : '102px';

  const dimensions =
    size === 'lg'
      ? { width: 320, height: 150, cls: 'w-[260px] sm:w-[320px] max-w-[82vw] h-auto object-contain' }
      : size === 'sm'
        ? { width: 77, height: 36, cls: 'h-9 w-auto object-contain' }
        : { width: 102, height: 48, cls: 'h-11 sm:h-12 w-auto object-contain' };

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src={logoSrc}
        srcSet={logoSrcSet}
        sizes={logoSizes}
        alt="TATPURUSH"
        width={dimensions.width}
        height={dimensions.height}
        decoding="async"
        className={dimensions.cls}
      />
    </span>
  );
}
