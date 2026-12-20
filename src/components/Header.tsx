import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Header() {
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant/50">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-page-margin py-gutter-md">
        {/* Brand Zone */}
        <a
          href="#intro"
          onClick={() => {
            setActiveId('');
            setMobileOpen(false);
          }}
          className="font-display text-title-lg text-light-on-surface whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
        >
          VAD<span className="text-psi-blue">.</span>JR
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change py-1 border-b-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-xs ${
                  isActive
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-light-primary-container px-gutter-lg py-2.5 text-light-on-primary-container font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant/50 bg-light-surface-container-lowest px-page-margin py-gutter-md"
        >
          <div className="mx-auto max-w-[1200px] flex flex-col gap-gutter-xs">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`rounded-md px-gutter-md py-2.5 font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'bg-psi-blue-soft text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-gutter-sm inline-flex items-center justify-center rounded-full bg-light-primary-container px-gutter-lg py-3 text-light-on-primary-container font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary sm:hidden"
            >
              Get in Touch
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
