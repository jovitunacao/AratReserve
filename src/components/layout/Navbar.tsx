import {Menu, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {Logo} from '@/src/components/ui/Logo';
import {HEADER_NAV_ITEMS, SITE_CONFIG} from '@/src/data/site';

export function Navbar() {
  const {pathname} = useLocation();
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

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[#E5E2DC] bg-[#FAF8F4]/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          aria-label={`${SITE_CONFIG.companyName} — Home`}
          className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF]"
        >
          <Logo variant="full" size="md" priority />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {HEADER_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.to;

            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B42DF] ${
                  isActive
                    ? 'text-[#3B42DF] underline decoration-[#3B42DF] decoration-2 underline-offset-8'
                    : 'text-slate-700 hover:text-[#09192D] hover:underline hover:decoration-[#C9C3B8] hover:underline-offset-8'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          <div className="hidden md:block">
            <Link
              to="/contact"
              aria-current={pathname === '/contact' ? 'page' : undefined}
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#3B42DF] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2E34C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF]"
            >
              Contact
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#09192D] hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF] md:hidden"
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

      {menuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#E5E2DC] bg-[#FAF8F4] px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {HEADER_NAV_ITEMS.map((item, idx) => {
              const isActive = pathname === item.to;

              return (
                <Link
                  key={item.to}
                  ref={idx === 0 ? firstMobileLinkRef : undefined}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF] ${
                    isActive
                      ? 'bg-[#EFECE6] text-[#3B42DF]'
                      : 'text-[#09192D] hover:bg-[#EFECE6]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 border-t border-[#E5E2DC] pt-4">
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#3B42DF] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2E34C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF]"
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
