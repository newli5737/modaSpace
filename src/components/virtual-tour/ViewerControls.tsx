import { HelpCircle, Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../../i18n/useLanguage';

interface ViewerControlsProps {
  isFullscreen: boolean;
  isHelpOpen: boolean;
  disabled?: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onToggleFullscreen: () => void;
  onToggleHelp: () => void;
}

export function ViewerControls({
  isFullscreen,
  isHelpOpen,
  disabled = false,
  onZoomIn,
  onZoomOut,
  onResetView,
  onToggleFullscreen,
  onToggleHelp,
}: ViewerControlsProps) {
  const { t } = useLanguage();
  const c = t.viewer.controls;

  const buttonClass =
    'inline-flex h-11 w-11 items-center justify-center bg-canvas/95 text-ink border border-border transition-colors hover:bg-surface disabled:opacity-50 disabled:pointer-events-none';

  return (
    <div
      role="toolbar"
      aria-label={c.toolbarLabel}
      className="flex flex-row items-center gap-1.5 sm:flex-col"
    >
      <button
        type="button"
        onClick={onZoomIn}
        disabled={disabled}
        className={buttonClass}
        aria-label={c.zoomIn}
        title={c.zoomIn}
      >
        <ZoomIn className="h-4 w-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onZoomOut}
        disabled={disabled}
        className={buttonClass}
        aria-label={c.zoomOut}
        title={c.zoomOut}
      >
        <ZoomOut className="h-4 w-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onResetView}
        disabled={disabled}
        className={buttonClass}
        aria-label={c.resetView}
        title={c.resetView}
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onToggleFullscreen}
        className={buttonClass}
        aria-label={isFullscreen ? c.exitFullscreen : c.enterFullscreen}
        aria-pressed={isFullscreen}
        title={isFullscreen ? c.exitFullscreen : c.enterFullscreen}
      >
        {isFullscreen ? (
          <Minimize2 className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={onToggleHelp}
        className={`${buttonClass} ${isHelpOpen ? 'bg-dark-section text-canvas border-dark-section hover:bg-dark-section' : ''}`}
        aria-label={c.toggleHelp}
        aria-expanded={isHelpOpen}
        title={c.toggleHelp}
      >
        <HelpCircle className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
