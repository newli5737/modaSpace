import { useEffect } from 'react';
import { ArrowRight, Maximize2, MousePointerClick, Move, Plus, RotateCcw, X, ZoomIn } from 'lucide-react';

interface ViewerHelpProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ViewerHelp({ isOpen, onClose }: ViewerHelpProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-help-title"
      className="absolute inset-0 z-30 flex items-center justify-center bg-dark-section/65 p-4"
    >
      <div className="w-full max-w-md border border-border bg-canvas p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Interaction Guide
            </p>
            <h3 id="viewer-help-title" className="mt-1 font-serif text-2xl text-ink">
              Navigating the Showroom
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 -mr-2 -mt-2 items-center justify-center text-ink transition-colors hover:bg-surface"
            aria-label="Close interaction guide"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-5 space-y-4 text-sm text-ink/90">
          <li className="flex items-start gap-3">
            <Move className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <strong>Look around:</strong> Click and drag (or swipe on touch devices) to pan 360° horizontally and vertically.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <ZoomIn className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <strong>Zoom:</strong> Use the + and − controls or scroll your mouse wheel to inspect furniture details.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <Plus className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <strong>Product markers:</strong> Select any light circular pin (+) to open piece specifications and demo pricing.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <strong>Room markers:</strong> Select dark arrow pins or use the room strip below to move between spaces.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <strong>Reset &amp; Fullscreen:</strong> Reset restores the room&apos;s starting view; <Maximize2 className="inline h-3.5 w-3.5" aria-hidden="true" /> enters fullscreen (press Esc to exit).
            </span>
          </li>
        </ul>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center gap-2 bg-dark-section px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent"
          >
            <MousePointerClick className="h-4 w-4" aria-hidden="true" />
            <span>Continue Exploring</span>
          </button>
        </div>
      </div>
    </div>
  );
}
