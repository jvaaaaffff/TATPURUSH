import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  FlaskConical,
  Users,
  ThumbsUp,
  ThumbsDown,
  FileText,
  MessageSquare,
  BookOpen,
} from 'lucide-react';
import { CircularChevron } from './CircularChevron';
import {
  MEDICINE_MONOGRAPHS,
  MedicineMonograph,
} from '../data/blogMonographs';
import { TATPURUSH_WELLNESS_PRODUCTS } from '../data/tatpurushProducts';
import { ResilientImage } from './ResilientImage';

interface BlogPageProps {
  onBackToLookbook: () => void;
  onSelectProduct: (productId: string) => void;
  onAddMonographToCart: (monograph: MedicineMonograph) => void;
  onInquireMonograph: (monograph: MedicineMonograph) => void;
  recentlyAddedId: string | null;
}

type CombinedBlogCategory =
  | 'All'
  | 'Tablets'
  | 'Capsules'
  | 'Herbal Tea'
  | 'Herbal Syrups'
  | 'Powders & Extracts'
  | 'Wellness & Oils';

interface RichBlogEntry extends MedicineMonograph {
  imageUrl?: string;
  productDetailId?: string;
  packSize?: string;
}

const CATEGORIES: CombinedBlogCategory[] = [
  'All',
  'Tablets',
  'Capsules',
  'Herbal Tea',
  'Herbal Syrups',
  'Powders & Extracts',
  'Wellness & Oils',
];

const OFFICIAL_PRODUCT_MONOGRAPHS: RichBlogEntry[] =
  TATPURUSH_WELLNESS_PRODUCTS.map((p) => ({
    id: p.id,
    name: p.name,
    cartName: p.cartName,
    moq: p.moq,
    hsCode: p.hsCode,
    category:
      p.format === 'Tablets'
        ? 'Tablets'
        : p.format === 'Capsules'
          ? 'Capsules'
          : 'Wellness & Oils',
    benefitFocus: `${p.wellnessGoal} · ${p.packSize}`,
    readTime: '4 min guide',
    description: p.overview,
    ingredients: p.ingredients,
    howItIsMade: p.howItIsMade,
    whoCanTake: p.whoCanTake,
    dosageGuide: p.dosageGuide,
    whoShouldAvoid: p.whoShouldAvoid,
    pros: p.pros,
    cons: p.cons,
    imageUrl: p.imageUrl,
    productDetailId: p.id,
    packSize: p.packSize,
  }));

const EXTENDED_MONOGRAPHS: RichBlogEntry[] = MEDICINE_MONOGRAPHS.filter(
  (m) =>
    m.category === 'Herbal Syrups' ||
    m.category === 'Powders & Extracts' ||
    m.category === 'Wellness & Oils'
);

const ALL_BLOG_GUIDES: RichBlogEntry[] = [
  ...OFFICIAL_PRODUCT_MONOGRAPHS,
  ...EXTENDED_MONOGRAPHS,
];

export function BlogPage({
  onBackToLookbook,
  onSelectProduct,
  onAddMonographToCart,
  onInquireMonograph,
  recentlyAddedId,
}: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CombinedBlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(() => {
    const guideId = window.location.hash.startsWith('#monograph-')
      ? window.location.hash.slice('#monograph-'.length)
      : null;
    return ALL_BLOG_GUIDES.some((guide) => guide.id === guideId)
      ? guideId
      : null;
  });

  useEffect(() => {
    const syncSelectedGuide = () => {
      const guideId = window.location.hash.startsWith('#monograph-')
        ? window.location.hash.slice('#monograph-'.length)
        : null;
      setSelectedGuideId(
        ALL_BLOG_GUIDES.some((guide) => guide.id === guideId) ? guideId : null
      );
    };
    window.addEventListener('hashchange', syncSelectedGuide);
    return () => window.removeEventListener('hashchange', syncSelectedGuide);
  }, []);

  const filteredMonographs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_BLOG_GUIDES.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' ||
        (selectedCategory === 'Herbal Tea' && item.id === 'tp-slimming-tea') ||
        (selectedCategory !== 'Herbal Tea' && item.category === selectedCategory);
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.benefitFocus.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.some(
          (ing) =>
            ing.name.toLowerCase().includes(q) ||
            ing.latinOrSpec.toLowerCase().includes(q)
        );
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const selectedGuide = ALL_BLOG_GUIDES.find(
    (guide) => guide.id === selectedGuideId
  );
  const selectedGuideIndex = selectedGuide
    ? ALL_BLOG_GUIDES.findIndex((guide) => guide.id === selectedGuide.id)
    : -1;

  const openGuide = (guideId: string) => {
    window.location.hash = `monograph-${guideId}`;
    setSelectedGuideId(guideId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnToGuideLibrary = () => {
    window.location.hash = 'blog';
    setSelectedGuideId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col">
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={selectedGuide ? returnToGuideLibrary : onBackToLookbook}
              className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-accent transition-colors cursor-pointer"
            >
              <CircularChevron direction="left" />
              <span>{selectedGuide ? 'All Wellness Guides' : 'Back to Home'}</span>
            </button>
            <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
              TATPURUSH · HEALTH &amp; WELLNESS JOURNAL
            </span>
          </div>

          {selectedGuide ? (
            <div className="max-w-4xl flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-accent uppercase">
                {selectedGuide.category} · {selectedGuide.readTime}
              </span>
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
                {selectedGuide.name}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-3xl">
                {selectedGuide.description}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-lg">
              <div className="max-w-3xl flex flex-col gap-3">
                <span className="font-mono text-mono-sm text-accent uppercase tracking-wider">
                  TATPURUSH Journal
                </span>
                <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
                  Wellness, explained clearly.
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  Straightforward reading on ingredients, preparation, suggested use, and product considerations.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="relative w-full max-w-xl">
                  <Search
                    className="w-4 h-4 text-light-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ingredients or guides"
                    aria-label="Search medicine monographs"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-secondary focus:outline-none focus:border-light-primary"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-1.5 rounded-lg font-label text-label-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedCategory === category
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                <p className="font-mono text-mono-sm text-light-secondary tabular-nums">
                  {filteredMonographs.length} guides
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-7xl w-full mx-auto px-gutter-lg py-10 lg:py-14">
        {!selectedGuide && filteredMonographs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
            {filteredMonographs.map((item) => (
              <article
                key={item.id}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col transition-colors hover:border-light-primary"
              >
                {item.imageUrl && (
                  <button
                    type="button"
                    onClick={() => openGuide(item.id)}
                    aria-label={`Read guide: ${item.name}`}
                    className="h-48 w-full bg-white border-b border-light-outline-variant/60 p-5 flex items-center justify-center cursor-pointer"
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.name}
                      width={192}
                      height={192}
                      className="h-full w-full object-contain"
                    />
                  </button>
                )}
                <div className="p-gutter-md flex flex-1 flex-col gap-3">
                  <span className="font-mono text-mono-sm text-accent uppercase">
                    {item.category} · {item.readTime}
                  </span>
                  <h2 className="font-headline text-title-lg text-light-primary">
                    {item.name}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-3">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => openGuide(item.id)}
                    className="mt-auto self-start pt-2 font-label text-label-md text-light-primary hover:text-accent transition-colors cursor-pointer"
                  >
                    Read guide <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : !selectedGuide && filteredMonographs.length === 0 ? (
          <div className="p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant text-center flex flex-col items-center gap-3">
            <BookOpen className="w-8 h-8 text-light-secondary" aria-hidden="true" />
            <p className="font-headline text-title-md text-light-primary">
              No medicine guides found for &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
            >
              Show All {ALL_BLOG_GUIDES.length} Formulations
            </button>
          </div>
        ) : selectedGuide ? (
          <div className="flex flex-col gap-gutter-md">
            <article
              key={selectedGuide.id}
              id={`monograph-${selectedGuide.id}`}
              className="scroll-mt-24 max-w-5xl mx-auto rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 sm:p-7 lg:p-9 flex flex-col gap-gutter-lg"
            >
              {/* Monograph Header with Studio Packshot */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                <div className="flex flex-col sm:flex-row items-start gap-5">
                  {selectedGuide.imageUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        selectedGuide.productDetailId &&
                        onSelectProduct(selectedGuide.productDetailId)
                      }
                      aria-label={`Open full product page for ${selectedGuide.name}`}
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white border border-light-outline-variant p-2 shrink-0 flex items-center justify-center overflow-hidden cursor-pointer"
                    >
                      <ResilientImage
                        src={selectedGuide.imageUrl}
                        alt={selectedGuide.name}
                        width={112}
                        height={112}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-mono-sm text-light-secondary">
                      <span className="text-accent uppercase">
                        {String(selectedGuideIndex + 1).padStart(2, '0')} · {selectedGuide.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedGuide.benefitFocus}</span>
                      <span aria-hidden="true">·</span>
                      <span>HS {selectedGuide.hsCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>MOQ {selectedGuide.moq}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {selectedGuide.productDetailId && (
                    <button
                      type="button"
                      onClick={() => onSelectProduct(selectedGuide.productDetailId!)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <CircularChevron size="sm" />
                      <span>Product Page</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onAddMonographToCart(selectedGuide)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-accent text-on-accent font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {recentlyAddedId === `blog-${selectedGuide.id}`
                        ? 'In Quotation'
                        : 'Get Quotation'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onInquireMonograph(selectedGuide)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-primary hover:text-light-on-primary transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Bulk Inquiry</span>
                  </button>
                </div>
              </div>

              {/* Row 1: Ingredients Needed + How It Is Made */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
                <div className="flex flex-col gap-3">
                  <h3 className="font-headline text-title-md text-light-primary flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-accent" aria-hidden="true" />
                    <span>Key Ingredients</span>
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {selectedGuide.ingredients.map((ing) => (
                      <li
                        key={ing.name}
                        className="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 flex flex-col gap-0.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-headline text-title-md text-light-on-surface">
                            {ing.name}
                          </span>
                          <span className="font-mono text-mono-sm text-light-secondary">
                            {ing.latinOrSpec}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {ing.role}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="font-headline text-title-md text-light-primary">
                    How It Is Prepared
                  </h3>
                  <ol className="flex flex-col gap-2.5">
                    {selectedGuide.howItIsMade.map((step, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-start gap-3 font-body text-body-md text-light-on-surface-variant"
                      >
                        <span className="font-mono text-mono-sm text-accent font-semibold shrink-0 mt-0.5 tabular-nums">
                          {String(sIdx + 1).padStart(2, '0')}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Row 2: Who Can Take & Dosage vs Who Should Avoid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-light-outline-variant/60">
                <div className="flex flex-col gap-2.5">
                  <h3 className="font-headline text-title-md text-light-primary flex items-center gap-2">
                    <Users className="w-4 h-4 text-light-primary" aria-hidden="true" />
                    <span>Suggested Use</span>
                  </h3>
                  <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                    {selectedGuide.whoCanTake.map((person) => (
                      <li key={person} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-light-primary shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{person}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1 p-3 rounded-lg bg-light-secondary-container/50 text-light-on-secondary-container font-body text-body-sm">
                    <strong className="text-light-primary">Suggested Dosage:</strong>{' '}
                    {selectedGuide.dosageGuide}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3 className="font-headline text-title-md text-light-primary flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-accent" aria-hidden="true" />
                    <span>Precautions</span>
                  </h3>
                  <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                    {selectedGuide.whoShouldAvoid.map((caution) => (
                      <li key={caution} className="flex items-start gap-2">
                        <span className="text-accent font-bold shrink-0" aria-hidden="true">
                          ·
                        </span>
                        <span>{caution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Row 3: Pros & Cons Balanced Assessment */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant/60">
                <div className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant/70 flex flex-col gap-2">
                  <h3 className="font-headline text-title-md text-light-primary flex items-center gap-2">
                    <ThumbsUp className="w-4 h-4 text-light-primary" aria-hidden="true" />
                    <span>Potential Benefits</span>
                  </h3>
                  <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                    {selectedGuide.pros.map((pro) => (
                      <li key={pro} className="flex items-start gap-2">
                        <span className="text-light-primary font-semibold" aria-hidden="true">
                          +
                        </span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant/70 flex flex-col gap-2">
                  <h3 className="font-headline text-title-md text-light-tertiary flex items-center gap-2">
                    <ThumbsDown className="w-4 h-4 text-accent" aria-hidden="true" />
                    <span>Points to Consider</span>
                  </h3>
                  <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                    {selectedGuide.cons.map((con) => (
                      <li key={con} className="flex items-start gap-2">
                        <span className="text-accent font-semibold" aria-hidden="true">
                          −
                        </span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            <div className="max-w-5xl mx-auto p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-secondary">
              <strong className="text-light-primary">Wellness note:</strong>{' '}
              This guide is for educational and B2B reference only. Ayurvedic supplements are not intended to diagnose, treat, cure, or prevent disease. Consult a qualified health professional before use, particularly if taking medication or managing a health condition.
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
