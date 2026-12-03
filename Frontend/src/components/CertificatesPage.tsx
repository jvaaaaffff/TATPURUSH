import { useState, useMemo } from 'react';
import {
  CheckCircle2,
  MessageSquare,
  ClipboardCheck,
  FlaskConical,
  Leaf,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { CircularChevron } from './CircularChevron';
import {
  EXPORT_CERTIFICATES,
  ProductCategory,
} from '../data/certifications';
import {
  WhoGmpLogo,
  IsoCertifiedLogo,
  AyushPremiumLogo,
} from './CertificationLogos';

interface CertificatesPageProps {
  onBackToLookbook: () => void;
  onInquireCountry: (countryName: string) => void;
  onOpenQuoteCart: () => void;
}

const PRODUCT_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Certificates' },
  { id: 'herbs', label: 'Ayurvedic Herbs & Extracts' },
  { id: 'tablets', label: 'Ayurvedic Tablets' },
  { id: 'capsules', label: 'Ayurvedic Capsules' },
  { id: 'core', label: 'Core India Licenses' },
  { id: 'shipping', label: 'Shipping & Customs' },
];

interface ExporterFaqItem {
  id: string;
  topic: 'Lead Times' | 'Private Label & Packaging' | 'Sample Procurement' | 'Compliance & Logistics';
  question: string;
  answer: string;
}

const EXPORTER_FAQS: ExporterFaqItem[] = [
  {
    id: 'faq-lead-times',
    topic: 'Lead Times',
    question: 'What are standard production and dispatch lead times for export orders?',
    answer:
      'For stocked Tatpurush formulations and standard bulk herbal extracts (25kg drums), production, NABL COA release, and port dispatch take 12–15 working days. First-time private-label OEM orders with custom printed labels, cartons, or alu-alu foils require 21–28 working days from final artwork approval. Repeat private-label reorders ship within 14–18 working days.',
  },
  {
    id: 'faq-dossier-time',
    topic: 'Lead Times',
    question: 'How long does it take to prepare COPP, Free Sale Certificates, and Embassy Apostille?',
    answer:
      'In-house WHO-GMP, ISO 22000, Vegetarian HPMC, and batch COA documents are issued within 48 hours of batch completion. State AYUSH Free Sale Certificates (FSC) and COPP typically require 10–15 working days, while MEA Apostille or GCC Embassy legalization adds 7–10 working days depending on the destination country.',
  },
  {
    id: 'faq-private-label',
    topic: 'Private Label & Packaging',
    question: 'What packaging customization and private-label options are available?',
    answer:
      'We provide full turnkey OEM/ODM private labeling starting at 500 bottles per SKU for tablets and HPMC capsules (1,000 packs for alu-alu blisters and 200ml syrups). You can customize bottle material (white/amber HDPE, matte PET, or UV amber glass), cap style (child-resistant, induction-sealed, or graduated syrup cap), silica gel desiccants, mono-cartons, shrink sleeves, and multilingual FDA, EU, UK, or GCC compliant label artwork.',
  },
  {
    id: 'faq-custom-formula',
    topic: 'Private Label & Packaging',
    question: 'Can you customize herbal extract ratios, dosage strengths, or capsule shell colors?',
    answer:
      'Yes. Our R&D and WHO-GMP formulation team develops custom blends, adjusted mg strengths (e.g., 500mg to 1,000mg), standardized HPLC marker levels (such as 5%–10% withanolides or 95% curcuminoids), and natural chlorophyll/clear vegetarian HPMC shells. Custom formulations carry an MOQ starting at 1,000 bottles or 100,000 capsules/tablets.',
  },
  {
    id: 'faq-samples',
    topic: 'Sample Procurement',
    question: 'How can international buyers procure product samples before placing a bulk PO?',
    answer:
      'Importers and brand owners can request an Evaluation Sample Kit containing up to 4 formulations (sealed retail bottles or 100g–250g bulk extract pouches) via our Message desk or Quotation Request. Samples ship worldwide via DHL Express or FedEx Priority within 3–5 business days, accompanied by sample batch COAs, MSDS, and non-commercial customs invoices. Sample courier fees are 100% credited toward your first confirmed bulk export order.',
  },
  {
    id: 'faq-sample-lab',
    topic: 'Sample Procurement',
    question: 'Do pre-shipment samples include third-party heavy metal and microbial lab reports?',
    answer:
      'Yes. Every commercial sample and production lot can be supplied with NABL / ISO 17025 accredited third-party test reports covering heavy metals (Lead, Arsenic, Mercury, Cadmium per USP/EP/Prop 65 limits), total plate count, yeast/mold, absence of E. coli/Salmonella, aflatoxins, and ETO-free pesticide screening for EU/US customs.',
  },
  {
    id: 'faq-incoterms',
    topic: 'Compliance & Logistics',
    question: 'Which Incoterms, export ports, and payment terms do you support?',
    answer:
      'We ship under EXW, FOB (Nhava Sheva JNPT, Mundra Sea Port, Mumbai/Delhi Air Cargo), and CIF to any international port or airport. Standard bulk payment terms are 30%–50% advance T/T upon Proforma Invoice confirmation and balance against scan of Bill of Lading / Airway Bill, with confirmed Irrevocable L/C at sight available for full container load (FCL) orders.',
  },
];

export function CertificatesPage({
  onBackToLookbook,
  onInquireCountry,
  onOpenQuoteCart,
}: CertificatesPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [openFaqId, setOpenFaqId] = useState<string>('faq-lead-times');

  const filteredCertificates = useMemo(() => {
    if (activeCategory === 'all') return EXPORT_CERTIFICATES;
    return EXPORT_CERTIFICATES.filter((cert) =>
      cert.appliesTo.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <div className="flex flex-col">
      {/* Page Hero Banner */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackToLookbook}
              className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-accent transition-colors cursor-pointer"
            >
              <CircularChevron direction="left" />
              <span>Back to Visual Lookbook</span>
            </button>
            <span className="font-mono text-mono-sm text-light-secondary">
              Regulatory Dossier · 2026 Export Guide
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
                Compliance &amp; Global Export Directory
              </span>
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
                Certificates Required to Export Ayurvedic Herbs, Tablets &amp; Capsules.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
                Explore the core quality, product, and shipping documents used to prepare Ayurvedic herbs, extracts, tablets, and vegetarian capsules for export. The final dossier is tailored to the product and buyer requirements.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-1">
                <a
                  href="#common-export-documents"
                  className="px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  View Common Export Documents
                </a>
                <a
                  href="#exporter-faq"
                  className="px-gutter-lg py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:border-light-primary transition-colors whitespace-nowrap"
                >
                  Exporter FAQs
                </a>
                <button
                  type="button"
                  onClick={onOpenQuoteCart}
                  className="px-gutter-lg py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap cursor-pointer"
                >
                  Request COA &amp; Sample Dossier
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-gutter-md bg-light-surface-container-lowest p-gutter-lg rounded-2xl border border-light-outline-variant">
              <div className="flex flex-col items-center text-center gap-2">
                <WhoGmpLogo className="w-16 h-16 sm:w-20 sm:h-20" />
                <span className="font-headline text-title-md text-light-primary">
                  WHO-GMP
                </span>
                <span className="font-body text-body-sm text-light-secondary">
                  COPP Certified
                </span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <IsoCertifiedLogo className="w-16 h-16 sm:w-20 sm:h-20" />
                <span className="font-headline text-title-md text-light-primary">
                  ISO 22000
                </span>
                <span className="font-body text-body-sm text-light-secondary">
                  &amp; ISO 9001
                </span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <AyushPremiumLogo className="w-16 h-16 sm:w-20 sm:h-20" />
                <span className="font-headline text-title-md text-light-primary">
                  AYUSH
                </span>
                <span className="font-body text-body-sm text-light-secondary">
                  Premium Mark
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Comparison Matrix: Herbs vs Tablets vs Capsules */}
      <section className="max-w-7xl w-full mx-auto px-gutter-lg pt-section pb-8">
        <div className="flex flex-col gap-gutter-md mb-gutter-lg">
          <span className="font-mono text-mono-sm text-accent uppercase">
            Quick Product Breakdown
          </span>
          <h2 className="font-headline text-headline-lg text-light-primary">
            Mandatory Export Checklist by Dosage Form
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3">
            <div className="border-b border-light-outline-variant pb-3">
              <span className="font-mono text-mono-sm text-accent">
                HS 1211.90 · HS 1302.19
              </span>
              <h3 className="font-headline text-title-lg text-light-primary mt-1">
                Raw Ayurvedic Herbs &amp; Bulk Extracts
              </h3>
            </div>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>DGFT IEC + SHEFEXIL / APEDA RCMC</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>Phytosanitary Certificate (NPPO / PQIS India)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>CITES / Legal Procurement Certificate (restricted species)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>NPOP / USDA / EU Organic Transaction Certificate</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>NABL COA (Heavy Metals, Pesticides, Aflatoxins, ETO-Free)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>Fumigation (ISPM-15), MSDS &amp; Certificate of Origin</span>
              </li>
            </ul>
          </div>

          <div className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3">
            <div className="border-b border-light-outline-variant pb-3">
              <span className="font-mono text-mono-sm text-accent">
                HS 3004.9011 · HS 2106.9099
              </span>
              <h3 className="font-headline text-title-lg text-light-primary mt-1">
                Ayurvedic Tablets (Compressed / Coated)
              </h3>
            </div>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>AYUSH Manufacturing License (Form 25-D / 25-E)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>WHO-GMP &amp; COPP (Certificate of Pharmaceutical Product)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>Free Sale Certificate (FSC) &amp; AYUSH Premium Mark</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>ISO 9001:2015, ISO 22000 &amp; PHARMEXCIL RCMC</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>Batch COA (Disintegration, Assay, Heavy Metals, Micro)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>ICH Stability Data, FSSAI Export (if Nutraceutical) &amp; COO</span>
              </li>
            </ul>
          </div>

          <div className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3">
            <div className="border-b border-light-outline-variant pb-3">
              <span className="font-mono text-mono-sm text-accent">
                HS 3004.9011 · 100% HPMC
              </span>
              <h3 className="font-headline text-title-lg text-light-primary mt-1">
                Ayurvedic Capsules (Vegetarian HPMC)
              </h3>
            </div>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>AYUSH Manufacturing License + WHO-GMP / COPP</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>100% Vegetarian HPMC &amp; BSE/TSE-Free Shell Certificate</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>Halal &amp; Kosher Certification (GCC, SEA, Global Retail)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>Free Sale Certificate (FSC) &amp; ISO 22000 / HACCP</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>Batch COA (Dissolution, HPLC Assay, Heavy Metals &amp; Micro)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-1" aria-hidden="true" />
                <span>ICH Stability Dossier, Non-GMO Declaration &amp; COO</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Filterable Detailed Export Certificate Directory */}
      <section className="max-w-7xl w-full mx-auto px-gutter-lg py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md mb-gutter-lg">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase">
              Full Documentation Library
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary mt-1">
              Export Certificates &amp; Licensing Specifications
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-light-surface-container rounded-lg">
            {PRODUCT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 py-1.5 rounded-md font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {filteredCertificates.map((cert) => (
            <article
              key={cert.id}
              className="p-gutter-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-mono-sm font-mono">
                  <span className="text-accent">{cert.shortCode}</span>
                  <span className="text-light-secondary">
                    {cert.requirementLevel}
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-light-primary">
                  {cert.name}
                </h3>
                <p className="font-body text-body-sm text-light-secondary">
                  Issuing Authority: {cert.authority}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {cert.purpose}
                </p>
              </div>
              <div className="pt-3 border-t border-light-outline-variant/60 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 font-mono text-mono-sm text-light-secondary">
                <span className="min-w-0 truncate">{cert.hsScope}</span>
                <span className="tabular-nums text-right">{cert.validity}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Shared Export Documentation Checklist */}
      <section
        id="common-export-documents"
        className="bg-light-surface-container-low border-t border-light-outline-variant py-section"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div>
              <span className="font-mono text-mono-sm text-accent uppercase">
                Shared Export Dossier
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary mt-1">
                Common Export Documentation
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1 max-w-2xl">
                A practical overview of the documents that support product quality, regulatory review, and customs clearance across export orders.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenQuoteCart}
              className="inline-flex items-center justify-center gap-2 px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              <span>Request a Document Pack</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
            <article className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-light-surface-container-low flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-light-primary" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-mono-sm text-accent uppercase">01 · Business</span>
                  <h3 className="font-headline text-title-md text-light-primary">Exporter Credentials</h3>
                </div>
              </div>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>Import Export Code (IEC)</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>Relevant Export Promotion Council RCMC</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>Manufacturing and facility credentials, where applicable</span></li>
              </ul>
            </article>

            <article className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-light-surface-container-low flex items-center justify-center">
                  <FlaskConical className="w-5 h-5 text-light-primary" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-mono-sm text-accent uppercase">02 · Quality</span>
                  <h3 className="font-headline text-title-md text-light-primary">Product &amp; Batch Dossier</h3>
                </div>
              </div>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>Batch Certificate of Analysis (COA)</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>Relevant laboratory reports and product specifications</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>WHO-GMP, COPP, or Free Sale documents for applicable formulations</span></li>
              </ul>
            </article>

            <article className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-light-surface-container-low flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-light-primary" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-mono-sm text-accent uppercase">03 · Product-specific</span>
                  <h3 className="font-headline text-title-md text-light-primary">Ingredient Declarations</h3>
                </div>
              </div>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>Phytosanitary documents for raw botanicals, when required</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>Organic transaction certificates for certified-organic lots</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>CITES or legal sourcing permits for regulated species</span></li>
              </ul>
            </article>

            <article className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-light-surface-container-low flex items-center justify-center">
                  <PackageCheck className="w-5 h-5 text-light-primary" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-mono-sm text-accent uppercase">04 · Shipment</span>
                  <h3 className="font-headline text-title-md text-light-primary">Customs &amp; Logistics</h3>
                </div>
              </div>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>Commercial invoice, packing list, and Certificate of Origin</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>MSDS and carrier handling declarations, as applicable</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" /><span>Fumigation and ISPM-15 records when shipment packaging requires them</span></li>
              </ul>
            </article>
          </div>

          <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col md:flex-row md:items-center gap-gutter-md">
            <div className="w-11 h-11 rounded-xl bg-light-surface-container-low flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5 text-light-primary" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-headline text-title-md text-light-primary">Built around your order—not a one-size-fits-all checklist</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                Document needs vary with product classification, ingredients, buyer requirements, and shipment details. Share your product list and we’ll help identify the applicable dossier before order confirmation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onInquireCountry('Export documentation and compliance request')}
              className="inline-flex items-center justify-center gap-2 px-gutter-lg py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Ask About Documents</span>
            </button>
          </div>
        </div>
      </section>

      {/* Exporter FAQ Section: Lead Times, Private Label Packaging & Sample Procurement */}
      <section
        id="exporter-faq"
        className="max-w-7xl w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase">
              Importer &amp; Exporter FAQ
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary mt-1">
              Lead Times, Private-Label Packaging &amp; Sample Procurement
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1 max-w-2xl">
              Answers to the most common operational questions from international distributors, retail wellness brands, and contract importers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onInquireCountry('International Private-Label / Sample Request')}
            className="inline-flex items-center gap-2 px-gutter-lg py-2.5 rounded-full bg-accent text-on-accent font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Request Evaluation Samples</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Key Operational Highlights Sidebar */}
          <div className="lg:col-span-4 p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-4">
            <h3 className="font-headline text-title-lg text-light-primary">
              Export Readiness Snapshot
            </h3>
            <dl className="flex flex-col gap-3 font-body text-body-sm">
              <div className="pb-3 border-b border-light-outline-variant/60">
                <dt className="font-mono text-mono-sm text-accent uppercase">
                  Standard Lead Time
                </dt>
                <dd className="text-light-on-surface mt-0.5 tabular-nums">
                  12–15 days (Stock / Bulk) · 21–28 days (Custom Private Label)
                </dd>
              </div>
              <div className="pb-3 border-b border-light-outline-variant/60">
                <dt className="font-mono text-mono-sm text-accent uppercase">
                  Private Label MOQ
                </dt>
                <dd className="text-light-on-surface mt-0.5 tabular-nums">
                  500 Bottles (Tablets &amp; HPMC Caps) · 1,000 Units (Blisters &amp; Syrups)
                </dd>
              </div>
              <div>
                <dt className="font-mono text-mono-sm text-accent uppercase">
                  Sample Dispatch
                </dt>
                <dd className="text-light-on-surface mt-0.5 tabular-nums">
                  3–5 business days via DHL / FedEx with batch COA (100% credited on PO)
                </dd>
              </div>
            </dl>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            {EXPORTER_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden transition-colors hover:border-light-primary"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-gutter-lg py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-mono-sm text-accent uppercase">
                        {faq.topic}
                      </span>
                      <span className="font-headline text-title-md text-light-primary">
                        {faq.question}
                      </span>
                    </div>
                    <CircularChevron
                      direction="down"
                      size="sm"
                      className={`text-light-secondary transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-light-primary' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="px-gutter-lg pb-5 pt-1 border-t border-light-outline-variant/50 font-body text-body-md text-light-on-surface-variant"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
