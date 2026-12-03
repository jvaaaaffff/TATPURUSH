import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { X, Plus, Upload } from 'lucide-react';
import { FormulationItem } from '../data/catalog';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: FormulationItem, adminApiKey: string) => void;
}

export function AddProductModal({
  isOpen,
  onClose,
  onAddProduct,
}: AddProductModalProps) {
  const [name, setName] = useState('');
  const [division, setDivision] = useState<'tablets' | 'capsules' | 'liquids'>('tablets');
  const [moq, setMoq] = useState('500 Bottles');
  const [hsCode, setHsCode] = useState('3004.9011');
  const [botanicalName, setBotanicalName] = useState('');
  const [standardization, setStandardization] = useState('');
  const [packaging, setPackaging] = useState('60 Units · Export HDPE Bottle');
  const [shortDesc, setShortDesc] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [adminApiKey, setAdminApiKey] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !shortDesc.trim() || !moq.trim()) {
      setError('Please provide the product name, MOQ, and a concise description.');
      return;
    }

    const newItem: FormulationItem = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      cartName: name.trim(),
      moq: moq.trim(),
      shortDesc: shortDesc.trim(),
      division,
      botanicalName: botanicalName.trim() || 'Standardized Ayurvedic Formulation',
      standardization: standardization.trim() || 'WHO-GMP Verified Assay',
      packaging: packaging.trim() || 'Export Grade Packaging',
      hsCode: hsCode.trim() || '3004.9011',
      shelfLife: '36 Months',
      certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH'],
      imageUrl: imageDataUrl || undefined,
      imageAlt: name.trim(),
    };

    if (!adminApiKey.trim()) {
      setError('Enter the catalogue administrator key to save this product to the shared catalogue.');
      return;
    }

    onAddProduct(newItem, adminApiKey.trim());
    setName('');
    setBotanicalName('');
    setStandardization('');
    setShortDesc('');
    setImageDataUrl('');
    setAdminApiKey('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/55 p-gutter-md backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-product-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl max-w-lg w-full p-gutter-lg shadow-xl flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3 border-b border-light-outline-variant pb-3">
          <div>
            <span className="font-mono text-mono-sm text-accent uppercase">
              Catalogue Manager
            </span>
            <h2
              id="add-product-title"
              className="font-headline text-headline-sm text-light-primary mt-0.5"
            >
              Add Product to Export Catalogue
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Add Product dialog"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface-variant cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
          <div>
            <label
              htmlFor="prod-admin-key"
              className="block font-label text-label-md text-light-on-surface mb-1"
            >
              Catalogue Administrator Key *
            </label>
            <input
              id="prod-admin-key"
              type="password"
              autoComplete="off"
              required
              value={adminApiKey}
              onChange={(e) => setAdminApiKey(e.target.value)}
              placeholder="Enter the private key configured on the backend"
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md focus:outline-none focus:border-light-primary"
            />
            <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
              This key is sent securely to the backend and is not saved in this browser.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="prod-name"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Product Name *
              </label>
              <input
                id="prod-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Shatavari 500mg"
                className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md focus:outline-none focus:border-light-primary"
              />
            </div>

            <div>
              <label
                htmlFor="prod-division"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Division *
              </label>
              <select
                id="prod-division"
                value={division}
                onChange={(e) =>
                  setDivision(e.target.value as 'tablets' | 'capsules' | 'liquids')
                }
                className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md focus:outline-none focus:border-light-primary"
              >
                <option value="tablets">Tablets (HS 3004.9011)</option>
                <option value="capsules">Vegetarian HPMC Capsules</option>
                <option value="liquids">Syrups, Churnas &amp; Bulk Extracts</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="prod-moq"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Minimum Order Quantity (MOQ) *
              </label>
              <input
                id="prod-moq"
                type="text"
                required
                value={moq}
                onChange={(e) => setMoq(e.target.value)}
                placeholder="e.g., 500 Bottles or 100 kg"
                className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md focus:outline-none focus:border-light-primary"
              />
            </div>

            <div>
              <label
                htmlFor="prod-hs"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                HS Code
              </label>
              <input
                id="prod-hs"
                type="text"
                value={hsCode}
                onChange={(e) => setHsCode(e.target.value)}
                placeholder="3004.9011"
                className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-mono text-mono-sm focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="prod-desc"
              className="block font-label text-label-md text-light-on-surface mb-1"
            >
              Short Benefit &amp; Pack Summary *
            </label>
            <input
              id="prod-desc"
              type="text"
              required
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              placeholder="e.g., Women's vitality & hormonal balance · 60 tablets per bottle"
              className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="prod-botanical"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Botanical Latin Name
              </label>
              <input
                id="prod-botanical"
                type="text"
                value={botanicalName}
                onChange={(e) => setBotanicalName(e.target.value)}
                placeholder="e.g., Asparagus racemosus"
                className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md focus:outline-none focus:border-light-primary"
              />
            </div>
            <div>
              <label
                htmlFor="prod-spec"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Standardization / Assay
              </label>
              <input
                id="prod-spec"
                type="text"
                value={standardization}
                onChange={(e) => setStandardization(e.target.value)}
                placeholder="e.g., Saponins ≥ 20%"
                className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
            <div>
              <label
                htmlFor="prod-pack"
                className="block font-label text-label-md text-light-on-surface mb-1"
              >
                Packaging Spec
              </label>
              <input
                id="prod-pack"
                type="text"
                value={packaging}
                onChange={(e) => setPackaging(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md focus:outline-none focus:border-light-primary"
              />
            </div>
            <div>
              <label className="w-full px-3 py-2 rounded-lg border border-dashed border-light-outline-variant bg-light-surface-container-low text-light-primary font-label text-label-md flex items-center justify-center gap-2 hover:border-light-primary transition-colors cursor-pointer">
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>{imageDataUrl ? 'Image Attached' : 'Optional Photo'}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="text-body-sm text-light-error bg-light-error-container/40 px-3 py-2 rounded-lg"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors flex items-center justify-center gap-2 mt-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Product to Website Catalogue</span>
          </button>
        </form>
      </div>
    </div>
  );
}
