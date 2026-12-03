import { ChangeEvent } from 'react';
import {
  ShieldCheck,
  Globe2,
  MessageSquare,
  Upload,
  RotateCcw,
  Play,
} from 'lucide-react';
import { CircularChevron } from './CircularChevron';
import { EXPORT_CAPABILITIES, COUNTRY_EXPORT_RULES } from '../data/certifications';
import {
  WhoGmpLogo,
  IsoCertifiedLogo,
  AyushPremiumLogo,
} from './CertificationLogos';
import { ResilientImage } from './ResilientImage';
import { TrustIndicators } from './TrustIndicators';
import { BrandLogo } from './BrandLogo';
import brandStabilityFacility from '../assets/images/brand_stability_facility_1796184385383.webp';
import heroSceneTwo from '../assets/images/hero_ayurvedic_reel_two_1796184383370.webp';

interface AboutPageProps {
  customLogoUrl?: string | null;
  onUploadLogo: (dataUrl: string) => void;
  onResetLogo: () => void;
  onReplayLoader: () => void;
  onBackHome: () => void;
  onOpenCertificates: () => void;
  onOpenProducts: () => void;
  onOpenBulkMessage: (prefill?: string) => void;
}

const STABILITY_METRICS = [
  {
    value: '15+ Years',
    label: 'Botanical Export Continuity',
    detail: 'Consistent year-round farm-to-port supply chain across Gujarat, Madhya Pradesh, and Himalayan sourcing zones.',
  },
  {
    value: '42+ Markets',
    label: 'Active Global Destinations',
    detail: 'Proven regulatory clearance across US FDA, EU EFSA, UK FSA, UAE Montaji, Saudi SFDA, and Australia TGA.',
  },
  {
    value: '100% NABL',
    label: 'Batch Lab Traceability',
    detail: 'Every shipment releases with HPLC active-marker assay, USP/EP heavy metal screening, and microbial COA.',
  },
  {
    value: '99.4% On-Time',
    label: 'Port & Air Dispatch Reliability',
    detail: 'Direct export coordination via Nhava Sheva (JNPT), Mundra Sea Port, and Mumbai/Delhi Air Cargo hubs.',
  },
];

export function AboutPage({
  customLogoUrl,
  onUploadLogo,
  onResetLogo,
  onReplayLoader,
  onBackHome,
  onOpenCertificates,
  onOpenProducts,
  onOpenBulkMessage,
}: AboutPageProps) {
  const handleLogoFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-accent transition-colors cursor-pointer"
            >
              <CircularChevron direction="left" />
              <span>Back to Home</span>
            </button>
            <span className="font-mono text-mono-sm text-light-secondary">
              Anand, Gujarat · India · Global Export Desk
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
                Brand Stability &amp; Export Heritage
              </span>
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
                Built for Long-Term Global Supply Stability.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                TATPURUSH combines traditional Indian Ayurvedic mastery with audited WHO-GMP pharmaceutical manufacturing—giving international distributors, pharmacies, and private-label brands dependable batch consistency, transparent lab verification, and predictable container lead times.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenProducts}
                  className="px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Explore Export Catalog
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBulkMessage(
                      'Hello TATPURUSH team, we would like to discuss a long-term private-label / wholesale supply partnership.'
                    )
                  }
                  className="px-gutter-lg py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                >
                  Partner With Us
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                <ResilientImage
                  src={brandStabilityFacility}
                  alt="TATPURUSH WHO-GMP manufacturing and international logistics hub"
                  className="w-full h-80 lg:h-96 object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  fallbackLabel="WHO-GMP Export Hub"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Stability Quantitative Proof Strip */}
      <section className="max-w-7xl w-full mx-auto px-gutter-lg py-section">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {STABILITY_METRICS.map((metric) => (
            <article
              key={metric.label}
              className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2"
            >
              <span className="font-headline text-headline-lg text-light-primary tabular-nums">
                {metric.value}
              </span>
              <h2 className="font-headline text-title-md text-accent">
                {metric.label}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {metric.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Analytical Laboratory & Quality Continuity Split */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="group rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <ResilientImage
                src={heroSceneTwo}
                alt="TATPURUSH analytical quality laboratory and botanical extraction vessels"
                className="w-full h-80 lg:h-96 object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                fallbackLabel="Botanical Extraction & QA Lab"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent uppercase">
              Quality Continuity Guarantee
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary">
              Standardized Potency, Audited From Farm to Final Carton.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Brand stability in botanical exports means batch #50 performs identically to batch #1. Every incoming raw herb lot is HPTLC-authenticated for true botanical species, screened for heavy metals and pesticide residues, and standardized for active markers before encapsulation or tablet compression.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="p-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center text-center gap-1.5">
                <WhoGmpLogo className="w-12 h-12" />
                <span className="font-headline text-body-sm font-semibold text-light-primary">
                  WHO-GMP
                </span>
              </div>
              <div className="p-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center text-center gap-1.5">
                <IsoCertifiedLogo className="w-12 h-12" />
                <span className="font-headline text-body-sm font-semibold text-light-primary">
                  ISO 22000
                </span>
              </div>
              <div className="p-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center text-center gap-1.5">
                <AyushPremiumLogo className="w-12 h-12" />
                <span className="font-headline text-body-sm font-semibold text-light-primary">
                  AYUSH
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenCertificates}
              className="self-start inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-accent transition-colors pt-1 cursor-pointer"
            >
              <span>Inspect Full Certificate &amp; Country Directory</span>
              <CircularChevron />
            </button>
          </div>
        </div>
      </section>

      {/* Commercial Trust Indicators: Payment Terms (LC, TT) & Shipping Lead Time Guarantees */}
      <div className="bg-light-surface-container-low border-t border-light-outline-variant">
        <TrustIndicators variant="full" />
      </div>

      {/* Turnkey Export Operations & Brand Logo Injection */}
      <section className="max-w-7xl w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase">
              Turnkey Export Infrastructure
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary mt-1">
              From Botanical Extraction to Global Customs Clearance
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenCertificates}
            className="inline-flex items-center gap-2 px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe2 className="w-4 h-4" aria-hidden="true" />
            <span>View {COUNTRY_EXPORT_RULES.length} Country Export Rules</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {EXPORT_CAPABILITIES.map((cap) => (
            <article
              key={cap.index}
              className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-md transition-all duration-200 ease-out hover:border-light-primary hover:scale-[1.015] motion-reduce:hover:scale-100"
            >
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-sm text-accent">
                  {cap.index}.
                </span>
                <h3 className="font-headline text-title-lg text-light-primary">
                  {cap.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {cap.description}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-secondary pt-3 border-t border-light-outline-variant/60">
                {cap.meta}
              </span>
            </article>
          ))}
        </div>

        {/* Official Brand Logo & Splash Loader Control */}
        <div className="p-gutter-lg rounded-2xl bg-light-surface-container-low border border-light-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-4">
            <BrandLogo customLogoUrl={customLogoUrl} size="md" />
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-mono-sm text-accent uppercase">
                Brand Identity &amp; Logo Loader
              </span>
              <h3 className="font-headline text-title-lg text-light-primary">
                Inject Your Official Logo Across Header, Footer &amp; Loading Screen
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Upload a PNG, SVG, or WebP brand logo to apply it live across the entire website and preview the logo loading screen.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer">
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>{customLogoUrl ? 'Replace Brand Logo' : 'Upload Brand Logo'}</span>
              <input
                type="file"
                accept="image/png,image/svg+xml,image/webp,image/jpeg"
                onChange={handleLogoFile}
                className="hidden"
              />
            </label>
            <button
              type="button"
              onClick={onReplayLoader}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Preview Logo Loader</span>
            </button>
            {customLogoUrl && (
              <button
                type="button"
                onClick={onResetLogo}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-light-outline-variant text-light-secondary font-label text-label-md hover:border-light-primary hover:text-light-primary transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Direct Export Desk CTA */}
        <div className="rounded-2xl bg-light-primary text-light-on-primary p-gutter-lg lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-mono-sm text-light-inverse-primary uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Dedicated Account &amp; Regulatory Support</span>
            </span>
            <h3 className="font-headline text-headline-lg text-light-on-primary">
              Ready to Build a Stable Ayurvedic Product Line?
            </h3>
            <p className="font-body text-body-md text-light-inverse-primary">
              Speak directly with our Anand, Gujarat export team for evaluation sample kits, private-label packaging timelines, and country-specific dossiers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBulkMessage('')}
            className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Message Export Desk</span>
          </button>
        </div>
      </section>
    </div>
  );
}
