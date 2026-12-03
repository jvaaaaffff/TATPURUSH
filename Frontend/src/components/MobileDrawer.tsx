import { useEffect } from 'react';
import { X, FileText, MessageSquare } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CircularChevron } from './CircularChevron';

export type AppPage =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'certificates'
  | 'blog'
  | 'about';

interface MobileDrawerProps {
  isOpen: boolean;
  activePage: AppPage;
  cartCount: number;
  customLogoUrl?: string | null;
  onClose: () => void;
  onNavigate: (page: AppPage) => void;
  onOpenQuoteCart: () => void;
  onOpenBulkMessage: () => void;
}

const DRAWER_LINKS: { id: Exclude<AppPage, 'product-detail'>; label: string; subtitle: string }[] = [
  { id: 'home', label: 'Home', subtitle: 'Brand showcase & overview' },
  {
    id: 'products',
    label: 'Products Catalog',
    subtitle: '25 Health & Wellness SKUs, tablets, capsules & tea',
  },
  {
    id: 'certificates',
    label: 'Certificates & Export Guide',
    subtitle: 'Common export documents & exporter FAQs',
  },
  {
    id: 'blog',
    label: 'Wellness Blog',
    subtitle: 'Clear ingredient and product guides',
  },
  {
    id: 'about',
    label: 'About & Brand Stability',
    subtitle: 'Facility, quality assurance & port logistics',
  },
];

export function MobileDrawer({
  isOpen,
  activePage,
  cartCount,
  customLogoUrl,
  onClose,
  onNavigate,
  onOpenQuoteCart,
  onOpenBulkMessage,
}: MobileDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden md:hidden transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      {/* Dimmed Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-light-on-surface/55 backdrop-blur-[2px]"
      />

      {/* Slide-out Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
        className={`absolute top-0 right-0 bottom-0 w-[86%] max-w-sm bg-light-surface-container-lowest border-l border-light-outline-variant shadow-2xl flex flex-col justify-between transition-transform duration-250 ease-out motion-reduce:transition-none ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col overflow-y-auto">
          {/* Drawer Header */}
          <div className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between gap-3">
            <BrandLogo customLogoUrl={customLogoUrl} size="sm" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Primary Page Links */}
          <nav aria-label="Mobile pages" className="p-4 flex flex-col gap-1.5">
            {DRAWER_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    onNavigate(link.id);
                    onClose();
                  }}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-transparent text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-headline text-title-md">
                      {link.label}
                    </span>
                    <span
                      className={`font-body text-body-sm ${
                        isActive
                          ? 'text-light-inverse-primary'
                          : 'text-light-secondary'
                      }`}
                    >
                      {link.subtitle}
                    </span>
                  </div>
                  <CircularChevron
                    className={`${
                      isActive ? 'text-light-inverse-primary' : 'text-light-outline'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-5 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenQuoteCart();
            }}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Export Quotation List ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBulkMessage();
            }}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-lg flex items-center justify-center gap-2 hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Direct Bulk Order Message</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
