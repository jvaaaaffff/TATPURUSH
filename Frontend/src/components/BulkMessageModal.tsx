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
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [orderType, setOrderType] = useState('Bulk Ayurvedic Tablets & Capsules');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentTicket, setSentTicket] = useState<string | null>(null);
  const [notificationSent, setNotificationSent] = useState<boolean | undefined>();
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
    setNotificationSent(undefined);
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
        companyCountry: [company.trim(), country.trim()].filter(Boolean).join(', '),
        orderType,
        message: message.trim(),
      });
      setSentTicket(result.ticketId);
      setNotificationSent(result.notificationSent);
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
    setCompany('');
    setCountry('');
    setMessage('');
    setSentTicket(null);
    setNotificationSent(undefined);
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
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl max-w-xl w-full p-4 sm:p-6 shadow-xl flex flex-col gap-gutter-md max-h-[92dvh] overflow-y-auto">
        <div className="flex items-start justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase">
              TATPURUSH · EXPORT DESK
            </span>
            <h2
              id="bulk-message-title"
              className="font-headline text-headline-sm text-light-primary mt-0.5"
            >
              Send a new message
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
                  Message Sent · Ticket {sentTicket}
                </p>
                <p
                  role={notificationSent === false ? 'alert' : undefined}
                  className="font-body text-body-md"
                >
                  {notificationSent
                    ? `Thank you, ${name}. Our export desk has received your ${orderType} inquiry and will reply to ${email} with MOQ details and shipping estimates.`
                    : `Thank you, ${name}. Your inquiry is saved as ticket ${sentTicket}, but the export-desk email alert was not delivered. Please email exports@tatpurushexports.com if your request is time-sensitive.`}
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
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            <p className="rounded-lg bg-light-surface-container-low p-3 font-body text-body-sm text-light-on-surface-variant">
              Tell us what products or support you need. Our export team will reply to your work email.
            </p>

            <fieldset className="flex flex-col gap-3">
              <legend className="font-headline text-title-md text-light-primary">
                Your details
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="bulk-name" className="font-label text-label-md text-light-on-surface">
                    Your name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="bulk-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full min-h-11 px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="bulk-email" className="font-label text-label-md text-light-on-surface">
                    Work email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="bulk-email"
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="bulk-company" className="font-label text-label-md text-light-on-surface">
                    Company <span className="font-body text-body-sm text-light-secondary">(optional)</span>
                  </label>
                  <input
                    id="bulk-company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or organization"
                    className="w-full min-h-11 px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="bulk-country" className="font-label text-label-md text-light-on-surface">
                    Your country <span className="font-body text-body-sm text-light-secondary">(optional)</span>
                  </label>
                  <input
                    id="bulk-country"
                    type="text"
                    autoComplete="country-name"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Country"
                    className="w-full min-h-11 px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3 border-t border-light-outline-variant pt-gutter-md">
              <legend className="font-headline text-title-md text-light-primary">
                What can we help with?
              </legend>
              <div className="flex flex-col gap-1">
                <label htmlFor="bulk-type" className="font-label text-label-md text-light-on-surface">
                  Product or inquiry type
                </label>
                <select
                  id="bulk-type"
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value)}
                  className="w-full min-h-11 px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  <option value="Bulk Ayurvedic Tablets & Capsules">Tablets &amp; Capsules</option>
                  <option value="Raw Ayurvedic Herbs & Churnas">Raw Herbs &amp; Churnas</option>
                  <option value="Standardized Bulk Extracts (25kg Drums)">Bulk Extracts</option>
                  <option value="Herbal Syrups & Tonics">Herbal Syrups</option>
                  <option value="Private Label OEM & Country Certificates">Private Label or Export Documents</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="bulk-message" className="font-label text-label-md text-light-on-surface">
                  Your message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="bulk-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which products you’re interested in, approximate quantities, destination, or any questions. It’s okay if you’re still deciding."
                  className="w-full px-3 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary resize-y"
                />
              </div>
            </fieldset>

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
              className="w-full min-h-12 py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity flex items-center justify-center gap-2 cursor-pointer mt-1"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>
                {isSubmitting ? 'Sending your message...' : 'Send message'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
