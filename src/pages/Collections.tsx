import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { formatDemoPrice, PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import { Product, ProductCategory } from '../types/showroom';
import { SafeImage } from '../components/ui/SafeImage';
import { ProductDetailModal } from '../components/collections/ProductDetailModal';

type FilterCategory = 'All' | ProductCategory;

export function Collections() {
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
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.materials.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const categories: FilterCategory[] = ['All', ...PRODUCT_CATEGORIES];

  return (
    <div className="bg-canvas py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Furniture &amp; Lighting Catalog
          </p>
          <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Collections</h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Curated showroom pieces featuring natural oak, travertine, brushed bronze, and woven
            textiles. All prices shown are fictional demonstration figures in USD.
          </p>
        </div>

        {/* Filter & Search bar */}
        <div className="mt-10 flex flex-col gap-5 border-y border-border py-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter collections by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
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
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="collections-search" className="sr-only">
              Search furniture catalog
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
              placeholder="Search pieces or materials..."
              className="h-11 w-full border border-border bg-canvas pl-10 pr-10 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-muted hover:text-ink"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-xs uppercase tracking-[0.14em] text-muted" aria-live="polite">
          Showing {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </p>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 border border-border bg-surface/50 px-6 py-16 text-center">
            <h2 className="font-serif text-2xl text-ink">No matching pieces found</h2>
            <p className="mt-2 text-sm text-muted">
              Try clearing your search term or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('All');
              }}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-dark-section px-6 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group flex flex-col border-b border-border pb-8">
                <button
                  type="button"
                  onClick={() => setActiveProduct(product)}
                  className="aspect-[4/3] w-full overflow-hidden border border-border bg-surface text-left"
                  aria-label={`View details for ${product.name}`}
                >
                  <SafeImage
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackLabel={product.name}
                  />
                </button>

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                        {product.category}
                      </span>
                      <span className="text-sm font-medium text-ink">
                        {formatDemoPrice(product.price)}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl text-ink">{product.name}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="inline-flex min-h-[44px] items-center border border-border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-dark-section hover:bg-dark-section hover:text-canvas"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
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
