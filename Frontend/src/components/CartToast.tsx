import { CheckCircle2, X } from 'lucide-react';

export interface ToastNotice {
  id: number;
  title: string;
  subtitle: string;
}

interface CartToastProps {
  notice: ToastNotice | null;
  onDismiss: () => void;
  onOpenCart: () => void;
}

export function CartToast({ notice, onDismiss, onOpenCart }: CartToastProps) {
  if (!notice) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-md z-50 anim-toast-in"
    >
      <div className="bg-light-surface-container-lowest border border-light-primary/30 rounded-xl shadow-xl px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <CheckCircle2
            className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-headline text-title-md text-light-primary truncate">
              {notice.title}
            </p>
            <p className="font-body text-body-sm text-light-secondary truncate">
              {notice.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              onDismiss();
              onOpenCart();
            }}
            className="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
          >
            Open Quotation
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="w-7 h-7 rounded-full flex items-center justify-center text-light-secondary hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
