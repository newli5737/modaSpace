import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Compass, X } from 'lucide-react';
import { Product } from '../../types/showroom';
import { formatDemoPrice, getLocalizedProduct } from '../../data/products';
import { CATEGORY_LABELS } from '../../i18n/translations';
import { useLanguage } from '../../i18n/useLanguage';
import { SafeImage } from '../ui/SafeImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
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
  const m = t.collections.modal;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-section/70 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-border bg-canvas shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-canvas px-6 py-4">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            {categoryLabel}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 -mr-2 items-center justify-center text-ink transition-colors hover:bg-surface"
            aria-label={m.closeLabel}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-2 md:p-8">
          <div className="aspect-[4/3] overflow-hidden border border-border bg-surface">
            <SafeImage
              src={product.imageUrl}
              alt={localized.name}
              className="h-full w-full object-cover"
              fallbackLabel={localized.name}
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h2 id="modal-product-title" className="font-serif text-3xl text-ink">
                {localized.name}
              </h2>
              <p className="mt-2 text-base font-medium text-accent">
                {m.demoPriceLabel} {formatDemoPrice(product.price)}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/85">{localized.description}</p>

              <dl className="mt-6 space-y-3 border-t border-border pt-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted">
                    {m.dimensionsLabel}
                  </dt>
                  <dd className="mt-0.5 text-ink">{localized.dimensions}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted">
                    {m.materialsLabel}
                  </dt>
                  <dd className="mt-0.5 text-ink">{localized.materials}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {product.sceneId && (
                <Link
                  to={`/virtual-experience?scene=${product.sceneId}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-dark-section px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>{m.viewInShowroom}</span>
                </Link>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center border border-border px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-surface"
              >
                {m.closeButton}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
