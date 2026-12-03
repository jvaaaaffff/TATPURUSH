import { useEffect } from 'react';
import { X, FileText } from 'lucide-react';
import { FormulationItem } from '../data/catalog';

interface SpecModalProps {
  item: FormulationItem | null;
  onClose: () => void;
  onAddToCart: (item: FormulationItem) => void;
}

export function SpecModal({ item, onClose, onAddToCart }: SpecModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/50 p-gutter-md backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl max-w-md w-full p-gutter-lg shadow-xl flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase">
              HS {item.hsCode} · MOQ {item.moq}
            </span>
            <h2
              id="spec-modal-title"
              className="font-headline text-headline-sm text-light-primary mt-0.5"
            >
              {item.name}
            </h2>
            <p className="font-body text-body-sm text-light-secondary italic">
              {item.botanicalName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface-variant transition-colors"
            aria-label="Close specification sheet"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <dl className="grid grid-cols-1 gap-3 font-body text-body-md">
          <div className="flex flex-col gap-0.5 pb-2 border-b border-light-outline-variant/60">
            <dt className="font-mono text-mono-sm text-light-secondary">
              Standardization / Assay
            </dt>
            <dd className="text-light-on-surface">{item.standardization}</dd>
          </div>
          <div className="flex flex-col gap-0.5 pb-2 border-b border-light-outline-variant/60">
            <dt className="font-mono text-mono-sm text-light-secondary">
              Export Packaging
            </dt>
            <dd className="text-light-on-surface">{item.packaging}</dd>
          </div>
          <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant/60">
            <div>
              <dt className="font-mono text-mono-sm text-light-secondary">
                Shelf Life
              </dt>
              <dd className="text-light-on-surface tabular-nums">
                {item.shelfLife}
              </dd>
            </div>
            <div className="text-right">
              <dt className="font-mono text-mono-sm text-light-secondary">
                Compliance
              </dt>
              <dd className="text-light-on-surface">
                {item.certifications.join(' · ')}
              </dd>
            </div>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            onAddToCart(item);
            onClose();
          }}
          className="w-full py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Get Quotation ({item.moq})</span>
        </button>
      </div>
    </div>
  );
}
