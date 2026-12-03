import { Landmark, Clock, Ship, FileCheck2 } from 'lucide-react';

interface TrustIndicatorsProps {
  variant?: 'full' | 'compact';
  className?: string;
}

const TRUST_PILLARS = [
  {
    icon: Landmark,
    kicker: 'Payment Terms · LC & TT',
    title: 'Irrevocable L/C & Wire T/T',
    detail:
      'Confirmed Letter of Credit (L/C at sight) for full container loads, or 30%–50% Advance T/T with balance against Bill of Lading / AWB scan.',
    highlight: 'L/C at Sight · Bank T/T · Proforma Protected',
  },
  {
    icon: Clock,
    kicker: 'Lead Time Guarantee',
    title: '12–15 Days Stock · 21–28 Days OEM',
    detail:
      'Guaranteed port dispatch within 12–15 working days for standard export SKUs and 21–28 working days for custom private-label runs.',
    highlight: '99.4% On-Time Port Handover',
  },
  {
    icon: Ship,
    kicker: 'Global Shipping Terms',
    title: 'FOB · CIF · EXW Air & Sea',
    detail:
      'ISPM-15 fumigated export pallets shipped via Nhava Sheva (JNPT), Mundra Sea Port, and Mumbai/Delhi Air Cargo with 3–5 day DHL sample kits.',
    highlight: '42+ Destination Countries',
  },
  {
    icon: FileCheck2,
    kicker: 'Pre-Shipment Assurance',
    title: 'NABL COA & Customs Dossier',
    detail:
      'Every export lot releases with HPLC marker assay, USP/EP heavy-metal clearance, COPP/FSC, and DGFT Certificate of Origin.',
    highlight: 'Zero-Recall Batch Traceability',
  },
];

export function TrustIndicators({
  variant = 'full',
  className = '',
}: TrustIndicatorsProps) {
  if (variant === 'compact') {
    return (
      <div
        className={`border-b border-light-outline-variant bg-light-surface-container-low ${className}`}
      >
        <div className="max-w-[1440px] w-full mx-auto px-gutter-lg py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TRUST_PILLARS.slice(1).map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0 text-light-primary">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-mono text-mono-sm text-accent uppercase">
                    {item.kicker}
                  </span>
                  <span className="font-headline text-title-md text-light-primary">
                    {item.title}
                  </span>
                  <span className="font-body text-body-sm text-light-secondary">
                    {item.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="trust-indicators-heading"
      className={`max-w-[1440px] w-full mx-auto px-gutter-lg py-10 lg:py-12 flex flex-col gap-gutter-lg ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-gutter-md">
        <div>
          <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
            Commercial &amp; Logistics Trust Indicators
          </span>
          <h2
            id="trust-indicators-heading"
            className="font-headline text-headline-lg text-light-primary mt-1"
          >
            Transparent Payment Terms &amp; Guaranteed Shipping Lead Times
          </h2>
        </div>
        <span className="font-mono text-mono-sm text-light-secondary">
          LC · TT · FOB · CIF · EXW · DHL Samples
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {TRUST_PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4 transition-all duration-200 ease-out hover:border-light-primary hover:scale-[1.015] motion-reduce:hover:scale-100"
            >
              <div className="flex flex-col gap-2.5">
                <div className="w-10 h-10 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-mono-sm text-accent uppercase">
                  {item.kicker}
                </span>
                <h3 className="font-headline text-title-lg text-light-primary">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.detail}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-secondary pt-3 border-t border-light-outline-variant/60 tabular-nums">
                {item.highlight}
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
