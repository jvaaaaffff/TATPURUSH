import { useState, useEffect, useMemo } from 'react';
import {
  Search,
  FileText,
  BookOpen,
  MessageSquare,
  Plus,
  Check,
  SlidersHorizontal,
} from 'lucide-react';
import { CircularChevron } from './CircularChevron';
import {
  LIQUIDS_AND_EXTRACTS,
  FormulationItem,
} from '../data/catalog';
import {
  TATPURUSH_WELLNESS_PRODUCTS,
  ALL_WELLNESS_GOALS,
  TatpurushProduct,
  WellnessGoal,
} from '../data/tatpurushProducts';
import { ResilientImage } from './ResilientImage';

export type ProductDivisionFilter =
  | 'all'
  | 'wellness'
  | 'tablets'
  | 'capsules'
  | 'tea'
  | 'liquids';

interface ProductsPageProps {
  initialDivision?: ProductDivisionFilter;
  customProducts?: FormulationItem[];
  recentlyAddedId: string | null;
  onBackHome: () => void;
  onSelectProduct: (productId: string) => void;
  onAddTatpurushProductToCart: (product: TatpurushProduct) => void;
  onAddToCart: (item: FormulationItem) => void;
  onInspectSpec: (item: FormulationItem) => void;
  onOpenBlogMonograph: (id: string) => void;
  onOpenBulkMessage: (prefill?: string) => void;
  onOpenAddProduct: () => void;
}

const DIVISION_TABS: { id: ProductDivisionFilter; label: string }[] = [
  { id: 'all', label: 'All Products (28)' },
  { id: 'wellness', label: 'Health & Wellness (25)' },
  { id: 'tablets', label: 'Tablets (12)' },
  { id: 'capsules', label: 'Capsules (12)' },
  { id: 'tea', label: 'Herbal Tea (1)' },
  { id: 'liquids', label: 'Syrups & Bulk Extracts (3)' },
];

export function ProductsPage({
  initialDivision = 'all',
  customProducts = [],
  recentlyAddedId,
  onBackHome,
  onSelectProduct,
  onAddTatpurushProductToCart,
  onAddToCart,
  onInspectSpec,
  onOpenBlogMonograph,
  onOpenBulkMessage,
  onOpenAddProduct,
}: ProductsPageProps) {
  const [activeDivision, setActiveDivision] =
    useState<ProductDivisionFilter>(initialDivision);
  const [selectedGoal, setSelectedGoal] = useState<'All' | WellnessGoal>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setActiveDivision(initialDivision);
  }, [initialDivision]);

  const query = searchQuery.trim().toLowerCase();

  const filteredOfficialProducts = useMemo(() => {
    if (activeDivision === 'liquids') return [];

    return TATPURUSH_WELLNESS_PRODUCTS.filter((item) => {
      const matchesDivision =
        activeDivision === 'all' ||
        activeDivision === 'wellness' ||
        (activeDivision === 'tablets' && item.format === 'Tablets') ||
        (activeDivision === 'capsules' && item.format === 'Capsules') ||
        (activeDivision === 'tea' && item.format === 'Herbal Tea');

      const matchesGoal =
        selectedGoal === 'All' || item.wellnessGoal === selectedGoal;

      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.tagline.toLowerCase().includes(query) ||
        item.botanicalName.toLowerCase().includes(query) ||
        item.wellnessGoal.toLowerCase().includes(query) ||
        item.packSize.toLowerCase().includes(query);

      return matchesDivision && matchesGoal && matchesSearch;
    });
  }, [activeDivision, selectedGoal, query]);

  const filteredBulkExtracts = useMemo(() => {
    if (activeDivision !== 'all' && activeDivision !== 'liquids') return [];
    if (selectedGoal !== 'All') return [];
    const combined = [...LIQUIDS_AND_EXTRACTS, ...customProducts];
    return combined.filter(
      (i) =>
        !query ||
        i.name.toLowerCase().includes(query) ||
        i.shortDesc.toLowerCase().includes(query) ||
        i.botanicalName.toLowerCase().includes(query)
    );
  }, [activeDivision, selectedGoal, customProducts, query]);

  const totalCatalogCount =
    TATPURUSH_WELLNESS_PRODUCTS.length +
    LIQUIDS_AND_EXTRACTS.length +
    customProducts.length;

  const hasAnyResults =
    filteredOfficialProducts.length > 0 || filteredBulkExtracts.length > 0;

  return (
    <div className="flex flex-col">
      {/* Catalog Hero & Filter Controls */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-accent transition-colors cursor-pointer"
            >
              <CircularChevron direction="left" />
              <span>Back to Home</span>
            </button>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                TATPURUSH WHO-GMP Catalog · {totalCatalogCount} Export-Ready SKUs
              </span>
              <button
                type="button"
                onClick={onOpenAddProduct}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Product</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
                Official Health &amp; Wellness Portfolio
              </span>
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
                TATPURUSH Health &amp; Wellness Tablets, Capsules &amp; Herbal Teas.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
                Click any product to view its dedicated product page with complete ingredients, WHO-GMP preparation steps, dosage, benefits, pros &amp; cons, packaging formats, and B2B export MOQ options.
              </p>
            </div>

            <div className="lg:col-span-4 relative">
              <Search
                className="w-4 h-4 text-light-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Biotin, Ashwagandha, Liver, Tea..."
                aria-label="Search TATPURUSH products"
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-secondary focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>

          <button
            type="button"
            aria-expanded={isMobileFiltersOpen}
            aria-controls="product-filters"
            onClick={() => setIsMobileFiltersOpen((open) => !open)}
            className="sm:hidden w-full min-h-[48px] px-4 py-3 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-3 text-left"
          >
            <span className="inline-flex items-center gap-2 shrink-0 font-label text-label-lg text-light-primary">
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              Filters
            </span>
            <span className="flex min-w-0 items-center gap-2">
              <span className="min-w-0 truncate text-right font-body text-body-sm text-light-secondary">
                {DIVISION_TABS.find((tab) => tab.id === activeDivision)?.label ??
                  'All Products'}
                {selectedGoal !== 'All' ? ` · ${selectedGoal}` : ''}
              </span>
              <CircularChevron
                direction="down"
                size="sm"
                className={`text-light-primary transition-transform ${
                  isMobileFiltersOpen ? 'rotate-180' : ''
                }`}
              />
            </span>
          </button>

          <div
            id="product-filters"
            className={`${
              isMobileFiltersOpen ? 'flex' : 'hidden'
            } flex-col gap-gutter-md sm:flex sm:gap-gutter-lg`}
          >
            {/* Primary Format / Division Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {DIVISION_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveDivision(tab.id);
                    if (tab.id === 'liquids') setSelectedGoal('All');
                  }}
                  className={`px-4 py-2 rounded-full font-label text-label-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeDivision === tab.id
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Health & Wellness Goal Filter Row */}
            {activeDivision !== 'liquids' && (
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-light-outline-variant/60">
                <span className="font-mono text-mono-sm text-light-secondary mr-2">
                  Health Goal:
                </span>
                {(['All', ...ALL_WELLNESS_GOALS] as const).map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setSelectedGoal(goal)}
                    className={`px-3 py-1.5 rounded-full font-label text-label-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedGoal === goal
                        ? 'bg-accent text-on-accent border-accent'
                        : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-accent hover:text-accent'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {!hasAnyResults ? (
        <section className="max-w-[1440px] w-full mx-auto px-gutter-lg py-section">
          <div className="p-gutter-xl rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant text-center flex flex-col items-center gap-3">
            <p className="font-headline text-title-lg text-light-primary">
              No products matched your current filter
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedGoal('All');
                setActiveDivision('all');
              }}
              className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Official 25 TATPURUSH Health & Wellness Products Grid */}
          {filteredOfficialProducts.length > 0 && (
            <section
              id="division-wellness"
              className="max-w-[1440px] w-full mx-auto px-gutter-lg py-14 flex flex-col gap-gutter-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                <div>
                  <span className="font-mono text-mono-sm text-accent uppercase">
                    Health &amp; Wellness Range · Official Product Images
                  </span>
                  <h2 className="font-headline text-headline-lg text-light-primary mt-1">
                    {activeDivision === 'tablets'
                      ? 'TATPURUSH Standardized Tablets'
                      : activeDivision === 'capsules'
                        ? 'TATPURUSH Nutraceutical & Herbal Capsules'
                        : activeDivision === 'tea'
                          ? 'TATPURUSH Organic Herbal Wellness Tea'
                          : 'Complete TATPURUSH Health & Wellness Collection'}
                  </h2>
                </div>
                <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                  Showing {filteredOfficialProducts.length} of{' '}
                  {TATPURUSH_WELLNESS_PRODUCTS.length} Official SKUs
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter-lg">
                {filteredOfficialProducts.map((product) => {
                  const isAdded =
                    recentlyAddedId === product.id ||
                    recentlyAddedId === `products-${product.id}`;

                  return (
                    <article
                      key={product.id}
                      className="group rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between transition-all duration-200 ease-out hover:border-light-primary hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      <div className="flex flex-col flex-1">
                        {/* Pure White Studio Frame for Bottle/Carton Packshot */}
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product.id)}
                          aria-label={`View full product details for ${product.name}`}
                          className="w-full bg-white p-5 aspect-square border-b border-light-outline-variant/60 flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
                        >
                          <ResilientImage
                            src={product.imageUrl}
                            alt={product.imageAlt}
                            width={320}
                            height={320}
                            className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                            fallbackLabel={product.shortName}
                          />
                        </button>

                        {/* Product Info Body */}
                        <div className="p-gutter-md flex flex-col gap-1.5 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-mono-sm text-light-secondary">
                            <span className="text-accent">{product.wellnessGoal}</span>
                            <span className="tabular-nums">{product.packSize}</span>
                          </div>

                          <h3 className="font-headline text-title-md text-light-primary leading-snug">
                            <button
                              type="button"
                              onClick={() => onSelectProduct(product.id)}
                              className="text-left hover:underline cursor-pointer"
                            >
                              {product.shortName}
                            </button>
                          </h3>

                          <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                            {product.tagline}
                          </p>

                          <p className="font-mono text-mono-sm text-light-secondary tabular-nums mt-auto pt-2">
                            {product.labelType} · MOQ {product.moq}
                          </p>
                        </div>
                      </div>

                      {/* Uniform Two-Button Action Row */}
                      <div className="p-gutter-md pt-0 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product.id)}
                          className="flex-1 min-h-[42px] px-3 py-2 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                        >
                          <span>Full Details</span>
                          <CircularChevron size="sm" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddTatpurushProductToCart(product)}
                          className="flex-1 min-h-[42px] px-3 py-2 rounded-full bg-accent text-on-accent font-label text-label-md hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>In Quotation</span>
                            </>
                          ) : (
                            <>
                              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Get Quotation</span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Bulk Syrups, Churnas, Extracts & Custom Catalogue SKUs */}
          {filteredBulkExtracts.length > 0 && (
            <section
              id="division-liquids"
              className="bg-light-surface-container-low border-t border-light-outline-variant py-14"
            >
              <div className="max-w-[1440px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                  <div>
                    <span className="font-mono text-mono-sm text-accent uppercase">
                      Contract Manufacturing &amp; Bulk Division
                    </span>
                    <h2 className="font-headline text-headline-lg text-light-primary mt-1">
                      Herbal Syrups, Churnas &amp; 25kg Bulk Botanical Extracts
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBulkMessage(
                        'Hello TATPURUSH, please share FOB/CIF export pricing for your bulk herbal syrups, organic churnas, and 25kg drum spray-dried extracts.'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Bulk Extract Rate Card</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                  {filteredBulkExtracts.map((item) => (
                    <article
                      key={item.id}
                      className="group bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant overflow-hidden flex flex-col justify-between transition-all duration-200 ease-out hover:border-light-primary hover:shadow-md"
                    >
                      <div>
                        {item.imageUrl && (
                          <div className="overflow-hidden border-b border-light-outline-variant aspect-[16/10] bg-white">
                            <ResilientImage
                              src={item.imageUrl}
                              alt={item.imageAlt || item.name}
                              width={480}
                              height={300}
                              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                              fallbackLabel={item.name}
                            />
                          </div>
                        )}
                        <div className="p-gutter-md flex flex-col gap-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                              MOQ: {item.moq} · HS {item.hsCode}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => onOpenBlogMonograph(item.id)}
                                className="text-light-secondary hover:text-accent p-1.5 rounded transition-colors cursor-pointer"
                                aria-label={`Read monograph for ${item.name}`}
                              >
                                <BookOpen className="w-4 h-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onInspectSpec(item)}
                                className="text-light-secondary hover:text-light-primary p-1.5 rounded transition-colors cursor-pointer"
                                aria-label={`View specifications for ${item.name}`}
                              >
                                <FileText className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                          <h3 className="font-headline text-title-lg text-light-primary">
                            {item.name}
                          </h3>
                          <p className="font-body text-body-md text-light-on-surface-variant">
                            {item.shortDesc}
                          </p>
                        </div>
                      </div>
                      <div className="p-gutter-md pt-0">
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="w-full min-h-[42px] py-2.5 rounded-full bg-accent text-on-accent font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
                        >
                          {recentlyAddedId === item.id
                            ? 'In Quotation List'
                            : 'Get Quotation'}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
