import { useState, useRef, useEffect, useCallback, lazy, Suspense } from 'react';
import {
  Menu,
  MessageSquare,
  Plus,
  Check,
  ShieldCheck,
  BookOpen,
  Globe2,
} from 'lucide-react';
import { CircularChevron } from './components/CircularChevron';
import { CustomCursor } from './components/CustomCursor';
import {
  FEATURED_HERO_PRODUCT,
  LIQUIDS_AND_EXTRACTS,
  FormulationItem,
} from './data/catalog';
import {
  TATPURUSH_WELLNESS_PRODUCTS,
  TatpurushProduct,
  getTatpurushProductById,
} from './data/tatpurushProducts';
import { MedicineMonograph } from './data/blogMonographs';
import { ResilientImage } from './components/ResilientImage';
import { HeroVideoBackdrop } from './components/HeroVideoBackdrop';
import { MobileDrawer, AppPage } from './components/MobileDrawer';
import type { ProductDivisionFilter } from './components/ProductsPage';
import { CartModal, CartEntry } from './components/CartModal';
import { SpecModal } from './components/SpecModal';
import { BulkMessageModal } from './components/BulkMessageModal';
import { AddProductModal } from './components/AddProductModal';
import { BrandLogo } from './components/BrandLogo';
import { BrandSplashLoader } from './components/BrandSplashLoader';
import { BrandLoadingIndicator } from './components/BrandLoadingIndicator';
import { CartToast, ToastNotice } from './components/CartToast';
import { TrustIndicators } from './components/TrustIndicators';
import {
  WhoGmpLogo,
  IsoCertifiedLogo,
  AyushPremiumLogo,
} from './components/CertificationLogos';
import {
  createCustomProductApi,
  getCustomProductsApi,
} from './services/tatpurushApi';

// Code-split secondary pages for optimal Lighthouse Performance (minimal initial JS bundle)
const ProductsPage = lazy(() =>
  import('./components/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = lazy(() =>
  import('./components/ProductDetailPage').then((m) => ({
    default: m.ProductDetailPage,
  }))
);
const CertificatesPage = lazy(() =>
  import('./components/CertificatesPage').then((m) => ({
    default: m.CertificatesPage,
  }))
);
const BlogPage = lazy(() =>
  import('./components/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const AboutPage = lazy(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const GlobalTradeAnimation = lazy(() =>
  import('./components/GlobalTradeAnimation').then((m) => ({
    default: m.GlobalTradeAnimation,
  }))
);

const STORAGE_LOGO_KEY = 'tatpurush_custom_logo_v1';
const STORAGE_PRODUCTS_KEY = 'tatpurush_custom_products_v1';

const FEATURED_HOME_PRODUCTS: TatpurushProduct[] =
  TATPURUSH_WELLNESS_PRODUCTS.filter((p) => p.featured).slice(0, 6);

const BRAND_STABILITY_HIGHLIGHTS = [
  { value: '15+ Years', label: 'Export Continuity' },
  { value: '42+ Markets', label: 'Global Customs Clearance' },
  { value: '100% NABL', label: 'Batch COA Traceability' },
  { value: '500 Units', label: 'Private-Label MOQ' },
];

interface ResolvedRoute {
  page: AppPage;
  productId: string | null;
}

function resolveRouteFromHash(): ResolvedRoute {
  const hash = window.location.hash;
  if (hash.startsWith('#product/')) {
    const id = decodeURIComponent(hash.replace('#product/', ''));
    if (getTatpurushProductById(id)) {
      return { page: 'product-detail', productId: id };
    }
  }
  if (
    hash === '#certificates' ||
    hash === '#common-export-documents' ||
    hash === '#country-export-matrix' ||
    hash === '#exporter-faq'
  ) {
    return { page: 'certificates', productId: null };
  }
  if (hash === '#blog' || hash.startsWith('#monograph-')) {
    return { page: 'blog', productId: null };
  }
  if (hash === '#products' || hash.startsWith('#division-')) {
    return { page: 'products', productId: null };
  }
  if (hash === '#about') {
    return { page: 'about', productId: null };
  }
  return { page: 'home', productId: null };
}

function loadStoredLogo(): string | null {
  try {
    return localStorage.getItem(STORAGE_LOGO_KEY);
  } catch {
    return null;
  }
}

function loadStoredProducts(): FormulationItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_PRODUCTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function PageLoadingFallback({
  customLogoUrl,
}: {
  customLogoUrl: string | null;
}) {
  return (
    <div
      aria-busy="true"
      className="max-w-[1440px] mx-auto min-h-72 px-gutter-lg py-24 flex items-center justify-center"
    >
      <BrandLoadingIndicator
        label="Loading page"
        customLogoUrl={customLogoUrl}
      />
    </div>
  );
}

function DeferredGlobalTradeAnimation({
  customLogoUrl,
}: {
  customLogoUrl: string | null;
}) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '480px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      {shouldLoad ? (
        <Suspense
          fallback={
            <div
              aria-busy="true"
              className="min-h-[400px] sm:min-h-[420px] lg:min-h-[calc(100svh-88px)] bg-[#F5F9FB] flex items-center justify-center"
            >
              <BrandLoadingIndicator
                label="Loading export animation"
                customLogoUrl={customLogoUrl}
              />
            </div>
          }
        >
          <GlobalTradeAnimation customLogoUrl={customLogoUrl} />
        </Suspense>
      ) : (
        <div
          className="min-h-[400px] sm:min-h-[420px] lg:min-h-[calc(100svh-88px)] bg-[#F5F9FB]"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

export default function App() {
  const initialRoute = resolveRouteFromHash();
  const [activePage, setActivePage] = useState<AppPage>(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    initialRoute.productId
  );
  const [productDivision, setProductDivision] =
    useState<ProductDivisionFilter>('all');
  const [showSplashLoader, setShowSplashLoader] = useState(false);
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(
    loadStoredLogo
  );
  const [customProducts, setCustomProducts] =
    useState<FormulationItem[]>(loadStoredProducts);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [messagePrefill, setMessagePrefill] = useState('');
  const [selectedSpec, setSelectedSpec] = useState<FormulationItem | null>(
    null
  );
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toastNotice, setToastNotice] = useState<ToastNotice | null>(null);

  const addedTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = resolveRouteFromHash();
      setActivePage(next.page);
      setSelectedProductId(next.productId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    let active = true;
    void getCustomProductsApi()
      .then((serverProducts) => {
        if (!active) return;
        setCustomProducts((localProducts) => {
          const productsById = new Map(
            serverProducts.map((product) => [product.id, product])
          );
          for (const product of localProducts) {
            if (!productsById.has(product.id)) {
              productsById.set(product.id, product);
            }
          }
          const mergedProducts = Array.from(productsById.values());
          try {
            localStorage.setItem(
              STORAGE_PRODUCTS_KEY,
              JSON.stringify(mergedProducts)
            );
          } catch {
            // The server catalog remains available if browser storage is full.
          }
          return mergedProducts;
        });
      })
      .catch((error: unknown) => {
        if (active) {
          console.error('Unable to load shared custom products.', error);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Keep document.title dynamically synced for SEO & Accessibility
  useEffect(() => {
    if (activePage === 'product-detail' && selectedProductId) {
      const p = getTatpurushProductById(selectedProductId);
      if (p) {
        document.title = `${p.name} | TATPURUSH Health & Wellness`;
        return;
      }
    }
    const pageTitles: Record<AppPage, string> = {
      home: 'TATPURUSH — Ayurvedic Health & Wellness Global Export',
      products: 'Health & Wellness Catalog (28 SKUs) | TATPURUSH',
      'product-detail': 'Product Details | TATPURUSH',
      certificates: 'Export Certificates & Common Dossier | TATPURUSH',
      blog: 'Wellness & Product Guides | TATPURUSH',
      about: 'About & Brand Stability | TATPURUSH',
    };
    document.title = pageTitles[activePage];
  }, [activePage, selectedProductId]);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((title: string, subtitle: string) => {
    setToastNotice({ id: Date.now(), title, subtitle });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastNotice(null);
    }, 3200);
  }, []);

  const handleUploadLogo = (dataUrl: string) => {
    setCustomLogoUrl(dataUrl);
    try {
      localStorage.setItem(STORAGE_LOGO_KEY, dataUrl);
    } catch {
      // Ignore storage quota errors
    }
    setShowSplashLoader(true);
  };

  const handleResetLogo = () => {
    setCustomLogoUrl(null);
    try {
      localStorage.removeItem(STORAGE_LOGO_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleAddCustomProduct = async (
    product: FormulationItem,
    adminApiKey: string
  ) => {
    let saved = product;
    let persistenceMessage = `Saved in this browser only · MOQ ${product.moq}`;
    try {
      saved = await createCustomProductApi({
        name: product.name,
        cartName: product.cartName,
        moq: product.moq,
        shortDesc: product.shortDesc,
        division: product.division,
        botanicalName: product.botanicalName,
        standardization: product.standardization,
        packaging: product.packaging,
        hsCode: product.hsCode,
        shelfLife: product.shelfLife,
        certifications: product.certifications,
        imageUrl: product.imageUrl,
        imageAlt: product.imageAlt,
      }, adminApiKey);
      persistenceMessage = `Saved to the shared catalogue · MOQ ${saved.moq}`;
    } catch (error) {
      console.error('Unable to persist the custom product in the backend.', error);
      persistenceMessage = 'Saved in this browser only · backend sync failed';
    }

    setCustomProducts((prev) => {
      const next = [...prev, saved];
      try {
        localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
    showToast(
      `Added "${saved.name}" to Catalogue`,
      persistenceMessage
    );
  };

  const navigateToPage = (page: AppPage, anchorId?: string) => {
    setActivePage(page);
    if (page !== 'product-detail') {
      setSelectedProductId(null);
    }
    const nextHash = anchorId
      ? `#${anchorId}`
      : page === 'home'
        ? '#top'
        : `#${page}`;
    window.history.replaceState(null, '', nextHash);

    window.setTimeout(() => {
      if (anchorId) {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const openProductDetail = (productId: string) => {
    const target = getTatpurushProductById(productId);
    if (!target) {
      navigateToPage('products');
      return;
    }
    setSelectedProductId(productId);
    setActivePage('product-detail');
    window.history.replaceState(
      null,
      '',
      `#product/${encodeURIComponent(productId)}`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductsDivision = (division: ProductDivisionFilter = 'all') => {
    setProductDivision(division);
    navigateToPage('products');
  };

  const openBlogMonograph = (monographId?: string) => {
    navigateToPage('blog', monographId ? `monograph-${monographId}` : undefined);
  };

  const openMessageModalWithPrefill = (prefill = '') => {
    setMessagePrefill(prefill);
    setIsMessageOpen(true);
  };

  const totalItems = cart.reduce((sum, entry) => sum + entry.batches, 0);

  const handleAddEntryToCart = (
    entryData: { id: string; cartName: string; moq: string },
    feedbackKey?: string,
    batchesToAdd = 1
  ) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === entryData.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === entryData.id
            ? { ...entry, batches: entry.batches + batchesToAdd }
            : entry
        );
      }
      return [
        ...prev,
        {
          id: entryData.id,
          name: entryData.cartName,
          moq: entryData.moq,
          batches: batchesToAdd,
        },
      ];
    });

    const key = feedbackKey || entryData.id;
    setRecentlyAddedId(key);
    if (addedTimerRef.current) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1000);

    showToast(
      'Added to Quotation List',
      `${entryData.cartName} · ${batchesToAdd} × MOQ (${entryData.moq})`
    );
  };

  const handleAddToCart = (item: FormulationItem, feedbackKey?: string) => {
    handleAddEntryToCart(item, feedbackKey, 1);
  };

  const handleAddTatpurushProduct = (
    product: TatpurushProduct,
    feedbackKey?: string,
    batchesToAdd = 1
  ) => {
    handleAddEntryToCart(
      { id: product.id, cartName: product.cartName, moq: product.moq },
      feedbackKey || product.id,
      batchesToAdd
    );
  };

  const handleAddMonographToCart = (
    monograph: MedicineMonograph,
    prefix: 'blog' | 'products' = 'blog'
  ) => {
    handleAddEntryToCart(monograph, `${prefix}-${monograph.id}`, 1);
  };

  const handleUpdateBatches = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.id === id
            ? { ...entry, batches: entry.batches + delta }
            : entry
        )
        .filter((entry) => entry.batches > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const tabletsCount = TATPURUSH_WELLNESS_PRODUCTS.filter(
    (p) => p.format === 'Tablets'
  ).length;
  const capsulesCount = TATPURUSH_WELLNESS_PRODUCTS.filter(
    (p) => p.format === 'Capsules'
  ).length;
  const liquidsCount = LIQUIDS_AND_EXTRACTS.length + customProducts.length;
  const totalCatalogCount =
    TATPURUSH_WELLNESS_PRODUCTS.length + liquidsCount;

  const activeProduct = selectedProductId
    ? getTatpurushProductById(selectedProductId)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <CustomCursor />
      {/* Accessible Skip-to-Content Link for Keyboard & Lighthouse A11y 100 */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-full focus:bg-light-primary focus:text-light-on-primary focus:font-label"
      >
        Skip to main content
      </a>

      {/* Brand Logo Loading Screen */}
      {showSplashLoader && (
        <BrandSplashLoader
          customLogoUrl={customLogoUrl}
          onComplete={() => setShowSplashLoader(false)}
        />
      )}

      {/* Top Bar: Strict 3-Zone Contract + Mobile Slide-Out Drawer Trigger */}
      <header className="sticky top-0 z-40 bg-light-surface/75 supports-[backdrop-filter]:bg-light-surface/65 backdrop-blur-xl border-b border-light-outline-variant/70 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Official TATPURUSH Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigateToPage('home');
            }}
            aria-label="TATPURUSH Home"
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <BrandLogo customLogoUrl={customLogoUrl} size="md" />
          </a>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-gutter-lg"
          >
            {(
              [
                { id: 'home', label: 'Home' },
                { id: 'products', label: 'Products' },
                { id: 'certificates', label: 'Certificates' },
                { id: 'blog', label: 'Blog' },
                { id: 'about', label: 'About' },
              ] as { id: Exclude<AppPage, 'product-detail'>; label: string }[]
            ).map((navItem) => {
              const isSelected =
                activePage === navItem.id ||
                (navItem.id === 'products' && activePage === 'product-detail');

              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => {
                    if (navItem.id === 'products') {
                      openProductsDivision('all');
                    } else {
                      navigateToPage(navItem.id);
                    }
                  }}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`font-label text-label-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-accent underline underline-offset-4'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {navItem.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action on Desktop + Mobile Drawer Trigger */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="hidden md:inline-flex min-h-[40px] items-center px-gutter-md py-2 rounded-full border border-brand-blue text-brand-blue-deep font-label text-label-md hover:bg-brand-blue hover:text-brand-blue-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Request Quote
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="md:hidden w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-brand-blue-deep flex items-center justify-center hover:border-brand-blue transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Out Mobile Navigation Drawer */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        activePage={activePage === 'product-detail' ? 'products' : activePage}
        cartCount={totalItems}
        customLogoUrl={customLogoUrl}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={(page) => {
          if (page === 'products') {
            openProductsDivision('all');
          } else {
            navigateToPage(page);
          }
        }}
        onOpenQuoteCart={() => setIsCartOpen(true)}
        onOpenBulkMessage={() => openMessageModalWithPrefill('')}
      />

      {/* Active Page Router */}
      <main id="main-content" className="flex-1">
        <Suspense
          fallback={<PageLoadingFallback customLogoUrl={customLogoUrl} />}
        >
          {activePage === 'product-detail' && activeProduct ? (
            <ProductDetailPage
              product={activeProduct}
              recentlyAddedId={recentlyAddedId}
              onBackToProducts={() => openProductsDivision('wellness')}
              onBackHome={() => navigateToPage('home')}
              onSelectProduct={(id) => openProductDetail(id)}
              onAddProductToQuotation={(prod, qty) =>
                handleAddTatpurushProduct(prod, `pdp-${prod.id}`, qty)
              }
              onOpenQuotationModal={() => setIsCartOpen(true)}
              onOpenBulkMessage={(prefill) =>
                openMessageModalWithPrefill(prefill)
              }
              onOpenCertificates={() => navigateToPage('certificates')}
            />
          ) : activePage === 'products' ? (
            <ProductsPage
              initialDivision={productDivision}
              customProducts={customProducts}
              recentlyAddedId={recentlyAddedId}
              onBackHome={() => navigateToPage('home')}
              onSelectProduct={(id) => openProductDetail(id)}
              onAddTatpurushProductToCart={(prod) =>
                handleAddTatpurushProduct(prod, `products-${prod.id}`, 1)
              }
              onAddToCart={(item) => handleAddToCart(item)}
              onInspectSpec={(item) => setSelectedSpec(item)}
              onOpenBlogMonograph={(id) => openBlogMonograph(id)}
              onOpenBulkMessage={(prefill) =>
                openMessageModalWithPrefill(prefill)
              }
              onOpenAddProduct={() => setIsAddProductOpen(true)}
            />
          ) : activePage === 'certificates' ? (
            <CertificatesPage
              onBackToLookbook={() => navigateToPage('home')}
              onInquireCountry={(countryName) =>
                openMessageModalWithPrefill(
                  `Hello TATPURUSH team, we are looking to import Ayurvedic herbs, tablets, and capsules (${countryName}). Please share applicable compliance certificates, COA samples, and FOB/CIF bulk pricing.`
                )
              }
              onOpenQuoteCart={() => setIsCartOpen(true)}
            />
          ) : activePage === 'blog' ? (
            <BlogPage
              onBackToLookbook={() => navigateToPage('home')}
              onSelectProduct={(id) => openProductDetail(id)}
              onAddMonographToCart={(m) => handleAddMonographToCart(m, 'blog')}
              onInquireMonograph={(m) =>
                openMessageModalWithPrefill(
                  `Hello TATPURUSH team, I am interested in bulk export / private-label manufacturing for ${m.name} (HS ${m.hsCode}, MOQ ${m.moq}). Please share formula COA, sample availability, and FOB/CIF rates.`
                )
              }
              recentlyAddedId={recentlyAddedId}
            />
          ) : activePage === 'about' ? (
            <AboutPage
              customLogoUrl={customLogoUrl}
              onUploadLogo={handleUploadLogo}
              onResetLogo={handleResetLogo}
              onReplayLoader={() => setShowSplashLoader(true)}
              onBackHome={() => navigateToPage('home')}
              onOpenCertificates={() => navigateToPage('certificates')}
              onOpenProducts={() => openProductsDivision('all')}
              onOpenBulkMessage={(prefill) =>
                openMessageModalWithPrefill(prefill)
              }
            />
          ) : (
            /* Expanded, Spacious & High-Performance Landing Page (Home) */
            <>
              {/* 1. Expansive Top Full-Bleed Background Video Reel Hero */}
              <HeroVideoBackdrop>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
                  <div className="lg:col-span-8 flex flex-col gap-5 anim-float">
                    <span className="font-mono text-mono-sm text-light-inverse-primary uppercase tracking-wider">
                      TATPURUSH · WHO-GMP · ISO 22000 · AYUSH Certified
                    </span>
                    <h1 className="font-headline text-[clamp(2rem,8vw,2.25rem)] leading-[1.12] sm:text-[48px] sm:leading-[54px] lg:text-[60px] lg:leading-[66px] tracking-[-1.2px] font-bold text-white text-balance">
                      Botanical Purity, Engineered for Global Brand Stability.
                    </h1>
                    <p className="font-body text-body-lg lg:text-[18px] lg:leading-[28px] text-white/95 max-w-2xl">
                      25+ official TATPURUSH Ayurvedic tablets, nutraceutical capsules, organic slimming tea, and bulk extracts manufactured to WHO-GMP standards with verified COA dossiers for 42+ markets.
                    </p>
                    <div className="flex flex-wrap items-center gap-gutter-md pt-3">
                      <button
                        type="button"
                        onClick={() => openProductsDivision('wellness')}
                        className="w-full sm:w-auto min-h-[48px] px-gutter-xl py-3.5 rounded-full bg-brand-blue text-brand-blue-ink font-label text-label-lg hover:brightness-95 transition-[filter] whitespace-nowrap shrink-0 cursor-pointer text-center"
                      >
                        Explore Health &amp; Wellness ({totalCatalogCount})
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToPage('certificates')}
                        className="w-full sm:w-auto min-h-[48px] px-gutter-lg py-3.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/45 text-white font-label text-label-lg hover:bg-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
                      >
                        Certificates &amp; Export Guide
                      </button>
                    </div>
                  </div>

                  {/* Floating Official TATPURUSH Bestseller Quick-View Card */}
                  <div className="lg:col-span-4 lg:justify-self-end w-full sm:w-92 bg-light-surface-container-lowest/96 backdrop-blur p-gutter-md rounded-xl border border-light-outline-variant shadow-xl flex items-center justify-between gap-gutter-md transition-transform duration-200 ease-out hover:scale-[1.02] motion-reduce:hover:scale-100">
                    <button
                      type="button"
                      onClick={() =>
                        openProductDetail(FEATURED_HERO_PRODUCT.id)
                      }
                      className="flex items-center gap-3 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-accent rounded min-w-0"
                    >
                      <div className="w-14 h-14 rounded-lg bg-white border border-light-outline-variant/60 p-1 shrink-0 flex items-center justify-center">
                        <ResilientImage
                          src={FEATURED_HERO_PRODUCT.imageUrl}
                          alt={FEATURED_HERO_PRODUCT.imageAlt}
                          width={56}
                          height={56}
                          loading="eager"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-mono-sm text-accent uppercase block">
                          Export Bestseller
                        </span>
                        <span className="block font-headline text-title-md text-light-primary group-hover:underline truncate">
                          {FEATURED_HERO_PRODUCT.shortName}
                        </span>
                        <span className="block font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          {FEATURED_HERO_PRODUCT.packSize} · MOQ{' '}
                          {FEATURED_HERO_PRODUCT.moq}
                        </span>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleAddTatpurushProduct(
                          FEATURED_HERO_PRODUCT,
                          'hero-featured-plus',
                          1
                        )
                      }
                      className="shrink-0 w-11 h-11 rounded-full bg-brand-blue text-brand-blue-ink flex items-center justify-center hover:brightness-95 transition-[filter] cursor-pointer"
                      aria-label={`Add ${FEATURED_HERO_PRODUCT.name} to Export Quotation List`}
                    >
                      {recentlyAddedId === 'hero-featured-plus' ? (
                        <Check className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-5 h-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </HeroVideoBackdrop>

              {/* 2. Dedicated Certifications & Brand Stability Strip Directly Below Hero */}
              <section
                id="certifications"
                className="bg-light-surface-container-lowest border-b border-light-outline-variant py-10 lg:py-12"
              >
                <div className="max-w-[1440px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
                    <div>
                      <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
                        Trusted Institutional Credentials
                      </span>
                      <h2 className="font-headline text-headline-lg lg:text-[34px] lg:leading-[40px] text-light-primary mt-1">
                        WHO-GMP, ISO &amp; AYUSH Certified Stability
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToPage('certificates')}
                      className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Open Full Certificates Page</span>
                      <CircularChevron />
                    </button>
                  </div>

                  {/* WHO-GMP, ISO, AYUSH Emblems */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                    <article className="p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-md transition-all duration-200 ease-out hover:border-light-primary hover:scale-[1.015] motion-reduce:hover:scale-100">
                      <WhoGmpLogo className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-mono-sm text-accent">
                          COPP · PHARMACEUTICAL GRADE
                        </span>
                        <h3 className="font-headline text-title-lg text-light-primary">
                          WHO-GMP Certified
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          Audited Good Manufacturing Practice with batch COA and stability dossiers.
                        </p>
                      </div>
                    </article>

                    <article className="p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-md transition-all duration-200 ease-out hover:border-light-primary hover:scale-[1.015] motion-reduce:hover:scale-100">
                      <IsoCertifiedLogo className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-mono-sm text-accent">
                          ISO 9001:2015 · ISO 22000:2018
                        </span>
                        <h3 className="font-headline text-title-lg text-light-primary">
                          ISO Quality &amp; Food Safety
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          HACCP controls aligned with US FDA, EU EFSA, and APAC supplement standards.
                        </p>
                      </div>
                    </article>

                    <article className="p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-md transition-all duration-200 ease-out hover:border-light-primary hover:scale-[1.015] motion-reduce:hover:scale-100">
                      <AyushPremiumLogo className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-mono-sm text-accent">
                          MINISTRY OF AYUSH · QCI INDIA
                        </span>
                        <h3 className="font-headline text-title-lg text-light-primary">
                          AYUSH Premium Mark
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          Licensed Ayurvedic production with heavy-metal verified standardization.
                        </p>
                      </div>
                    </article>
                  </div>

                  {/* Clean 4-Column Brand Stability Proof Row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md pt-6 border-t border-light-outline-variant/70">
                    {BRAND_STABILITY_HIGHLIGHTS.map((stat) => (
                      <div key={stat.label} className="flex flex-col gap-0.5">
                        <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                          {stat.value}
                        </span>
                        <span className="font-body text-body-md text-light-secondary">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 3. Official TATPURUSH Health & Wellness Bestsellers */}
              <section className="max-w-[1440px] mx-auto px-gutter-lg py-12 lg:py-14 flex flex-col gap-gutter-lg">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                  <div>
                    <span className="font-mono text-label-lg sm:text-title-md text-accent uppercase tracking-wider">
                      Official TATPURUSH Health &amp; Wellness Range
                    </span>
                    <h2 className="font-headline text-[32px] leading-[38px] sm:text-[36px] sm:leading-[42px] lg:text-[42px] lg:leading-[48px] text-light-primary mt-2 tracking-tight">
                      Featured Wellness Products &amp; Export Bestsellers
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setIsAddProductOpen(true)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-md hover:border-light-primary transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add Catalogue SKU</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openProductsDivision('wellness')}
                      className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>View All {TATPURUSH_WELLNESS_PRODUCTS.length} Wellness Products</span>
                      <CircularChevron />
                    </button>
                  </div>
                </div>

                <div
                  role="region"
                  aria-label="Featured wellness products"
                  tabIndex={0}
                  className="scrollbar-hidden -mx-gutter-lg flex snap-x snap-mandatory gap-gutter-md overflow-x-auto px-gutter-lg pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:mx-0 sm:gap-gutter-lg sm:px-0"
                >
                  {FEATURED_HOME_PRODUCTS.map((product) => {
                    const isAdded = recentlyAddedId === `home-${product.id}`;
                    return (
                      <article
                        key={product.id}
                        className="group w-[75vw] max-w-[320px] shrink-0 snap-start rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between transition-all duration-200 ease-out hover:border-light-primary hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-[280px] lg:w-[300px]"
                      >
                        <div className="flex flex-col flex-1">
                          <button
                            type="button"
                            onClick={() => openProductDetail(product.id)}
                            aria-label={`View full details for ${product.name}`}
                            className="w-full bg-white p-5 aspect-square border-b border-light-outline-variant/60 flex items-center justify-center overflow-hidden cursor-pointer"
                          >
                            <ResilientImage
                              src={product.imageUrl}
                              alt={product.imageAlt}
                              width={320}
                              height={320}
                              className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                              fallbackLabel={product.shortName}
                            />
                          </button>

                          <div className="p-gutter-md flex flex-col gap-1.5 flex-1">
                            <span className="font-mono text-mono-sm text-accent">
                              {product.wellnessGoal} · {product.packSize}
                            </span>
                            <h3 className="font-headline text-title-md text-light-primary">
                              <button
                                type="button"
                                onClick={() => openProductDetail(product.id)}
                                className="text-left hover:underline cursor-pointer"
                              >
                                {product.shortName}
                              </button>
                            </h3>
                            <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                              {product.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="p-gutter-md pt-0 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openProductDetail(product.id)}
                            className="flex-1 min-h-[42px] px-3 py-2 rounded-full border border-brand-blue text-brand-blue-deep font-label text-label-md hover:bg-brand-blue hover:text-brand-blue-ink transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleAddTatpurushProduct(
                                product,
                                `home-${product.id}`,
                                1
                              )
                            }
                            className="flex-1 min-h-[42px] px-3 py-2 rounded-full bg-brand-blue text-brand-blue-ink font-label text-label-md hover:brightness-95 transition-[filter] whitespace-nowrap cursor-pointer"
                          >
                            {isAdded ? 'In Quotation' : 'Get Quotation'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* 4. Trade Trust Indicators (LC/TT Payment Terms & Shipping Lead Time Guarantees) */}
              <TrustIndicators variant="full" />

              {/* 5. Focused Gateway to Dedicated Pages (Certificates, Blog, About Stability) */}
              <section className="bg-light-surface-container-low border-t border-light-outline-variant py-10 lg:py-12">
                <div className="max-w-[1440px] mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                  <article className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-md transition-all duration-200 ease-out hover:border-light-primary">
                    <div className="flex flex-col gap-2">
                      <Globe2 className="w-6 h-6 text-accent" aria-hidden="true" />
                      <span className="font-mono text-mono-sm text-light-secondary">
                        Shared Dossier · Exporter FAQs
                      </span>
                      <h2 className="font-headline text-title-lg text-light-primary">
                        Certificates &amp; Export Rules
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Explore common quality, product, and shipping documents for Ayurvedic export orders, plus lead-time and sample FAQs.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToPage('certificates')}
                      className="self-start min-h-[40px] inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-accent transition-colors cursor-pointer"
                    >
                      <span>Explore Certificates</span>
                      <CircularChevron />
                    </button>
                  </article>

                  <article className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-md transition-all duration-200 ease-out hover:border-light-primary">
                    <div className="flex flex-col gap-2">
                      <BookOpen className="w-6 h-6 text-accent" aria-hidden="true" />
                      <span className="font-mono text-mono-sm text-light-secondary">
                        Complete Product Monographs
                      </span>
                      <h2 className="font-headline text-title-lg text-light-primary">
                        Health &amp; Wellness Blog
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Detailed formulation guides explaining ingredients, how each product is made, who can take it, dosage, precautions, pros, and cons.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openBlogMonograph()}
                      className="self-start min-h-[40px] inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-accent transition-colors cursor-pointer"
                    >
                      <span>Read Wellness Blog</span>
                      <CircularChevron />
                    </button>
                  </article>

                  <article className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-md transition-all duration-200 ease-out hover:border-light-primary">
                    <div className="flex flex-col gap-2">
                      <ShieldCheck
                        className="w-6 h-6 text-accent"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-mono-sm text-light-secondary">
                        WHO-GMP Facility · Brand Logo Settings
                      </span>
                      <h2 className="font-headline text-title-lg text-light-primary">
                        About &amp; Brand Stability
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Tour our extraction laboratories, manage custom brand logo settings, and review FOB/CIF global export dispatch from Nhava Sheva &amp; Mundra.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToPage('about')}
                      className="self-start min-h-[40px] inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-accent transition-colors cursor-pointer"
                    >
                      <span>See Brand Stability</span>
                      <CircularChevron />
                    </button>
                  </article>
                </div>
              </section>
            </>
          )}
        </Suspense>
      </main>

      {/* Editorial Multi-Page Footer with Compact Trust Indicators Strip */}
      <footer className="bg-brand-blue border-t border-brand-blue-deep/20">
        <DeferredGlobalTradeAnimation customLogoUrl={customLogoUrl} />
        <TrustIndicators variant="compact" />

        <div className="max-w-[1440px] w-full mx-auto px-gutter-lg py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          <div className="flex flex-col gap-3">
            <BrandLogo
              customLogoUrl={customLogoUrl}
              size="sm"
              className="self-start w-fit rounded bg-brand-blue-ink px-2 py-1"
            />
            <p className="font-body text-body-sm text-brand-blue-ink">
              WHO-GMP, ISO 22000 &amp; AYUSH certified Indian exporter of Ayurvedic tablets, nutraceutical capsules, organic slimming tea, syrups, and bulk extracts.
            </p>
            <span className="font-mono text-mono-sm text-brand-blue-ink">
              Nhava Sheva (JNPT) · Mundra · Mumbai Air
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-title-md text-brand-blue-ink">
              Pages
            </h2>
            <button
              type="button"
              onClick={() => navigateToPage('home')}
              className="text-left py-1 font-body text-body-md text-brand-blue-ink hover:underline cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => openProductsDivision('wellness')}
              className="text-left py-1 font-body text-body-md text-brand-blue-ink hover:underline cursor-pointer"
            >
              Health &amp; Wellness Catalog
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('certificates')}
              className="text-left py-1 font-body text-body-md text-brand-blue-ink hover:underline cursor-pointer"
            >
              Certificates &amp; Export Guide
            </button>
            <button
              type="button"
              onClick={() => openBlogMonograph()}
              className="text-left py-1 font-body text-body-md text-brand-blue-ink hover:underline cursor-pointer"
            >
              Health &amp; Wellness Blog
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('about')}
              className="text-left py-1 font-body text-body-md text-brand-blue-ink hover:underline cursor-pointer"
            >
              About &amp; Brand Stability
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-title-md text-brand-blue-ink">
              Product Divisions
            </h2>
            <button
              type="button"
              onClick={() => openProductsDivision('tablets')}
              className="text-left py-1 font-body text-body-md text-brand-blue-ink hover:underline cursor-pointer"
            >
              Standardized Tablets ({tabletsCount} SKUs)
            </button>
            <button
              type="button"
              onClick={() => openProductsDivision('capsules')}
              className="text-left py-1 font-body text-body-md text-brand-blue-ink hover:underline cursor-pointer"
            >
              Nutraceutical &amp; Herbal Capsules ({capsulesCount} SKUs)
            </button>
            <button
              type="button"
              onClick={() => openProductsDivision('tea')}
              className="text-left py-1 font-body text-body-md text-brand-blue-ink hover:underline cursor-pointer"
            >
              Organic Slimming Tea (25N)
            </button>
            <button
              type="button"
              onClick={() => openProductsDivision('liquids')}
              className="text-left py-1 font-body text-body-md text-brand-blue-ink hover:underline cursor-pointer"
            >
              Syrups, Churnas &amp; Bulk Extracts
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-title-md text-brand-blue-ink">
              Direct Export Desk
            </h2>
            <p className="font-body text-body-sm text-brand-blue-ink">
              Payment: L/C at Sight · Bank T/T · Incoterms: FOB · CIF · EXW
            </p>
            <p className="font-mono text-mono-sm text-brand-blue-ink">
              exports@tatpurushexports.com
            </p>
            <button
              type="button"
              onClick={() => openMessageModalWithPrefill('')}
              className="mt-1 self-start min-h-[42px] px-4 py-2 rounded-full bg-brand-blue text-brand-blue-ink font-label text-label-md hover:brightness-95 transition-[filter] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Send Bulk Order Message
            </button>
          </div>
        </div>

        <div className="border-t border-brand-blue-deep/20">
          <p className="max-w-[1440px] mx-auto px-gutter-lg py-4 font-body text-body-sm text-brand-blue-ink">
            © {new Date().getFullYear()} TATPURUSH. Indian wellness, shared with the world.
          </p>
        </div>
      </footer>

      {/* Floating Bottom-Right Direct Bulk Order 'Message' Button */}
      <button
        type="button"
        onClick={() => openMessageModalWithPrefill('')}
        aria-label="Open bulk order inquiry message form"
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 sm:right-6 z-40 inline-flex w-11 h-11 sm:w-auto sm:h-auto items-center justify-center gap-2 sm:min-h-[46px] sm:px-4 sm:py-3 rounded-full bg-brand-blue text-brand-blue-ink shadow-lg border border-brand-blue-ink/15 font-label text-label-lg hover:brightness-95 transition-all duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue motion-reduce:hover:scale-100"
      >
        <MessageSquare className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Message</span>
      </button>

      {/* Subtle Success Toast Notification when Adding to Quotation List */}
      <CartToast
        notice={toastNotice}
        onDismiss={() => setToastNotice(null)}
        onOpenCart={() => {
          setToastNotice(null);
          setIsCartOpen(true);
        }}
      />

      {/* Interactive Modals */}
      <CartModal
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateBatches={handleUpdateBatches}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        customLogoUrl={customLogoUrl}
      />

      <SpecModal
        item={selectedSpec}
        onClose={() => setSelectedSpec(null)}
        onAddToCart={(item) => handleAddToCart(item)}
      />

      <BulkMessageModal
        isOpen={isMessageOpen}
        initialSubject={messagePrefill}
        onClose={() => setIsMessageOpen(false)}
        customLogoUrl={customLogoUrl}
      />

      <AddProductModal
        isOpen={isAddProductOpen}
        onClose={() => setIsAddProductOpen(false)}
        onAddProduct={handleAddCustomProduct}
      />
    </div>
  );
}
