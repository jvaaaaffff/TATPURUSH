import { useEffect, useState, FormEvent } from 'react';
import { X, CheckCircle2, Send } from 'lucide-react';
import { submitBulkInquiry } from '../services/tatpurushApi';
import { BrandLoadingIndicator } from './BrandLoadingIndicator';

interface BulkMessageModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
  customLogoUrl?: string | null;
}

export function BulkMessageModal({
  isOpen,
  initialSubject = '',
  onClose,
  customLogoUrl,
}: BulkMessageModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [companyCountry, setCompanyCountry] = useState('');
  const [orderType, setOrderType] = useState('Bulk Ayurvedic Tablets & Capsules');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentTicket, setSentTicket] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && initialSubject) {
      setMessage(initialSubject);
    }
  }, [isOpen, initialSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setSentTicket(null);
    setError(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, business email, and bulk order message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please provide a valid business email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitBulkInquiry({
        name: name.trim(),
        email: email.trim(),
        companyCountry: companyCountry.trim(),
        orderType,
        message: message.trim(),
      });
      setSentTicket(result.ticketId);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send bulk inquiry message. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setCompanyCountry('');
    setMessage('');
    setSentTicket(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/50 p-gutter-md backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bulk-message-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl max-w-md w-full p-gutter-lg shadow-xl flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase">
              Direct Export Desk
            </span>
            <h2
              id="bulk-message-title"
              className="font-headline text-headline-sm text-light-primary mt-0.5"
            >
              Bulk Order Inquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface-variant transition-colors cursor-pointer"
            aria-label="Close bulk order message modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {sentTicket ? (
          <div className="flex flex-col gap-gutter-md py-gutter-xs">
            <div className="p-gutter-md rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-start gap-gutter-sm">
              <CheckCircle2
                className="w-5 h-5 shrink-0 mt-0.5 text-light-primary"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <p className="font-headline text-title-md text-light-primary">
                  Message Sent · Ticket {sentTicket}
                </p>
                <p className="font-body text-body-md">
                  Thank you, {name}. Our bulk export manager has received your inquiry regarding{' '}
                  <strong>{orderType}</strong> and will reply to {email} with MOQ tiers, COA samples, and shipping estimates within 12 business hours.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Message our export specialists directly for container loads, custom formulations, private-label OEM, or country-specific compliance certificates.
            </p>

            <div>
              <label
                htmlFor="bulk-name"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Your Name *
              </label>
              <input
                id="bulk-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
            </div>

            <div>
              <label
                htmlFor="bulk-email"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Business Email *
              </label>
              <input
                id="bulk-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="bulk-company"
                  className="block font-label text-label-md text-light-on-surface mb-1"
                >
                  Company &amp; Country
                </label>
                <input
                  id="bulk-company"
                  type="text"
                  value={companyCountry}
                  onChange={(e) => setCompanyCountry(e.target.value)}
                  placeholder="e.g., Vitalis GmbH, Germany"
                  className="w-full px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="bulk-type"
                  className="block font-label text-label-md text-light-on-surface mb-1"
                >
                  Product Division
                </label>
                <select
                  id="bulk-type"
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  <option value="Bulk Ayurvedic Tablets & Capsules">Tablets &amp; Capsules</option>
                  <option value="Raw Ayurvedic Herbs & Churnas">Raw Herbs &amp; Churnas</option>
                  <option value="Standardized Bulk Extracts (25kg Drums)">Bulk Extracts (25kg Drums)</option>
                  <option value="Herbal Syrups & Tonics">Herbal Syrups</option>
                  <option value="Private Label OEM & Country Certificates">OEM &amp; Export Certificates</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="bulk-message"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Order Volume &amp; Requirements *
              </label>
              <textarea
                id="bulk-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share required SKUs, estimated order quantity (bottles / kg), destination port, and required certificates (WHO-GMP, Halal, Organic, etc.)..."
                className="w-full px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary resize-y"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-body-sm text-light-error bg-light-error-container/40 px-3 py-2 rounded-lg"
              >
                {error}
              </p>
            )}

            {isSubmitting && (
              <BrandLoadingIndicator
                label="Sending bulk order inquiry"
                customLogoUrl={customLogoUrl}
                size="sm"
                className="py-2"
              />
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity flex items-center justify-center gap-2 cursor-pointer mt-1"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>
                {isSubmitting ? 'Sending Inquiry...' : 'Send Bulk Order Message'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
