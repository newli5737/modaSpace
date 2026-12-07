import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/virtual-experience', label: 'Virtual Experience' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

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
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="font-serif text-xl tracking-[0.18em] text-ink uppercase transition-colors hover:text-accent"
        >
          MODA SPACE
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm tracking-[0.04em] transition-colors ${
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

        <div className="flex items-center gap-3">
          <Link
            to="/virtual-experience"
            className="hidden items-center justify-center border border-dark-section bg-dark-section px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent hover:border-accent sm:inline-flex"
          >
            Explore Showroom
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-border bg-canvas text-ink transition-colors hover:bg-surface lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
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
              Explore Showroom
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
