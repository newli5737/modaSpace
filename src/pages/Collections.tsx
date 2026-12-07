import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import {
  formatDemoPrice,
  getLocalizedProduct,
  PRODUCT_CATEGORIES,
  PRODUCTS,
} from '../data/products';
import { Product, ProductCategory } from '../types/showroom';
import { CATEGORY_LABELS } from '../i18n/translations';
import { useLanguage } from '../i18n/useLanguage';
import { SafeImage } from '../components/ui/SafeImage';
import { ProductDetailModal } from '../components/collections/ProductDetailModal';

type FilterCategory = 'All' | ProductCategory;

export function Collections() {
  const { lang, t } = useLanguage();
  const c = t.collections;

  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category');
  const validInitial: FilterCategory = PRODUCT_CATEGORIES.includes(
    initialParam as ProductCategory,
  )
    ? (initialParam as ProductCategory)
    : 'All';

  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>(validInitial);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const handleCategoryChange = (category: FilterCategory) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const viCategory = CATEGORY_LABELS.vi[product.category].toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.vi.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        viCategory.includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.vi.shortDescription.toLowerCase().includes(query) ||
        product.materials.toLowerCase().includes(query) ||
        product.vi.materials.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const categories: FilterCategory[] = ['All', ...PRODUCT_CATEGORIES];
  const activeCategoryLabel =
    selectedCategory === 'All' ? c.allCategory : CATEGORY_LABELS[lang][selectedCategory];

  return (
    <div className="bg-canvas py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            {c.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">{c.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-muted">{c.description}</p>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label={c.filterLabel}
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              const label =
                category === 'All' ? c.allCategory : CATEGORY_LABELS[lang][category];
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`min-h-[44px] border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                    isSelected
                      ? 'border-dark-section bg-dark-section text-canvas'
                      : 'border-border bg-canvas text-ink hover:bg-surface'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="collections-search" className="sr-only">
              {c.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="collections-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={c.searchPlaceholder}
              className="h-11 w-full border border-border bg-canvas pl-10 pr-10 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-muted hover:text-ink"
                aria-label={c.clearSearch}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-xs uppercase tracking-[0.14em] text-muted" aria-live="polite">
          {c.showingPrefix} {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? c.pieceSingular : c.piecePlural}
          {selectedCategory !== 'All' ? ` ${c.inCategoryPrefix} ${activeCategoryLabel}` : ''}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="mt-10 border border-border bg-surface/50 px-6 py-16 text-center">
            <h2 className="font-serif text-2xl text-ink">{c.emptyTitle}</h2>
            <p className="mt-2 text-sm text-muted">{c.emptyDesc}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('All');
              }}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-dark-section px-6 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent"
            >
              {c.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const localized = getLocalizedProduct(product, lang);
              const categoryLabel = CATEGORY_LABELS[lang][product.category];
              return (
                <article key={product.id} className="group flex flex-col border-b border-border pb-8">
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="aspect-[4/3] w-full overflow-hidden border border-border bg-surface text-left"
                    aria-label={`${c.viewDetailsFor} ${localized.name}`}
                  >
                    <SafeImage
                      src={product.imageUrl}
                      alt={localized.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      fallbackLabel={localized.name}
                    />
                  </button>

                  <div className="mt-5 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                          {categoryLabel}
                        </span>
                        <span className="text-sm font-medium text-ink">
                          {formatDemoPrice(product.price)}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-2xl text-ink">{localized.name}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {localized.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="inline-flex min-h-[44px] items-center border border-border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-dark-section hover:bg-dark-section hover:text-canvas"
                      >
                        {c.viewDetails}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}
