import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../i18n/useLanguage';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/virtual-experience', label: t.nav.virtualExperience },
    { to: '/collections', label: t.nav.collections },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="shrink-0 whitespace-nowrap font-serif text-xl tracking-[0.18em] text-ink uppercase transition-colors hover:text-accent"
        >
          MODA SPACE
        </Link>

        <nav aria-label={t.nav.mainNavLabel} className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-2 text-sm tracking-[0.03em] transition-colors ${
                  isActive
                    ? 'font-medium text-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-ink'
                    : 'text-muted hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label={t.nav.languageSelectorLabel}
            className="inline-flex border border-border bg-canvas"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[40px] px-2.5 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors ${
                lang === 'en'
                  ? 'bg-dark-section text-canvas'
                  : 'text-muted hover:bg-surface hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('vi')}
              aria-pressed={lang === 'vi'}
              className={`min-h-[40px] px-2.5 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors ${
                lang === 'vi'
                  ? 'bg-dark-section text-canvas'
                  : 'text-muted hover:bg-surface hover:text-ink'
              }`}
            >
              VI
            </button>
          </div>

          <Link
            to="/virtual-experience"
            className="hidden shrink-0 whitespace-nowrap items-center justify-center border border-dark-section bg-dark-section px-4 py-2.5 text-xs font-medium uppercase tracking-[0.11em] text-canvas transition-colors hover:bg-accent hover:border-accent sm:inline-flex"
          >
            {t.nav.exploreShowroom}
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-border bg-canvas text-ink transition-colors hover:bg-surface lg:hidden"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-canvas px-5 py-6 lg:hidden"
        >
          <nav aria-label={t.nav.mobileNavLabel} className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center justify-between border-b border-border/60 px-2 py-3 text-base transition-colors ${
                    isActive ? 'font-medium text-ink' : 'text-muted hover:text-ink'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
            <Link
              to="/virtual-experience"
              className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-dark-section px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent"
            >
              {t.nav.exploreShowroom}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
