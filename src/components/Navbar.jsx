import { useCallback, useEffect, useState } from 'react';
import { BRAND, NAV_LEFT, NAV_LINKS, NAV_RIGHT } from '../data/coffeeData.js';

function NavLink({ href, label, isActive }) {
  return (
    <a
      href={href}
      aria-current={isActive ? 'location' : undefined}
      className={`quiet-link py-1 text-[13px] tracking-[0.04em] transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-amber ${
        isActive ? 'text-ivory' : 'text-ivory/70 hover:text-ivory'
      }`}
    >
      {label}
    </a>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      if (y < 220) setActiveHref('');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const elements = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1)),
    ).filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header
        className={`site-header fixed top-0 right-0 left-0 z-40 border-b ${
          isScrolled || menuOpen
            ? 'border-ivory/10 bg-espresso/95 backdrop-blur-sm'
            : 'border-transparent bg-gradient-to-b from-espresso/75 to-transparent'
        }`}
      >
        <div className="mx-auto grid h-20 max-w-6xl grid-cols-3 items-center px-6 sm:px-10">
          {/* Left Links (Desktop) */}
          <nav
            aria-label="Navigasi kiri"
            className="hidden items-center gap-9 md:flex"
          >
            {NAV_LEFT.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                isActive={activeHref === link.href}
              />
            ))}
          </nav>

          {/* Mobile left spacer to keep brand strictly centered */}
          <div className="md:hidden" />

          {/* Center Symmetrical Hospitality Brand Mark */}
          <div className="flex justify-center">
            <a
              href="#beranda"
              onClick={closeMenu}
              className="flex flex-col items-center focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-amber"
            >
              <span className="font-display text-2xl leading-none font-medium tracking-[0.28em] text-ivory uppercase sm:text-[1.7rem]">
                {BRAND.name}
              </span>
              <span className="mt-1 text-[10px] tracking-[0.24em] text-sand uppercase">
                {BRAND.neighborhood}
              </span>
            </a>
          </div>

          {/* Right Links (Desktop) + Mobile Toggle */}
          <div className="flex items-center justify-end">
            <nav
              aria-label="Navigasi kanan"
              className="hidden items-center gap-9 md:flex"
            >
              {NAV_RIGHT.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={activeHref === link.href}
                />
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="pressable cursor-pointer py-1 text-xs tracking-[0.12em] text-ivory/85 uppercase focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-amber md:hidden"
            >
              {menuOpen ? 'Tutup' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className="mobile-panel fixed inset-0 z-30 flex flex-col justify-between bg-espresso px-6 pt-28 pb-10 md:hidden"
        >
          <nav className="divide-y divide-ivory/10 border-y border-ivory/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block py-5 font-display text-3xl font-normal text-ivory transition-colors duration-200 hover:text-amber"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-1.5 text-sm text-sand">
            <p className="text-ivory">{BRAND.addressLine1}</p>
            <p>{BRAND.addressLine2}</p>
            <p className="pt-2 text-xs text-amber">
              Buka setiap hari · {BRAND.hoursLabel}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
