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
  const [notificationSent, setNotificationSent] = useState<boolean | undefined>();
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
    setNotificationSent(undefined);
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
      setNotificationSent(result.notificationSent);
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
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl max-w-2xl w-full p-4 sm:p-6 shadow-xl flex flex-col gap-gutter-md max-h-[92dvh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-gutter-sm">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase">
              TATPURUSH · EXPORT DESK
            </span>
            <h2
              id="cart-modal-title"
              className="font-headline text-headline-sm text-light-primary mt-1"
            >
              Request a quotation
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              Review your products, then tell us where to send your quote.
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
            <div
              className={`p-gutter-md rounded-lg flex items-start gap-gutter-sm ${
                notificationSent === false
                  ? 'bg-light-error-container/40 text-light-error'
                  : 'bg-light-secondary-container text-light-on-secondary-container'
              }`}
            >
              <CheckCircle2
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  notificationSent === false ? 'text-light-error' : 'text-light-primary'
                }`}
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <p className="font-headline text-title-md text-light-primary">
                  Quotation Request Received · Ref {submittedRef}
                </p>
                <p
                  role={notificationSent === false ? 'alert' : undefined}
                  className="font-body text-body-md"
                >
                  {notificationSent
                    ? `Thank you, ${company}. Your export quotation request (${submittedCount} MOQ ${submittedCount === 1 ? 'lot' : 'lots'} · ${incoterm}) for ${country} was sent to our export desk. We’ll reply to ${email} within 24 hours.`
                    : `Thank you, ${company}. Your request has been saved with reference ${submittedRef}, but the export-desk email alert was not delivered. Please email exports@tatpurushexports.com if your request is time-sensitive.`}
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
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-headline text-title-md text-light-primary">
                    Products in your request
                  </h3>
                  <p className="font-body text-body-sm text-light-secondary">
                    Adjust the number of minimum-order lots as needed.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-light-surface-container px-3 py-1 font-mono text-mono-sm text-light-secondary">
                  {items.length} {items.length === 1 ? 'product' : 'products'}
                </span>
              </div>
              {items.length === 0 ? (
                <p className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3 font-body text-body-sm text-light-on-surface-variant">
                  No products added yet. You can still send a general quotation request, or close this window and add products from the catalog.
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
              className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-md"
              noValidate
            >
              <fieldset className="flex flex-col gap-3">
                <legend className="font-headline text-title-md text-light-primary">
                  Your contact details
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="quote-company" className="font-label text-label-md text-light-on-surface">
                      Company or distributor <span className="text-accent">*</span>
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      autoComplete="organization"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company name"
                      className="w-full min-h-11 px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="quote-email" className="font-label text-label-md text-light-on-surface">
                      Work email <span className="text-accent">*</span>
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full min-h-11 px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="quote-country" className="font-label text-label-md text-light-on-surface">
                    Ship-to country <span className="text-accent">*</span>
                  </label>
                  <input
                    id="quote-country"
                    type="text"
                    autoComplete="country-name"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Country where the order will be delivered"
                    className="w-full min-h-11 px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                  />
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-3 border-t border-light-outline-variant pt-gutter-md">
                <legend className="font-headline text-title-md text-light-primary">
                  Delivery and branding
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {([
                    ['FOB', 'You arrange shipping'],
                    ['CIF', 'Shipping included'],
                    ['EXW', 'You arrange pickup'],
                  ] as const).map(([term, description]) => (
                    <label
                      key={term}
                      className={`flex items-start gap-2 rounded-lg border p-3 cursor-pointer transition-colors ${
                        incoterm === term
                          ? 'border-light-primary bg-light-secondary-container/40'
                          : 'border-light-outline-variant bg-light-surface hover:border-light-primary'
                      }`}
                    >
                      <input
                        type="radio"
                        name="quote-incoterm"
                        value={term}
                        checked={incoterm === term}
                        onChange={() => setIncoterm(term)}
                        className="mt-1 accent-[#005b82]"
                      />
                      <span className="flex flex-col">
                        <span className="font-label text-label-md text-light-primary">{term}</span>
                        <span className="font-body text-body-sm text-light-secondary">{description}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <label className="flex items-start gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privateLabel}
                    onChange={(e) => setPrivateLabel(e.target.checked)}
                    className="mt-1 rounded border-light-outline-variant text-light-primary focus:ring-accent"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="font-label text-label-md text-light-primary">I’m interested in private-label branding</span>
                    <span className="font-body text-body-sm text-light-secondary">We’ll include custom packaging options in the quote.</span>
                  </span>
                </label>
              </fieldset>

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
                className="w-full min-h-12 py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity mt-1 cursor-pointer"
              >
                {isSubmitting ? 'Sending your request...' : 'Send quotation request'}
              </button>
              <p className="text-center font-body text-body-sm text-light-secondary">
                Required fields are marked <span className="text-accent">*</span>. We’ll reply to your work email.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
