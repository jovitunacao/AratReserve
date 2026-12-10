import {Menu, X} from 'lucide-react';
import {type MouseEvent, useEffect, useRef, useState} from 'react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {Logo} from '@/src/components/ui/Logo';
import {HEADER_NAV_ITEMS, SITE_CONFIG} from '@/src/data/site';

export function Navbar() {
  const {pathname, hash} = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !headerRef.current?.contains(target)) {
        setMenuOpen(false);
      }
    };

    const desktopMediaQuery = window.matchMedia('(min-width: 768px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    desktopMediaQuery.addEventListener('change', handleViewportChange);
    firstMobileLinkRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      desktopMediaQuery.removeEventListener('change', handleViewportChange);
    };
  }, [menuOpen]);

  function handleSectionNav(event: MouseEvent<HTMLAnchorElement>, hashId?: string) {
    setMenuOpen(false);
    if (!hashId) {
      return;
    }

    if (pathname === '/') {
      event.preventDefault();
      const target = document.getElementById(hashId);
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
        window.history.replaceState(null, '', `/#${hashId}`);
      }
    } else {
      event.preventDefault();
      navigate(`/#${hashId}`);
    }
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Corporate Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          aria-label={`${SITE_CONFIG.companyName} — Home`}
          className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
        >
          <Logo variant="full" size="md" priority />
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {HEADER_NAV_ITEMS.map((item) => {
            const isActive =
              (pathname === '/' && hash === `#${item.hashId}`) ||
              (item.hashId === 'contact' && pathname === '/contact');

            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={(e) => handleSectionNav(e, item.hashId)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 ${
                  isActive
                    ? 'text-indigo-700 underline decoration-indigo-600 decoration-2 underline-offset-8'
                    : 'text-slate-600 hover:text-slate-950 hover:underline hover:decoration-slate-300 hover:underline-offset-8'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Contact AratReserve CTA + mobile menu toggle */}
        <div className="flex items-center shrink-0">
          <div className="hidden md:block">
            <Link
              to="/#contact"
              onClick={(e) => handleSectionNav(e, 'contact')}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-indigo-700 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:text-sm"
            >
              Contact AratReserve
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile navigation panel */}
      {menuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-slate-200/80 bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {HEADER_NAV_ITEMS.map((item, idx) => (
              <Link
                key={item.to}
                ref={idx === 0 ? firstMobileLinkRef : undefined}
                to={item.to}
                onClick={(e) => handleSectionNav(e, item.hashId)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-slate-200/80 pt-4">
            <Link
              to="/#contact"
              onClick={(e) => handleSectionNav(e, 'contact')}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Contact AratReserve
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
