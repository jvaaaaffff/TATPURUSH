import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  FlaskConical,
  Users,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  FileText,
  MessageSquare,
  ShieldCheck,
  Package,
  Clock,
  Globe2,
  Plus,
  Minus,
  Microscope,
  Sparkles,
  Thermometer,
  CalendarClock,
  ClipboardCheck,
  Beaker,
} from 'lucide-react';
import { CircularChevron } from './CircularChevron';
import {
  TatpurushProduct,
  TATPURUSH_WELLNESS_PRODUCTS,
  getTatpurushProductById,
} from '../data/tatpurushProducts';
import {
  getProductDossier,
  NABL_LAB_STANDARDS,
  EXPORT_DOSSIER_DOCUMENTS,
} from '../data/productDossierExtra';
import { ResilientImage } from './ResilientImage';

interface ProductDetailPageProps {
  product: TatpurushProduct;
  recentlyAddedId: string | null;
  onBackToProducts: () => void;
  onBackHome: () => void;
  onSelectProduct: (productId: string) => void;
  onAddProductToQuotation: (product: TatpurushProduct, batches: number) => void;
  onOpenQuotationModal: () => void;
  onOpenBulkMessage: (prefill: string) => void;
  onOpenCertificates: () => void;
}

const SECTION_ANCHORS = [
  { id: 'sec-science', label: 'Overview & How It Works' },
  { id: 'sec-ingredients', label: 'Ingredients & Actives' },
  { id: 'sec-manufacturing', label: 'How It Is Made' },
  { id: 'sec-usage', label: 'Who Can Take & Dosage' },
  { id: 'sec-pros-cons', label: 'Pros & Cons' },
  { id: 'sec-lab-export', label: 'NABL Lab QA & Export Specs' },
  { id: 'sec-faqs', label: 'Product FAQs' },
];

export function ProductDetailPage({
  product,
  recentlyAddedId,
  onBackToProducts,
  onBackHome,
  onSelectProduct,
  onAddProductToQuotation,
  onOpenQuotationModal,
  onOpenBulkMessage,
  onOpenCertificates,
}: ProductDetailPageProps) {
  const [batches, setBatches] = useState(1);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const dossier = getProductDossier(product.id);
  const alternatePack = product.alternatePackId
    ? getTatpurushProductById(product.alternatePackId)
    : undefined;

  const relatedProducts = TATPURUSH_WELLNESS_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      item.id !== product.alternatePackId &&
      item.wellnessGoal === product.wellnessGoal
  ).slice(0, 4);

  const fallbackRelated =
    relatedProducts.length < 4
      ? [
          ...relatedProducts,
          ...TATPURUSH_WELLNESS_PRODUCTS.filter(
            (item) =>
              item.id !== product.id &&
              item.id !== product.alternatePackId &&
              !relatedProducts.some((r) => r.id === item.id) &&
              item.format === product.format
          ).slice(0, 4 - relatedProducts.length),
        ]
      : relatedProducts;

  const isRecentlyAdded = recentlyAddedId === `pdp-${product.id}`;

  const handleGetQuotationNow = () => {
    onAddProductToQuotation(product, batches);
    onOpenQuotationModal();
  };

  return (
    <div className="flex flex-col">
      {/* Top Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="bg-light-surface-container-low border-b border-light-outline-variant py-4"
      >
        <div className="max-w-[1440px] mx-auto px-gutter-lg flex flex-wrap items-center justify-between gap-3">
          <ol className="flex flex-wrap items-center gap-1.5 font-label text-label-md text-light-secondary">
            <li>
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-light-primary transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li aria-hidden="true">
              <CircularChevron size="sm" />
            </li>
            <li>
              <button
                type="button"
                onClick={onBackToProducts}
                className="hover:text-light-primary transition-colors cursor-pointer"
              >
                Health &amp; Wellness Catalog
              </button>
            </li>
            <li aria-hidden="true">
              <CircularChevron size="sm" />
            </li>
            <li className="text-light-primary font-medium" aria-current="page">
              {product.shortName}
            </li>
          </ol>

          <button
            type="button"
            onClick={onBackToProducts}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-accent transition-colors cursor-pointer"
          >
            <CircularChevron direction="left" />
            <span>Back to All 25 Products</span>
          </button>
        </div>
      </nav>

      {/* ===================================================================== */}
      {/* EXPANSIVE HERO PRODUCT DOSSIER HEADER                                 */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] w-full mx-auto px-gutter-lg py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Crisp White Studio Packshot Showcase */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:sticky lg:top-24">
            <div className="group bg-white rounded-2xl border border-light-outline-variant p-8 sm:p-12 aspect-square flex items-center justify-center overflow-hidden shadow-xs">
              <ResilientImage
                src={product.imageUrl}
                alt={product.imageAlt}
                width={640}
                height={640}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                fallbackLabel={product.name}
              />
            </div>

            {/* Pack Size Variant Thumbnail Switcher (60N Bottle <-> 3x10 Blister Box) */}
            {alternatePack && (
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Available Export Pack Formats
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {[product, alternatePack].map((variant) => {
                    const isCurrent = variant.id === product.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => {
                          if (!isCurrent) {
                            setBatches(1);
                            setOpenFaqIdx(0);
                            onSelectProduct(variant.id);
                          }
                        }}
                        className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-white border-light-primary ring-1 ring-light-primary'
                            : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-lg bg-white border border-light-outline-variant/60 p-1 shrink-0 flex items-center justify-center">
                          <ResilientImage
                            src={variant.imageUrl}
                            alt={variant.packVariantLabel}
                            width={48}
                            height={48}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-headline text-label-lg text-light-primary truncate">
                            {variant.packSize}
                          </span>
                          <span className="block font-mono text-mono-sm text-light-secondary tabular-nums">
                            MOQ {variant.moq}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Compliance & Dietary Clean Inline Strip */}
            <div className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm text-light-primary">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>{product.certifications.join(' · ')}</span>
                </span>
                <button
                  type="button"
                  onClick={onOpenCertificates}
                  className="text-accent hover:underline cursor-pointer"
                >
                  Verify Certificates
                </button>
              </div>
              <p className="font-body text-body-sm text-light-secondary">
                {dossier.dietaryProfile.join(' · ')}
              </p>
            </div>
          </div>

          {/* Right Column: Complete B2B Export Product Specification & Quotation Module */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-2.5">
              <p className="font-mono text-mono-sm text-accent uppercase tracking-wider">
                {product.wellnessGoal} · {product.format} · {product.labelType} · SKU {product.sku}
              </p>
              <h1 className="font-headline text-display-lg-mobile lg:text-[42px] lg:leading-[48px] text-light-primary text-balance">
                {product.name}
              </h1>
              <p className="font-body text-body-lg lg:text-[17px] lg:leading-[26px] text-light-on-surface-variant">
                {product.tagline}
              </p>
            </div>

            {/* Key Specifications Summary Grid */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-gutter-lg rounded-2xl bg-light-surface-container-low border border-light-outline-variant">
              <div>
                <dt className="font-mono text-mono-sm text-light-secondary">Pack Size</dt>
                <dd className="font-headline text-title-lg text-light-primary tabular-nums mt-0.5">
                  {product.packSize}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-secondary">Wholesale MOQ</dt>
                <dd className="font-headline text-title-lg text-light-primary tabular-nums mt-0.5">
                  {product.moq}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-secondary">Export HS Code</dt>
                <dd className="font-headline text-title-lg text-light-primary tabular-nums mt-0.5">
                  {product.hsCode}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-secondary">Shelf Life</dt>
                <dd className="font-headline text-title-lg text-light-primary tabular-nums mt-0.5">
                  {product.shelfLife}
                </dd>
              </div>
            </dl>

            {/* Primary Benefits Checklist */}
            <div className="flex flex-col gap-3">
              <h2 className="font-headline text-title-lg text-light-primary">
                Primary Health &amp; Wellness Benefits
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.keyBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-light-primary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Botanical / Active Standardization Card */}
            <div className="p-gutter-lg rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="font-mono text-mono-sm text-light-secondary uppercase block">
                  Botanical / Active Formulation
                </span>
                <p className="font-headline text-title-md text-light-primary mt-1">
                  {product.botanicalName}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  {dossier.ayurvedicOrClinicalClass}
                </p>
              </div>
              <div>
                <span className="font-mono text-mono-sm text-light-secondary uppercase block">
                  Bioactive Standardization Marker
                </span>
                <p className="font-headline text-title-md text-light-primary mt-1">
                  {product.standardization}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  {dossier.activeMarkers}
                </p>
              </div>
            </div>

            {/* B2B Export Quotation & Direct Inquiry Block (Zero E-Commerce Cart Terminology) */}
            <div className="p-gutter-lg rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-headline text-title-lg text-light-primary block">
                    Request Wholesale / Export Quotation
                  </span>
                  <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                    1 MOQ Lot = {product.moq} · FOB / CIF / EXW · TATPURUSH Brand or Private-Label OEM
                  </span>
                </div>

                <div className="inline-flex items-center border border-light-outline-variant rounded-full bg-light-surface">
                  <button
                    type="button"
                    onClick={() => setBatches((b) => Math.max(1, b - 1))}
                    aria-label="Decrease MOQ lots"
                    className="w-11 h-11 flex items-center justify-center text-light-primary hover:bg-light-surface-container rounded-l-full transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="px-4 font-mono text-title-md text-light-primary tabular-nums">
                    {batches} {batches === 1 ? 'Lot' : 'Lots'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setBatches((b) => Math.min(99, b + 1))}
                    aria-label="Increase MOQ lots"
                    className="w-11 h-11 flex items-center justify-center text-light-primary hover:bg-light-surface-container rounded-r-full transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleGetQuotationNow}
                  className="min-h-[50px] px-6 py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-5 h-5" aria-hidden="true" />
                  <span>Get Instant Quotation</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBulkMessage(
                      `Hello TATPURUSH Export Desk, please share wholesale FOB/CIF rates, NABL batch COA, and private-label OEM packaging options for ${product.name} (SKU ${product.sku}, Pack ${product.packSize}, Qty: ${batches} × ${product.moq}).`
                    )
                  }
                  className="min-h-[50px] px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  <span>Direct Bulk Inquiry</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-light-outline-variant/60 font-body text-body-sm text-light-secondary">
                <button
                  type="button"
                  onClick={() => onAddProductToQuotation(product, batches)}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-accent transition-colors cursor-pointer"
                >
                  {isRecentlyAdded ? (
                    <>
                      <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                      <span>Added to Multi-Product Quotation List</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Multi-SKU Quotation List</span>
                    </>
                  )}
                </button>

                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>Stock: {product.exportSpecs.leadTimeStock} · OEM: {product.exportSpecs.leadTimeOem}</span>
                </span>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBulkMessage(
                      `Hello TATPURUSH, we would like to order a DHL/FedEx Evaluation Sample Kit with NABL COA and MSDS for ${product.name} (${product.packSize}).`
                    )
                  }
                  className="font-label text-light-primary underline underline-offset-4 hover:text-accent cursor-pointer"
                >
                  Request Sample &amp; COA
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* STICKY QUICK-JUMP DOSSIER NAVIGATION BAR                              */}
      {/* ===================================================================== */}
      <nav
        aria-label="Product dossier sections"
        className="sticky top-[73px] z-30 bg-light-surface-container-lowest/95 backdrop-blur border-y border-light-outline-variant py-3"
      >
        <div className="max-w-[1440px] mx-auto px-gutter-lg flex items-center gap-2 overflow-x-auto">
          <span className="font-mono text-mono-sm text-light-secondary uppercase shrink-0 mr-2">
            Dossier Sections:
          </span>
          {SECTION_ANCHORS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="px-3.5 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-md text-light-primary hover:border-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap shrink-0"
            >
              {sec.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ===================================================================== */}
      {/* SECTION 1: COMPLETE OVERVIEW, PHARMACOLOGY & HOW IT WORKS             */}
      {/* ===================================================================== */}
      <section
        id="sec-science"
        className="scroll-mt-36 max-w-[1440px] w-full mx-auto px-gutter-lg py-14 lg:py-16 flex flex-col gap-gutter-xl"
      >
        <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-4">
          <span className="font-mono text-mono-sm text-accent uppercase">
            01 · Clinical Profile &amp; Mechanism of Action
          </span>
          <h2 className="font-headline text-headline-lg lg:text-[32px] lg:leading-[38px] text-light-primary">
            Complete Product Description &amp; How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-5">
            <h3 className="font-headline text-headline-sm text-light-primary">
              About {product.name}
            </h3>
            <p className="font-body text-body-lg text-light-on-surface leading-relaxed">
              {product.overview}
            </p>

            <div className="p-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant/70 flex flex-col gap-2">
              <span className="font-headline text-title-md text-light-primary inline-flex items-center gap-2">
                <Microscope className="w-5 h-5 text-accent" aria-hidden="true" />
                <span>Pharmacology &amp; Biological Mechanism of Action</span>
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {dossier.mechanismOfAction}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 p-gutter-xl rounded-2xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-5">
            <h3 className="font-headline text-headline-sm text-light-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" aria-hidden="true" />
              <span>Technical &amp; Pharmacognosy Snapshot</span>
            </h3>

            <dl className="flex flex-col gap-3.5">
              <div className="pb-3 border-b border-light-outline-variant/60">
                <dt className="font-mono text-mono-sm text-light-secondary uppercase">
                  Therapeutic Classification
                </dt>
                <dd className="font-body text-body-md text-light-primary font-medium mt-0.5">
                  {dossier.ayurvedicOrClinicalClass}
                </dd>
              </div>
              <div className="pb-3 border-b border-light-outline-variant/60">
                <dt className="font-mono text-mono-sm text-light-secondary uppercase">
                  Raw Material Source / Plant Part
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                  {dossier.plantPartOrSource}
                </dd>
              </div>
              <div className="pb-3 border-b border-light-outline-variant/60">
                <dt className="font-mono text-mono-sm text-light-secondary uppercase">
                  Active Bio-Markers Tested (HPLC / HPTLC)
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                  {dossier.activeMarkers}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-light-secondary uppercase">
                  Serving Potency Context
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-0.5">
                  {dossier.typicalServingStrength}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 2: COMPLETE INGREDIENTS & ACTIVE FORMULATION BREAKDOWN        */}
      {/* ===================================================================== */}
      <section
        id="sec-ingredients"
        className="scroll-mt-36 bg-light-surface-container-low border-y border-light-outline-variant py-14 lg:py-16"
      >
        <div className="max-w-[1440px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-4">
            <span className="font-mono text-mono-sm text-accent uppercase">
              02 · Standardized Botanical &amp; Nutraceutical Composition
            </span>
            <h2 className="font-headline text-headline-lg lg:text-[32px] lg:leading-[38px] text-light-primary flex items-center gap-2.5">
              <FlaskConical className="w-7 h-7 text-accent" aria-hidden="true" />
              <span>Active Ingredients &amp; Functional Role</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {product.ingredients.map((ing, idx) => (
              <article
                key={ing.name}
                className="p-gutter-lg rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2"
              >
                <span className="font-mono text-mono-sm text-accent tabular-nums">
                  ACTIVE COMPONENT {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-headline text-title-lg text-light-primary">
                  {ing.name}
                </h3>
                <p className="font-mono text-mono-sm text-light-secondary">
                  {ing.latinOrSpec}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  {ing.role}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 3: HOW IT IS MADE (WHO-GMP MANUFACTURING PROCESS)             */}
      {/* ===================================================================== */}
      <section
        id="sec-manufacturing"
        className="scroll-mt-36 max-w-[1440px] w-full mx-auto px-gutter-lg py-14 lg:py-16 flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-4">
          <span className="font-mono text-mono-sm text-accent uppercase">
            03 · End-to-End Traceable Production
          </span>
          <h2 className="font-headline text-headline-lg lg:text-[32px] lg:leading-[38px] text-light-primary">
            How {product.shortName} Is Made (WHO-GMP Process)
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {product.howItIsMade.map((step, idx) => (
            <li
              key={idx}
              className="p-gutter-lg rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3"
            >
              <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary font-mono text-title-md flex items-center justify-center tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: WHO CAN TAKE, EXACT DOSAGE, TIMING, STORAGE & PRECAUTIONS  */}
      {/* ===================================================================== */}
      <section
        id="sec-usage"
        className="scroll-mt-36 bg-light-surface-container-low border-y border-light-outline-variant py-14 lg:py-16"
      >
        <div className="max-w-[1440px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-4">
            <span className="font-mono text-mono-sm text-accent uppercase">
              04 · Consumer &amp; Practitioner Guidance
            </span>
            <h2 className="font-headline text-headline-lg lg:text-[32px] lg:leading-[38px] text-light-primary">
              Who Can Take This, Dosage, Timing &amp; Safety Precautions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            {/* Left: Who Can Take + Dosage */}
            <div className="lg:col-span-6 p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-5">
              <h3 className="font-headline text-headline-sm text-light-primary flex items-center gap-2">
                <Users className="w-5 h-5 text-light-primary" aria-hidden="true" />
                <span>Ideal Audience (Who Can Take)</span>
              </h3>
              <ul className="flex flex-col gap-2.5 font-body text-body-md text-light-on-surface">
                {product.whoCanTake.map((person) => (
                  <li key={person} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-light-primary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{person}</span>
                  </li>
                ))}
              </ul>

              <div className="p-5 rounded-xl bg-light-secondary-container/60 text-light-on-secondary-container flex flex-col gap-2">
                <span className="font-headline text-title-md text-light-primary">
                  Recommended Dosage &amp; Administration
                </span>
                <p className="font-body text-body-md">{product.dosageGuide}</p>
              </div>
            </div>

            {/* Right: Precautions + Best Time + Timeline + Storage */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3">
                <h3 className="font-headline text-headline-sm text-light-primary flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-accent" aria-hidden="true" />
                  <span>Who Should Avoid &amp; Medical Precautions</span>
                </h3>
                <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
                  {product.whoShouldAvoid.map((caution) => (
                    <li key={caution} className="flex items-start gap-2">
                      <span className="text-accent font-bold shrink-0" aria-hidden="true">
                        ·
                      </span>
                      <span>{caution}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-accent inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Best Time</span>
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface mt-0.5">
                    {dossier.bestTimeToTake}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-accent inline-flex items-center gap-1">
                    <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Expected Timeline</span>
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface mt-0.5">
                    {dossier.expectedTimeline}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-accent inline-flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Storage</span>
                  </span>
                  <p className="font-body text-body-sm text-light-on-surface mt-0.5">
                    {dossier.storageAndStability}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 5: HONEST PROS & CONS ASSESSMENT                              */}
      {/* ===================================================================== */}
      <section
        id="sec-pros-cons"
        className="scroll-mt-36 max-w-[1440px] w-full mx-auto px-gutter-lg py-14 lg:py-16 flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-4">
          <span className="font-mono text-mono-sm text-accent uppercase">
            05 · Balanced Formulation Evaluation
          </span>
          <h2 className="font-headline text-headline-lg lg:text-[32px] lg:leading-[38px] text-light-primary">
            Transparent Pros &amp; Honest Considerations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <div className="p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3">
            <h3 className="font-headline text-headline-sm text-light-primary flex items-center gap-2">
              <ThumbsUp className="w-5 h-5 text-light-primary" aria-hidden="true" />
              <span>Key Strengths &amp; Advantages (Pros)</span>
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-body-md text-light-on-surface">
              {product.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-2.5">
                  <span className="text-light-primary font-bold shrink-0" aria-hidden="true">
                    +
                  </span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3">
            <h3 className="font-headline text-headline-sm text-light-tertiary flex items-center gap-2">
              <ThumbsDown className="w-5 h-5 text-accent" aria-hidden="true" />
              <span>Important Considerations (Cons)</span>
            </h3>
            <ul className="flex flex-col gap-2.5 font-body text-body-md text-light-on-surface-variant">
              {product.cons.map((con) => (
                <li key={con} className="flex items-start gap-2.5">
                  <span className="text-accent font-bold shrink-0" aria-hidden="true">
                    −
                  </span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6: NABL LABORATORY STANDARDS & B2B EXPORT LOGISTICS           */}
      {/* ===================================================================== */}
      <section
        id="sec-lab-export"
        className="scroll-mt-36 bg-light-surface-container-low border-y border-light-outline-variant py-14 lg:py-16"
      >
        <div className="max-w-[1440px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-mono text-mono-sm text-accent uppercase">
                06 · International Regulatory &amp; Export Readiness
              </span>
              <h2 className="font-headline text-headline-lg lg:text-[32px] lg:leading-[38px] text-light-primary mt-1">
                NABL Laboratory Testing Matrix &amp; Wholesale Export Specifications
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenCertificates}
              className="px-5 py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
            >
              View Export Documentation
            </button>
          </div>

          {/* Analytical Lab QA Standards Table */}
          <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
            <div className="px-gutter-lg py-4 bg-light-primary text-light-on-primary flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-headline text-title-lg inline-flex items-center gap-2">
                <Beaker className="w-5 h-5 text-light-inverse-primary" aria-hidden="true" />
                <span>Batch Quality Control &amp; Pharmacopoeia Acceptance Limits</span>
              </h3>
              <span className="font-mono text-mono-sm text-light-inverse-primary">
                Tested Every Export Batch · NABL Accredited Lab COA
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm text-light-secondary uppercase">
                    <th className="py-3.5 px-5">Analytical Test Parameter</th>
                    <th className="py-3.5 px-5">Acceptance Specification</th>
                    <th className="py-3.5 px-5">Compliance Standard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant/60 font-body text-body-md">
                  {NABL_LAB_STANDARDS.map((row) => (
                    <tr
                      key={row.parameter}
                      className="hover:bg-light-surface-container-low/50 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-medium text-light-primary whitespace-nowrap">
                        {row.parameter}
                      </td>
                      <td className="py-3.5 px-5 text-light-on-surface tabular-nums">
                        {row.specification}
                      </td>
                      <td className="py-3.5 px-5 font-mono text-mono-sm text-accent whitespace-nowrap">
                        {row.standard}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Export Packaging, Logistics & Dossier Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div className="lg:col-span-7 p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
              <h3 className="font-headline text-headline-sm text-light-primary flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-accent" aria-hidden="true" />
                <span>Wholesale Packaging, Payment &amp; Shipping Terms</span>
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/60">
                  <dt className="font-mono text-mono-sm text-light-secondary">Primary Pack Format</dt>
                  <dd className="font-body text-body-md text-light-on-surface mt-1">
                    {product.packaging}
                  </dd>
                </div>
                <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/60">
                  <dt className="font-mono text-mono-sm text-light-secondary">Master Export Carton</dt>
                  <dd className="font-body text-body-md text-light-on-surface mt-1">
                    {dossier.masterCartonSpec}
                  </dd>
                </div>
                <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/60">
                  <dt className="font-mono text-mono-sm text-light-secondary">Payment Terms</dt>
                  <dd className="font-body text-body-md text-light-on-surface mt-1">
                    {product.exportSpecs.paymentTerms}
                  </dd>
                </div>
                <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/60">
                  <dt className="font-mono text-mono-sm text-light-secondary">Ports &amp; Incoterms</dt>
                  <dd className="font-body text-body-md text-light-on-surface mt-1">
                    {product.exportSpecs.incoterms}
                  </dd>
                </div>
                <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/60">
                  <dt className="font-mono text-mono-sm text-light-secondary">Guaranteed Lead Times</dt>
                  <dd className="font-body text-body-md text-light-on-surface mt-1">
                    Ready Stock: {product.exportSpecs.leadTimeStock} · Custom OEM:{' '}
                    {product.exportSpecs.leadTimeOem}
                  </dd>
                </div>
                <div className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/60">
                  <dt className="font-mono text-mono-sm text-light-secondary">HS Code &amp; Shelf Life</dt>
                  <dd className="font-body text-body-md text-light-on-surface tabular-nums mt-1">
                    HS {product.hsCode} · {product.shelfLife} Stability
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5 p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
              <h3 className="font-headline text-headline-sm text-light-primary flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-accent" aria-hidden="true" />
                <span>Export Documents Shipped With Every Order</span>
              </h3>
              <ul className="flex flex-col gap-2.5 font-body text-body-md text-light-on-surface-variant">
                {EXPORT_DOSSIER_DOCUMENTS.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-light-primary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-3 border-t border-light-outline-variant/60">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBulkMessage(
                      `Hello TATPURUSH, please email the sample NABL COA, MSDS, and export dossier checklist for ${product.name} (SKU ${product.sku}).`
                    )
                  }
                  className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Request Sample COA &amp; Technical Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 7: PRODUCT-SPECIFIC FAQS                                      */}
      {/* ===================================================================== */}
      <section
        id="sec-faqs"
        className="scroll-mt-36 max-w-[1440px] w-full mx-auto px-gutter-lg py-14 lg:py-16 flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-4">
          <span className="font-mono text-mono-sm text-accent uppercase">
            07 · Importer &amp; Consumer Questions Answered
          </span>
          <h2 className="font-headline text-headline-lg lg:text-[32px] lg:leading-[38px] text-light-primary">
            Frequently Asked Questions About {product.shortName}
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {dossier.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-light-surface-container-low/60 transition-colors cursor-pointer"
                >
                  <span className="font-headline text-title-md text-light-primary">
                    {faq.question}
                  </span>
                  <CircularChevron
                    direction="down"
                    size="sm"
                    className={`text-light-secondary transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dedicated B2B Quotation Callout Banner */}
        <div className="mt-4 p-8 lg:p-10 rounded-2xl bg-light-primary text-light-on-primary flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-mono-sm text-light-inverse-primary uppercase">
              Direct Manufacturer Pricing · TATPURUSH India
            </span>
            <h3 className="font-headline text-headline-lg text-white">
              Ready for FOB/CIF Wholesale Rates or Private-Label OEM for {product.shortName}?
            </h3>
            <p className="font-body text-body-md text-light-inverse-primary">
              Receive your formal Proforma Invoice, tiered bulk pricing, NABL batch COA, and country-specific compliance checklist within 12–24 business hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleGetQuotationNow}
              className="min-h-[48px] px-6 py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Get Quotation Now</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenBulkMessage(
                  `Hello TATPURUSH, please send wholesale pricing and private-label options for ${product.name} (${product.packSize}).`
                )
              }
              className="min-h-[48px] px-6 py-3 rounded-full bg-white/15 border border-white/40 text-white font-label text-label-lg hover:bg-white/25 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Package className="w-4 h-4" aria-hidden="true" />
              <span>Send Bulk Inquiry</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* RELATED HEALTH & WELLNESS FORMULATIONS                                */}
      {/* ===================================================================== */}
      {fallbackRelated.length > 0 && (
        <section className="bg-light-surface-container-low border-t border-light-outline-variant py-14 lg:py-16">
          <div className="max-w-[1440px] w-full mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
              <div>
                <span className="font-mono text-mono-sm text-accent uppercase">
                  Complementary Health &amp; Wellness SKUs
                </span>
                <h2 className="font-headline text-headline-lg text-light-primary mt-1">
                  Related TATPURUSH Products
                </h2>
              </div>
              <button
                type="button"
                onClick={onBackToProducts}
                className="font-label text-label-lg text-light-primary hover:text-accent transition-colors cursor-pointer"
              >
                Explore All 25 Health &amp; Wellness SKUs
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {fallbackRelated.map((rel) => (
                <article
                  key={rel.id}
                  className="group rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-light-primary hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setBatches(1);
                      setOpenFaqIdx(0);
                      onSelectProduct(rel.id);
                    }}
                    className="text-left flex flex-col flex-1 cursor-pointer"
                  >
                    <div className="bg-white p-5 aspect-square border-b border-light-outline-variant/60 flex items-center justify-center overflow-hidden">
                      <ResilientImage
                        src={rel.imageUrl}
                        alt={rel.imageAlt}
                        width={280}
                        height={280}
                        className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>
                    <div className="p-gutter-md flex flex-col gap-1">
                      <span className="font-mono text-mono-sm text-accent">
                        {rel.packSize} · {rel.format}
                      </span>
                      <h3 className="font-headline text-title-md text-light-primary group-hover:underline">
                        {rel.shortName}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                        {rel.tagline}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
