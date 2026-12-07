import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { Product } from '../../types/showroom';
import { formatDemoPrice, getLocalizedProduct } from '../../data/products';
import { CATEGORY_LABELS } from '../../i18n/translations';
import { useLanguage } from '../../i18n/useLanguage';
import { SafeImage } from '../ui/SafeImage';

interface ProductPanelProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductPanel({ product, onClose }: ProductPanelProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const localized = getLocalizedProduct(product, lang);
  const categoryLabel = CATEGORY_LABELS[lang][product.category];

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="viewer-product-title"
      className="absolute inset-x-0 bottom-0 z-30 max-h-[78%] overflow-y-auto border-t border-border bg-canvas shadow-2xl sm:inset-y-4 sm:right-4 sm:left-auto sm:max-h-none sm:w-[360px] sm:border"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-canvas px-5 py-3.5">
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
          {categoryLabel}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 -mr-2 items-center justify-center text-ink transition-colors hover:bg-surface"
          aria-label={t.viewer.productPanel.closeLabel}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="p-4">
        <div className="aspect-[16/10] w-full overflow-hidden bg-surface border border-border">
          <SafeImage
            src={product.imageUrl}
            alt={localized.name}
            className="h-full w-full object-cover"
            fallbackLabel={localized.name}
          />
        </div>

        <div className="mt-3.5">
          <h3 id="viewer-product-title" className="font-serif text-xl text-ink">
            {localized.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-accent">
            {t.viewer.productPanel.demoPriceLabel} {formatDemoPrice(product.price)}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-ink/85">{localized.description}</p>

          <dl className="mt-3.5 space-y-2 border-t border-border pt-3 text-xs">
            <div>
              <dt className="uppercase tracking-[0.12em] text-muted">
                {t.viewer.productPanel.dimensionsLabel}
              </dt>
              <dd className="mt-0.5 text-xs text-ink">{localized.dimensions}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.12em] text-muted">
                {t.viewer.productPanel.materialsLabel}
              </dt>
              <dd className="mt-0.5 text-xs text-ink">{localized.materials}</dd>
            </div>
          </dl>

          <div className="mt-4 flex flex-col gap-2">
            <Link
              to={`/collections?category=${encodeURIComponent(product.category)}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-dark-section px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent"
            >
              <span>{t.viewer.productPanel.viewInCollections}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] w-full items-center justify-center border border-border bg-canvas px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-surface"
            >
              {t.viewer.productPanel.returnToView}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
