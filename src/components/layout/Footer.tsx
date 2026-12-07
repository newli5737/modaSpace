import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/useLanguage';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-dark-section text-canvas">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-serif text-xl tracking-[0.18em] text-canvas uppercase transition-colors hover:text-accent"
            >
              MODA SPACE
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-canvas/75">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-accent">
              {t.footer.navigationHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="inline-block py-0.5 text-canvas/80 transition-colors hover:text-canvas">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/virtual-experience"
                  className="inline-block py-0.5 text-canvas/80 transition-colors hover:text-canvas"
                >
                  {t.nav.virtualExperience}
                </Link>
              </li>
              <li>
                <Link
                  to="/collections"
                  className="inline-block py-0.5 text-canvas/80 transition-colors hover:text-canvas"
                >
                  {t.nav.collections}
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-block py-0.5 text-canvas/80 transition-colors hover:text-canvas">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block py-0.5 text-canvas/80 transition-colors hover:text-canvas">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-accent">
              {t.footer.demoInfoHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-canvas/75">
              <li>{t.footer.demoBrand}</li>
              <li>{t.footer.sampleContact}</li>
              <li>{t.footer.currencyNote}</li>
            </ul>
            <Link
              to="/contact"
              className="mt-5 inline-flex min-h-[44px] items-center border border-canvas/30 px-4 py-2 text-xs uppercase tracking-[0.12em] text-canvas transition-colors hover:border-accent hover:bg-accent"
            >
              {t.footer.sendInquiry}
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-canvas/15 pt-7 text-xs text-canvas/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {t.footer.copyrightSuffix}</p>
          <p>{t.footer.panoramaAttribution}</p>
        </div>
      </div>
    </footer>
  );
}
