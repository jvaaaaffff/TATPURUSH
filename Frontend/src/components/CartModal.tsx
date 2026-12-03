import { useEffect, useState, FormEvent } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { submitExportQuote } from '../services/tatpurushApi';
import { BrandLoadingIndicator } from './BrandLoadingIndicator';

export interface CartEntry {
  id: string;
  name: string;
  moq: string;
  batches: number;
}

interface CartModalProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateBatches: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  customLogoUrl?: string | null;
}

export function CartModal({
  isOpen,
  items,
  onClose,
  onUpdateBatches,
  onRemoveItem,
  onClearCart,
  customLogoUrl,
}: CartModalProps) {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [incoterm, setIncoterm] = useState<'FOB' | 'CIF' | 'EXW'>('FOB');
  const [privateLabel, setPrivateLabel] = useState(true);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedCount, setSubmittedCount] = useState<number>(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmittedRef(null);
    setFormError(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!company.trim() || !email.trim() || !country.trim()) {
      setFormError('Please complete all required company, email, and destination fields.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setFormError('Please enter a valid business email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitExportQuote({
        company: company.trim(),
        email: email.trim(),
        country: country.trim(),
        incoterm,
        privateLabel,
        items,
      });
      setSubmittedCount(result.totalLots);
      setSubmittedRef(result.refCode);
      onClearCart();
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Unable to submit export inquiry. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/50 p-gutter-md backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl max-w-lg w-full p-gutter-lg shadow-xl flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
          <div>
            <h2
              id="cart-modal-title"
              className="font-headline text-headline-sm text-light-primary"
            >
              Export Quotation Request
            </h2>
            <p className="font-mono text-mono-sm text-light-secondary">
              WHO-GMP · Proforma Invoice &amp; FOB / CIF Pricing
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface-variant transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Close Export Quotation Request"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submittedRef ? (
          <div className="flex flex-col gap-gutter-md py-gutter-sm">
            <div className="p-gutter-md rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-start gap-gutter-sm">
              <CheckCircle2
                className="w-5 h-5 shrink-0 mt-0.5 text-light-primary"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <p className="font-headline text-title-md text-light-primary">
                  Quotation Request Received · Ref {submittedRef}
                </p>
                <p className="font-body text-body-md">
                  Thank you, {company}. Your export quotation request
                  {submittedCount > 0
                    ? ` (${submittedCount} MOQ ${submittedCount === 1 ? 'lot' : 'lots'} · ${incoterm})`
                    : ` (${incoterm})`}
                  {' '}for {country} has been logged. Our export desk will send formal proforma pricing and NABL COA files to {email} within 24 hours.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Return to Catalog
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-gutter-sm">
              {items.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant py-gutter-xs">
                  No products selected yet. Click &ldquo;Get Quotation&rdquo; on any formulation to include its MOQ in this quotation request, or submit a general export inquiry below.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-headline text-title-md text-light-on-surface truncate">
                        {item.name}
                      </p>
                      <p className="font-mono text-mono-sm text-light-secondary tabular-nums">
                        MOQ: {item.moq} × {item.batches}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center border border-light-outline-variant rounded-full bg-light-surface-container-lowest">
                        <button
                          type="button"
                          onClick={() => onUpdateBatches(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-light-on-surface-variant hover:text-light-primary rounded-l-full"
                          aria-label={`Decrease batch count for ${item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2 font-mono text-mono-sm tabular-nums text-light-primary">
                          {item.batches}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateBatches(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-light-on-surface-variant hover:text-light-primary rounded-r-full"
                          aria-label={`Increase batch count for ${item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1.5 text-light-error hover:bg-light-error-container/50 rounded-full transition-colors"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md"
              noValidate
            >
              <div className="flex items-center justify-between gap-2 pb-1">
                <div className="flex items-center gap-1 p-1 bg-light-surface-container rounded-lg">
                  {(['FOB', 'CIF', 'EXW'] as const).map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setIncoterm(term)}
                      className={`px-3 py-1 rounded-md font-mono text-mono-sm transition-colors whitespace-nowrap shrink-0 ${
                        incoterm === term
                          ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                          : 'text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      {term}
                    </button>
                  ))}
                </div>
                <label className="flex items-center gap-2 text-body-sm text-light-on-surface-variant cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={privateLabel}
                    onChange={(e) => setPrivateLabel(e.target.checked)}
                    className="rounded border-light-outline-variant text-light-primary focus:ring-accent"
                  />
                  <span>Private Label OEM</span>
                </label>
              </div>

              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company / Distributor Name"
                aria-label="Company or Distributor Name"
                className="w-full px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Business Email"
                aria-label="Business Email"
                className="w-full px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
              <input
                type="text"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Destination Country"
                aria-label="Destination Country"
                className="w-full px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />

              {formError && (
                <p
                  role="alert"
                  className="text-body-sm text-light-error bg-light-error-container/40 px-3 py-2 rounded-lg"
                >
                  {formError}
                </p>
              )}

              {isSubmitting && (
                <BrandLoadingIndicator
                  label="Sending export quotation request"
                  customLogoUrl={customLogoUrl}
                  size="sm"
                  className="py-2"
                />
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity mt-1 cursor-pointer"
              >
                {isSubmitting ? 'Submitting Quotation Request...' : 'Request Export Quotation'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
